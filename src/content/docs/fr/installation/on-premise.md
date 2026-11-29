---
title: "Guide de déploiement On-Premise"
description: "Procédure officielle d'installation, de durcissement cryptographique, de bootstrap SSO/SCIM et d'exploitation de Power Prompt Enterprise v2."
---

Ce guide décrit la procédure complète d'installation, de durcissement cryptographique, de configuration Nginx, de bootstrap initial (`SUPER_ADMIN` -> MFA -> `Break-Glass` -> SSO/SCIM) et d'exploitation de **Power Prompt Enterprise v2** au sein d'un datacenter privé, d'un cloud souverain ou d'un cluster de machines virtuelles dédiées.

---

## 1. Architecture générale et composants

Power Prompt repose sur une architecture conteneurisée modulaire, sans dépendance à un stockage objet externe et avec cloisonnement étanche multi-tenant :

```mermaid
graph TD
    Users["Utilisateurs & Extension Navigateur"]
    Proxy["Reverse Proxy Nginx >= 1.30.7 (TLS / Port 443)"]

    Frontend["Frontend Web SPA (Next.js 16 / React 19)"]
    Backend["Backend API Fastify 5 (Node.js 24 LTS / Anydoc RAM-only)"]

    DB[("PostgreSQL 17 + pgvector (AES-256-GCM / Audit Ed25519)")]
    LLMGateway["Passerelles IA & Connecteurs (vLLM/Ollama local, Cloud Privé, OAuth 2.1 / MCP)"]

    Users -->|HTTPS / Port 443| Proxy
    Proxy -->|Interface Web statique| Frontend
    Proxy -->|API REST & SSE /api/| Backend

    Backend --> DB
    Backend --> LLMGateway
```

### Composants logiciels

1. **Frontend Web :** application monopage compilée en export statique (`Next.js 16.4`, `React 19`, canevas BPMN 2.0 React Flow), servie directement par Nginx ou via un conteneur statique léger.
2. **Backend API :** moteur `Fastify 5` sur `Node.js 24 LTS` (`TypeScript`) embarquant :
   * la passerelle unifiée d'application des politiques (moteur DLP/PII Google `RE2` en temps linéaire et masquage avant persistance),
   * le moteur d'ingestion documentaire **`Anydoc`** 100 % en mémoire vive (PDF, Word, Excel, PowerPoint jusqu'à 25 Mo sans écriture disque persistante),
   * un bac à sable isolé `node:worker_threads` (`64 Mo` RAM max, `1 000 ms` CPU max, sans réseau ni disque) pour les calculs analytiques,
   * la fédération d'identité (`OIDC` PKCE, `SAML 2.0`, `SCIM v2.0`, `Break-Glass`),
   * les connecteurs `OAuth 2.0 / 2.1 PKCE`, natifs `Microsoft Graph` / `Google Drive`, `MCP` et Webhooks.
3. **Base de données (`PostgreSQL 17 + pgvector`) :** munie obligatoirement des extensions `pgcrypto` et `vector` (`>= 0.8.0`). Elle stocke de manière chiffrée (`AES-256-GCM` + `HKDF-SHA256`) les clés API LLM, les jetons OAuth, les vecteurs RAG, les artefacts d'exécution et la chaîne d'audit `SHA-256` / `Ed25519`. **Aucun stockage objet S3 ou MinIO externe n'est requis.**
4. **Passerelles d'IA (LLM) :** 100 % des passerelles et clés API LLM sont configurées via l'interface sécurisée et stockées chiffrées dans PostgreSQL, vers des serveurs d'inférence locaux souverains (`vLLM`, `Ollama`) ou des liaisons privées (`Azure OpenAI` Private Link, `AWS Bedrock` VPC, `Anthropic`, `OpenAI`, `Google Gemini`, `Mistral`).

---

## 2. Prérequis matériel, logiciel et réseau

### Matrice matérielle recommandée

| Profil de déploiement | Utilisateurs actifs | vCPU | RAM | Stockage (SSD NVMe) |
|---|---|---|---|---|
| **Standard (Départemental)** | 1 à 100 utilisateurs | 4 vCPU | 8 Go (+ 4 Go swap) | 60 Go |
| **Enterprise (Entreprise globale)** | 100 à 1 000+ utilisateurs | 8 vCPU | 16 Go (+ 4 Go swap) | 150 Go |
| **Haute Disponibilité (Cluster HA)** | Multi-nœuds avec Patroni + Keepalived | 8 vCPU / nœud | 16 Go / nœud | 200 Go répliqués |

### Prérequis logiciels et horloge UTC

* **Système d'exploitation :** Linux 64 bits (`Debian 12/13`, `Ubuntu 22.04/24.04 LTS`, ou `RHEL 9 / Rocky Linux 9`).
* **Reverse Proxy Nginx (Exigence critique de sécurité, Bulletin F5 `K000164058`) :** **NGINX Open Source `>= 1.30.7` (Stable) ou `>= 1.31.9` (Mainline)**, ou paquet de distribution intégrant les correctifs de `CVE-2026-123007` (*NGINX2Shell*), `CVE-2026-123633`, `CVE-2026-121810` et `CVE-2026-118899` (ex. Debian 13 `nginx >= 1.26.3-3+deb13u11`). Sur un binaire non patché en attente de mise à jour, désactiver impérativement `http2` et `quic`/`http3` sur `listen 443 ssl;`.
* **Moteur de conteneurs :** Docker Engine `>= 24.0` et Docker Compose `>= 2.20`.
* **Runtime natif Linux (alternative) :** `Node.js v24.21.0 LTS` (`>= 24.0.0`), `pnpm 12.21.0+`, `PostgreSQL 17` + `postgresql-17-pgvector`.
* **Horloge UTC synchronisée :** dérive maximale `< 5 s` (cible `< 100 ms`) sur tous les nœuds pour la validité des jetons JWT, OIDC, SAML 2.0, PKCE, MFA TOTP et ancres d'audit Ed25519 (NTP interne d'entreprise ou périphérique paravirtuel `ptp_kvm` en VM isolée).

### Flux réseau et ports

* **Entrants (réseau interne ou VPN d'entreprise) :** `443/TCP` (HTTPS) et `80/TCP` (redirection 301 vers HTTPS).
* **Internes (hôte ou VLAN privé uniquement) :** `8080/TCP` (API Fastify), `3000/TCP` (conteneur SPA Frontend), `5432/TCP` (PostgreSQL 17).
* **Sortants (Backend uniquement) :**
  * **Mode 100 % Air-Gapped (LLM local `vLLM` / `Ollama`, sans connecteurs SaaS) :** aucun accès Internet sortant requis.
  * **Mode hybride :** flux HTTPS `443/TCP` sortants filtrés par liste blanche (voir Section 6).

---

## 3. Déploiement conteneurisé via Docker Compose

### Étape 1 : Arborescence et nom de domaine interne (FQDN)

Utilisez un sous-domaine interne rattaché au domaine réel de votre organisation (ex. `powerprompt.interne.entreprise.com`, résolu uniquement sur le DNS interne ou via VPN). Évitez les adresses IP brutes, le HTTP non chiffré et les suffixes `.local` (rejetés par les fournisseurs OAuth/OIDC et incompatibles avec les cookies `Secure`).

```bash
sudo mkdir -p /opt/powerprompt && cd /opt/powerprompt
sudo mkdir -p data/postgres config backups
```

### Étape 2 : Authentification au registre de conteneurs

```bash
echo "VOTRE_JETON_D_ACCES" | sudo docker login ghcr.io -u VOTRE_UTILISATEUR --password-stdin
```

### Étape 3 : Fichier d'environnement (`/opt/powerprompt/.env`)

Générez des clés cryptographiques uniques selon le guide [Clés cryptographiques et secrets On-Premise](/fr/installation/secrets-management/), puis créez `/opt/powerprompt/.env` :

```dotenv
# ==============================================================================
# Configuration Power Prompt Enterprise v2 (On-Premise)
# ==============================================================================
NODE_ENV=production
DEPLOYMENT_TOPOLOGY=ON_PREMISE
PORT=8080
HOST=0.0.0.0

# 1. Domaines d'entreprise, cookies et CORS
FRONTEND_URL=https://powerprompt.interne.entreprise.com
API_PUBLIC_URL=https://powerprompt.interne.entreprise.com
BACKEND_URL=https://powerprompt.interne.entreprise.com
ALLOWED_ORIGINS=https://powerprompt.interne.entreprise.com
COOKIE_SECURE=true
ENABLE_DEMO_RESET_CRON=false

# 2. Base de données PostgreSQL 17 + pgvector (séparation des 4 rôles moindres privilèges)
POSTGRES_DB=powerprompt_prod
POSTGRES_USER=pp_admin
POSTGRES_PASSWORD=CHANGE_ME_ADMIN_PASSWORD_32_ALPHANUM
PP_APP_DB_PASSWORD=CHANGE_ME_APP_PASSWORD_32_ALPHANUM
PP_MAINT_DB_PASSWORD=CHANGE_ME_MAINT_PASSWORD_32_ALPHANUM
DB_HOST=database
DB_PORT=5432
DB_NAME=powerprompt_prod
DB_USER=powerprompt_app
DB_PASSWORD=CHANGE_ME_APP_PASSWORD_32_ALPHANUM
DB_ENFORCE_LEAST_PRIVILEGE=true
DB_SSL=false
PP_DB_MIGRATION_URL=postgresql://pp_admin:CHANGE_ME_ADMIN_PASSWORD_32_ALPHANUM@database:5432/powerprompt_prod
PP_DB_MAINTENANCE_URL=postgresql://pp_maintenance_worker:CHANGE_ME_MAINT_PASSWORD_32_ALPHANUM@database:5432/powerprompt_prod

# 3. Secrets cryptographiques obligatoires (démarrage Fail-Closed)
JWT_SECRET=CHANGE_ME_JWT_SECRET_BASE64URL
ORIGIN_KEY=CHANGE_ME_ORIGIN_KEY_BASE64URL
DATA_ENCRYPTION_KEY=CHANGE_ME_64_HEX_CHARS_AES_256_GCM
PP_PSEUDONYMIZATION_MASTER_KEY=CHANGE_ME_64_HEX_CHARS_HMAC_SHA256

# Chaîne d'audit Ed25519 (PKCS#8 DER base64 + map JSON quotée SPKI DER base64)
SECURITY_AUDIT_SIGNING_KEY_ID=key-2026-11-onprem
SECURITY_AUDIT_SIGNING_KEY=CHANGE_ME_ED25519_PRIVATE_PKCS8_DER_BASE64
SECURITY_AUDIT_VERIFY_KEYS='{"key-2026-11-onprem":"CHANGE_ME_ED25519_PUBLIC_SPKI_DER_BASE64"}'

# 4. Extensions navigateur autorisées et plages CIDR privées sortantes (anti-SSRF, exige DEPLOYMENT_TOPOLOGY=ON_PREMISE)
ALLOWED_EXTENSION_IDS=
CONNECTOR_ALLOWED_CIDRS=10.0.0.0/8,172.16.0.0/12,192.168.0.0/16
MCP_ALLOWED_INTERNAL_CIDRS=10.0.0.0/8,172.16.0.0/12,192.168.0.0/16

# 5. Mode d'embeddings RAG : true = calcul local 100 % hors-ligne | false = sémantique OpenAI via clé système en base
PP_FORCE_DETERMINISTIC_EMBEDDINGS=true

# 6. Bootstrap initial du premier SUPER_ADMIN (supprimer SEED_PASSWORD dès le premier login !)
SEED_ADMIN_EMAIL=admin-ia@entreprise.com
SEED_PASSWORD=CHANGE_ME_INITIAL_STRONG_PASSWORD_ONCE
```

> **Note essentielle sur les clés API LLM :** ne renseignez jamais `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` ni aucune clé LLM dans `.env`. 100 % des passerelles et clés API LLM sont configurées via l'interface sécurisée (`ADMINISTRATION > Configuration` et `OPERATIONS > Organisation > Clés API`) et stockées chiffrées en `AES-256-GCM` dans PostgreSQL.

> **Arbitrage `PP_FORCE_DETERMINISTIC_EMBEDDINGS` (`true` vs `false`) :** laissez `true` en déploiement air-gapped / Zero Cloud Egress (vecteurs lexicaux locaux instantanés, zéro flux sortant). Passez à `false` si une clé système OpenAI (ou compatible) est autorisée dans l'interface web afin de bénéficier d'une recherche RAG sémantique sur les synonymes et les questions multilingues (avec bascule automatique en secours local en cas d'indisponibilité). Arrêtez ce choix avant d'ingérer vos bases de connaissances : tout changement ultérieur impose un redémarrage du backend et une réindexation des bases existantes pour conserver un espace vectoriel homogène.

Verrouillez immédiatement les permissions :

```bash
sudo chmod 600 /opt/powerprompt/.env
sudo chown root:root /opt/powerprompt/.env
```

### Étape 4 : Fichier `/opt/powerprompt/docker-compose.yml`

Utilisez impérativement l'image officielle **`pgvector/pgvector:pg17`** pour disposer de l'extension `vector` :

```yaml
services:
  database:
    image: pgvector/pgvector:pg17
    container_name: powerprompt-db
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      PP_APP_DB_PASSWORD: ${PP_APP_DB_PASSWORD}
      PP_MAINT_DB_PASSWORD: ${PP_MAINT_DB_PASSWORD}
    volumes:
      - ./data/postgres:/var/lib/postgresql/data
      - ./database/init:/docker-entrypoint-initdb.d
    networks:
      - powerprompt-net
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 10s
      timeout: 5s
      retries: 5

  migrate:
    image: ghcr.io/digital-business-services/powerprompt-backend:v2.0
    container_name: powerprompt-migrate
    restart: "no"
    working_dir: /app/apps/backend
    command: ["pnpm", "knex:migrate"]
    environment:
      NODE_ENV: production
      PP_DISABLE_DOTENV: "1"
      PP_DB_MIGRATION_URL: ${PP_DB_MIGRATION_URL}
    depends_on:
      database:
        condition: service_healthy
    networks:
      - powerprompt-net

  backend:
    image: ghcr.io/digital-business-services/powerprompt-backend:v2.0
    container_name: powerprompt-backend
    restart: unless-stopped
    environment:
      NODE_ENV: production
      DEPLOYMENT_TOPOLOGY: ON_PREMISE
      PORT: "8080"
      HOST: 0.0.0.0
      PP_DISABLE_DOTENV: "1"
      FRONTEND_URL: ${FRONTEND_URL}
      API_PUBLIC_URL: ${API_PUBLIC_URL}
      BACKEND_URL: ${BACKEND_URL}
      ALLOWED_ORIGINS: ${ALLOWED_ORIGINS}
      COOKIE_SECURE: ${COOKIE_SECURE}
      ENABLE_DEMO_RESET_CRON: ${ENABLE_DEMO_RESET_CRON}
      DB_HOST: database
      DB_PORT: "5432"
      DB_NAME: ${POSTGRES_DB}
      DB_USER: powerprompt_app
      DB_PASSWORD: ${PP_APP_DB_PASSWORD}
      DB_ENFORCE_LEAST_PRIVILEGE: "true"
      DB_SSL: ${DB_SSL}
      JWT_SECRET: ${JWT_SECRET}
      ORIGIN_KEY: ${ORIGIN_KEY}
      DATA_ENCRYPTION_KEY: ${DATA_ENCRYPTION_KEY}
      PP_PSEUDONYMIZATION_MASTER_KEY: ${PP_PSEUDONYMIZATION_MASTER_KEY}
      SECURITY_AUDIT_SIGNING_KEY_ID: ${SECURITY_AUDIT_SIGNING_KEY_ID}
      SECURITY_AUDIT_SIGNING_KEY: ${SECURITY_AUDIT_SIGNING_KEY}
      SECURITY_AUDIT_VERIFY_KEYS: ${SECURITY_AUDIT_VERIFY_KEYS}
      ALLOWED_EXTENSION_IDS: ${ALLOWED_EXTENSION_IDS}
      CONNECTOR_ALLOWED_CIDRS: ${CONNECTOR_ALLOWED_CIDRS}
      MCP_ALLOWED_INTERNAL_CIDRS: ${MCP_ALLOWED_INTERNAL_CIDRS}
      PP_FORCE_DETERMINISTIC_EMBEDDINGS: ${PP_FORCE_DETERMINISTIC_EMBEDDINGS}
    depends_on:
      database:
        condition: service_healthy
      migrate:
        condition: service_completed_successfully
    networks:
      - powerprompt-net
    ports:
      - "127.0.0.1:8080:8080"

  security-retention:
    profiles: ["maintenance"]
    image: ghcr.io/digital-business-services/powerprompt-backend:v2.0
    container_name: powerprompt-security-retention
    restart: "no"
    working_dir: /app/apps/backend
    command: ["node", "dist/modules/governance/security/jobs/security-log-retention.job.js"]
    environment:
      NODE_ENV: production
      KNEX_POOL_MIN: "0"
      PP_DISABLE_DOTENV: "1"
      DB_ENFORCE_LEAST_PRIVILEGE: "true"
      PP_DB_MAINTENANCE_URL: ${PP_DB_MAINTENANCE_URL}
      SECURITY_AUDIT_SIGNING_KEY_ID: ${SECURITY_AUDIT_SIGNING_KEY_ID}
      SECURITY_AUDIT_SIGNING_KEY: ${SECURITY_AUDIT_SIGNING_KEY}
      SECURITY_AUDIT_VERIFY_KEYS: ${SECURITY_AUDIT_VERIFY_KEYS}
    depends_on:
      database:
        condition: service_healthy
    networks:
      - powerprompt-net

  frontend:
    image: ghcr.io/digital-business-services/powerprompt-frontend:v2.0
    container_name: powerprompt-frontend
    restart: unless-stopped
    depends_on:
      - backend
    networks:
      - powerprompt-net
    ports:
      - "127.0.0.1:3000:80"

networks:
  powerprompt-net:
    driver: bridge
```

### Étape 5 : Extensions, migrations isolées et seed initial

> **PostgreSQL managé (RDS, Cloud SQL, Azure Flexible Server) :** le provisionnement initial des rôles (`provision-db-roles.sh`) et les migrations de schéma requièrent un compte administrateur doté de `CREATEROLE` et de l'appartenance aux rôles cibles (ou `SUPERUSER` en cluster auto-hébergé). L'API applicative ne démarre jamais sous ce compte : elle s'exécute exclusivement sous `powerprompt_app` avec `DB_ENFORCE_LEAST_PRIVILEGE=true`.

```bash
cd /opt/powerprompt

# 1. Démarrer la stack : database (extensions + rôles moindres privilèges) -> migrate -> backend (powerprompt_app)
sudo docker compose up -d

# 2. Initialiser le compte bootstrap SUPER_ADMIN (une seule fois)
sudo docker compose exec backend pnpm knex:seed

# 3. Exécuter la maintenance quotidienne (ex. cron à 04:15 UTC sous pp_maintenance_worker)
sudo docker compose --profile maintenance run --rm security-retention
```

---

## 4. Configuration durcie du Reverse Proxy Nginx et TLS

> **Contrôle sécurité (`CVE-2026-123007`) :** vérifiez `nginx -v` avant d'activer `http2 on;`. Maintenez `http2 on;` uniquement sur `>= 1.30.7` (Stable), `>= 1.31.9` (Mainline) ou paquet OS patché (ex. Debian 13 `1.26.3-3+deb13u11`). Sous Nginx, la déclaration d'un `add_header` dans un bloc `location` annulant l'héritage du bloc `server`, tous les en-têtes de sécurité sont répétés dans `location /`.

Créez `/etc/nginx/sites-available/powerprompt.conf` :

```nginx
server {
    listen 80;
    server_name powerprompt.interne.entreprise.com;
    server_tokens off;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    http2 on; # Retirer si binaire Nginx < 1.30.7 / non patché CVE-2026-123007
    server_name powerprompt.interne.entreprise.com;
    server_tokens off;

    ssl_certificate /etc/ssl/certs/powerprompt-interne.crt;
    ssl_certificate_key /etc/ssl/private/powerprompt-interne.key;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5:!RC4;
    ssl_prefer_server_ciphers on;
    client_max_body_size 30m;

    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https:;" always;

    # Bloquer toute exposition Swagger/OpenAPI en production
    location ^~ /api/docs {
        return 404;
    }

    # Backend Fastify (timeout 600s aligné sur le streaming LLM)
    location /api/ {
        proxy_pass http://127.0.0.1:8080/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_buffering off;
        proxy_connect_timeout 60s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
    }

    # Frontend SPA (en-têtes répétés car Cache-Control est défini)
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;

        add_header Cache-Control "no-cache, no-store, must-revalidate" always;
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
        add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https:;" always;
    }
}
```

```bash
sudo ln -sf /etc/nginx/sites-available/powerprompt.conf /etc/nginx/sites-enabled/powerprompt.conf
sudo nginx -t && sudo systemctl reload nginx
```

---

## 5. Connexion aux passerelles LLM d'entreprise

Configurez vos passerelles directement dans l'interface web (`ADMINISTRATION > Configuration > Provider gateways`, `System API Keys`, `System Models` et `ADMINISTRATION > Modèles IA > Autorisés`) :
* **Inférence locale souveraine (Zero Cloud Egress) :** déployez un serveur compatible OpenAI (`vLLM` ou `Ollama`) sur un serveur GPU interne, activez `DEPLOYMENT_TOPOLOGY=ON_PREMISE`, autorisez son sous-réseau dans `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS`, puis déclarez son URL privée dans `Provider gateways`.
* **Passerelles Cloud privées (`Azure OpenAI` / `AWS Bedrock`) :** renseignez votre endpoint Private Link / VPC et vos clés d'organisation dans `OPERATIONS > Organisation > Clés API`.

---

## 6. Connecteurs OAuth 2.0/2.1, Microsoft Graph, Google Drive et MCP

Power Prompt prend en charge les connecteurs délégués par utilisateur (`Microsoft SharePoint & OneDrive`, `Microsoft Outlook & Calendrier`, `Google Drive`), les serveurs MCP (`Notion`, `Atlassian`, `Miro`, MCP internes) et les Webhooks (`n8n`, `Power Automate`) **sans exposer votre serveur On-Premise sur Internet** :
* Le Backend émet uniquement des requêtes HTTPS **sortantes** (`443/TCP`) vers les fournisseurs autorisés.
* L'URI de redirection (`https://powerprompt.interne.entreprise.com/api/v1/integrations/oauth/callback`) est suivie exclusivement par le navigateur de l'utilisateur depuis le réseau interne ou le VPN.

| Connecteur | Destinations sortantes `443/TCP` à autoriser (Backend uniquement) |
|---|---|
| **Microsoft SharePoint & OneDrive** | `login.microsoftonline.com`, `graph.microsoft.com`, `*.sharepoint.com`, `*.1drv.com` |
| **Microsoft Outlook & Calendrier** | `login.microsoftonline.com`, `graph.microsoft.com` |
| **Google Drive (Google Workspace)** | `accounts.google.com`, `oauth2.googleapis.com`, `www.googleapis.com` |
| **Serveurs MCP SaaS ouverts (DCR)** | `mcp.notion.com`, `mcp.atlassian.com`, `mcp.miro.com` (si activés) |
| **Automatisations et MCP internes** | Endpoints LAN/VLAN autorisés dans `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS` |

> **Limitation connue (`Canva`, `Figma`) :** les serveurs MCP hébergés de Canva et Figma appliquent une liste blanche fermée de domaines partenaires et rejettent les domaines privés d'entreprise en DCR public. En On-Premise, privilégiez les connecteurs natifs (`SharePoint`, `Outlook`, `Google Drive`), les MCP ouverts (`Notion`, `Atlassian`, `Miro`), les serveurs MCP internes et les Webhooks (`n8n`, `Power Automate`).

---

## 7. Bootstrap premier login, MFA, Break-Glass et SSO / SCIM v2.0

1. **Première connexion `SUPER_ADMIN` :** ouvrez `https://powerprompt.interne.entreprise.com` et connectez-vous avec `SEED_ADMIN_EMAIL` / `SEED_PASSWORD` initialisés à l'Étape 5.
2. **Durcissement et purge de `SEED_PASSWORD` :** changez immédiatement le mot de passe dans **Espace personnel > Sécurité**, activez le **MFA TOTP**, conservez les codes de secours dans votre coffre-fort IT, puis **supprimez `SEED_PASSWORD`** de `/opt/powerprompt/.env` et redémarrez le backend.
3. **Compte de secours (`Break-Glass Administrator`) :** créez ou désignez un compte d'urgence dédié muni de son propre MFA TOTP et testez son parcours de connexion d'urgence (détaillé dans le dossier d'exploitation Enterprise remis à l'installation ; session `30 min` non renouvelable, auditée en mode Fail-Closed). Ne jamais activer `Enforce SSO` avant d'avoir validé le compte `Break-Glass`.
4. **Raccordement IdP (`OIDC` / `SAML 2.0` / `SCIM v2.0`) :** ouvrez **Administration > Configuration > Identity & SSO**, renseignez vos métadonnées IdP (Entra ID, Okta, Keycloak, Ping, Google Workspace), configurez le **Group Mapping** et générez votre jeton Bearer `SCIM v2.0`.
5. **Test bac à sable et `Enforce SSO` :** validez l'authentification via **`[ Tester la connexion SSO ]`** (`SSO_TEST`) avant d'activer **`Enforce SSO`**.

---

## 8. Vérification post-installation (`Smoke Tests`)

```bash
# 1. État des conteneurs et horloge UTC (dérive < 5 s)
sudo docker compose ps
date -u "+%Y-%m-%d %H:%M:%S UTC"

# 2. Endpoint canonique de santé système (attendu : HTTP 200)
curl -sS https://powerprompt.interne.entreprise.com/api/system/health

# 3. En-têtes de sécurité durcis et absence de version Nginx
curl -sSI https://powerprompt.interne.entreprise.com | grep -iE "HTTP/|server:|strict-transport-security|content-security-policy|x-frame-options|x-content-type-options"

# 4. Blocage de /api/docs en production (attendu : 404)
curl -s -o /dev/null -w "API_DOCS_STATUS=%{http_code}\n" https://powerprompt.interne.entreprise.com/api/docs
```

---

## 9. Sauvegardes, rejeu RGPD et mises à jour

### Sauvegarde quotidienne binaire (`pg_dump -Fc`)

```bash
0 2 * * * docker compose -f /opt/powerprompt/docker-compose.yml exec -T database pg_dump -U pp_admin -Fc -b --no-owner --no-privileges powerprompt_prod > /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump && sha256sum /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump > /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump.sha256
```

### Réconciliation des privilèges et rejeu RGPD obligatoires après restauration (DR / Article 17)

Après toute restauration d'une sauvegarde PostgreSQL (`--no-owner --no-privileges`), réconciliez impérativement les propriétés et privilèges moindres privilèges via la fonction SQL dédiée, puis exécutez le rejeu des effacements RGPD afin de ne jamais ressusciter des données supprimées :

```bash
cd /opt/powerprompt
sudo docker compose exec -T database psql -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" \
  -c "SELECT public.reconcile_runtime_role_privileges('${POSTGRES_USER}');"
sudo docker compose exec backend pnpm gdpr:replay-erasures --dry-run
sudo docker compose exec backend pnpm gdpr:replay-erasures
```

### Mise à jour de version (Upgrade)

```bash
cd /opt/powerprompt
TS=$(date +%Y%m%d_%H%M%S)
sudo docker compose exec -T database pg_dump -U pp_admin -Fc -b --no-owner --no-privileges powerprompt_prod > "backups/pre_upgrade_${TS}.dump"
sudo docker compose pull
sudo docker compose run --rm migrate
sudo docker compose up -d
curl -sS https://powerprompt.interne.entreprise.com/api/system/health
```

---

## 10. Support technique

* **Portail documentaire officiel :** [https://doc.powerprompt.eu](https://doc.powerprompt.eu)
* **Assistance technique :** `support@powerprompt.eu`
* **Éléments à joindre au ticket (sans jamais inclure `.env` ni aucune clé secrète) :** version de Power Prompt, sortie de `nginx -v`, réponse de `/api/system/health` et `sudo docker compose logs --tail=50 backend`.
