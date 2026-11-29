---
title: "On-Premise Deployment Guide"
description: "Official enterprise deployment, cryptographic hardening, SSO/SCIM bootstrap, and operations guide for Power Prompt Enterprise v2."
---

This guide details the installation, cryptographic configuration, hardened Nginx setup, initial bootstrap (`SUPER_ADMIN` -> MFA -> `Break-Glass` -> SSO/SCIM), and day-to-day operations for **Power Prompt Enterprise v2** inside a private datacenter, sovereign private cloud, or dedicated virtual machine cluster.

---

## 1. System Architecture & Components

Power Prompt features a decoupled, containerised architecture with zero external object storage dependency and strict tenant isolation:

```mermaid
graph TD
    Users["Users & Browser Extension"]
    Proxy["Enterprise Nginx Reverse Proxy >= 1.30.7 (TLS / Port 443)"]

    Frontend["Frontend Web SPA (Next.js 16 / React 19)"]
    Backend["Fastify 5 API Backend (Node.js 24 LTS / Anydoc RAM-only)"]

    DB[("PostgreSQL 17 + pgvector (AES-256-GCM / Ed25519 Audit)")]
    LLMGateway["AI Gateways & Connectors (Local vLLM/Ollama, Private Cloud, OAuth 2.1 / MCP)"]

    Users -->|HTTPS / Port 443| Proxy
    Proxy -->|Static Web UI| Frontend
    Proxy -->|REST & SSE /api/| Backend

    Backend --> DB
    Backend --> LLMGateway
```

### Core Components

1. **Frontend Web UI:** Static single-page application (`Next.js 16.4`, `React 19`, React Flow BPMN 2.0 canvas), served directly via Nginx or a lightweight static container.
2. **Backend API Gateway:** `Fastify 5` engine on `Node.js 24 LTS` (`TypeScript`) integrating:
   * unified policy enforcement gateway (DLP/PII Google `RE2` linear-time engine and redact-before-persist),
   * **`Anydoc`** 100 % RAM-only document ingestion (PDF, Word, Excel, PowerPoint up to 25 MB without persistent disk writes),
   * isolated `node:worker_threads` sandbox (`64 MB` RAM max, `1,000 ms` CPU max, no network or filesystem access) for analytical calculations,
   * enterprise identity federation (`OIDC` PKCE, `SAML 2.0`, `SCIM v2.0`, `Break-Glass`),
   * `OAuth 2.0 / 2.1 PKCE`, native `Microsoft Graph` / `Google Drive`, `MCP`, and Webhook connectors.
3. **Database (`PostgreSQL 17 + pgvector`):** Mandatory extensions `pgcrypto` and `vector` (`>= 0.8.0`). Stores encrypted LLM API keys, OAuth connector tokens, RAG embeddings, execution artifacts, and the tamper-evident `SHA-256` / `Ed25519` audit chain. **No external S3 or MinIO object store is required.**
4. **AI Gateways:** 100 % of AI provider gateways and LLM API keys are configured through the secure web interface and stored encrypted in PostgreSQL (`AES-256-GCM` + `HKDF-SHA256`), connecting to local sovereign inference servers (`vLLM`, `Ollama`) or private cloud endpoints (`Azure OpenAI` Private Link, `AWS Bedrock` VPC, `Anthropic`, `OpenAI`, `Google Gemini`, `Mistral`).

---

## 2. Hardware, Software & Network Prerequisites

### Recommended Hardware Matrix

| Deployment Profile | Active Users | vCPU | RAM | Storage (NVMe SSD) |
|---|---|---|---|---|
| **Standard (Departmental)** | 1 to 100 users | 4 vCPU | 8 GB (+ 4 GB swap) | 60 GB |
| **Enterprise (Global Organisation)** | 100 to 1,000+ users | 8 vCPU | 16 GB (+ 4 GB swap) | 150 GB |
| **High Availability (HA Cluster)** | Multi-node with Patroni + Keepalived | 8 vCPU / node | 16 GB / node | 200 GB replicated |

### Host Software & Clock Requirements

* **Operating System:** 64-bit Linux (`Debian 12/13`, `Ubuntu 22.04/24.04 LTS`, or `RHEL 9 / Rocky Linux 9`).
* **Nginx Reverse Proxy (Critical Security Requirement, F5 Advisory `K000164058`):** **NGINX Open Source `>= 1.30.7` (Stable) or `>= 1.31.9` (Mainline)**, or a distribution package backporting fixes for `CVE-2026-123007` (*NGINX2Shell*), `CVE-2026-123633`, `CVE-2026-121810`, and `CVE-2026-118899` (e.g. Debian 13 `nginx >= 1.26.3-3+deb13u11`). If running an unpatched binary temporarily, disable `http2` and `quic`/`http3` on `listen 443 ssl;`.
* **Container Engine:** Docker Engine `>= 24.0` and Docker Compose `>= 2.20`.
* **Native Linux Runtime (Alternative):** `Node.js v24.21.0 LTS` (`>= 24.0.0`), `pnpm 12.21.0+`, `PostgreSQL 17` + `postgresql-17-pgvector`.
* **Synchronised UTC Clock:** Maximum drift `< 5 s` (target `< 100 ms`) across all nodes for JWT, OIDC, SAML 2.0, PKCE, TOTP MFA, and Ed25519 audit anchors (use internal corporate NTP or paravirtualised `ptp_kvm` in air-gapped VMs).

### Port Allocations

* **Inbound (Internal Network / Corporate VPN):** `443/TCP` (HTTPS) and `80/TCP` (301 redirect to HTTPS).
* **Internal (Host / Private VLAN only):** `8080/TCP` (Fastify API), `3000/TCP` (Frontend SPA container), `5432/TCP` (PostgreSQL 17).
* **Outbound (Backend only):**
  * **100 % Air-Gapped mode (local `vLLM` / `Ollama`, no SaaS connectors):** zero internet egress required.
  * **Hybrid mode:** allowlisted `443/TCP` egress only (see Section 6).

---

## 3. Containerised Deployment via Docker Compose

### Step 1: Directory Setup & Corporate FQDN

Choose an internal subdomain under your real corporate domain (e.g. `powerprompt.internal.company.com`, resolved exclusively on your internal DNS / VPN). Avoid raw IP addresses, plain HTTP, and `.local` suffixes (rejected by enterprise OAuth/OIDC providers and incompatible with `Secure` session cookies).

```bash
sudo mkdir -p /opt/powerprompt && cd /opt/powerprompt
sudo mkdir -p data/postgres config backups
```

### Step 2: Container Registry Authentication

```bash
echo "YOUR_ACCESS_TOKEN" | sudo docker login ghcr.io -u YOUR_USERNAME --password-stdin
```

### Step 3: Environment File (`/opt/powerprompt/.env`)

Generate unique cryptographic keys following the [On-Premise Cryptographic Keys & Secrets](/installation/secrets-management/) guide, then create `/opt/powerprompt/.env`:

```dotenv
# ==============================================================================
# Power Prompt Enterprise v2 On-Premise Configuration
# ==============================================================================
NODE_ENV=production
DEPLOYMENT_TOPOLOGY=ON_PREMISE
PORT=8080
HOST=0.0.0.0

# 1. Corporate Domains, Cookies & CORS
FRONTEND_URL=https://powerprompt.internal.company.com
API_PUBLIC_URL=https://powerprompt.internal.company.com
BACKEND_URL=https://powerprompt.internal.company.com
ALLOWED_ORIGINS=https://powerprompt.internal.company.com
COOKIE_SECURE=true
ENABLE_DEMO_RESET_CRON=false

# 2. PostgreSQL 17 + pgvector (4-Role Least-Privilege Separation)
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

# 3. Mandatory Cryptographic Secrets (Fail-Closed Startup)
JWT_SECRET=CHANGE_ME_JWT_SECRET_BASE64URL
ORIGIN_KEY=CHANGE_ME_ORIGIN_KEY_BASE64URL
DATA_ENCRYPTION_KEY=CHANGE_ME_64_HEX_CHARS_AES_256_GCM
PP_PSEUDONYMIZATION_MASTER_KEY=CHANGE_ME_64_HEX_CHARS_HMAC_SHA256

# Ed25519 Audit Chain Anchoring (PKCS#8 DER base64 + quoted JSON SPKI DER base64 map)
SECURITY_AUDIT_SIGNING_KEY_ID=key-2026-11-onprem
SECURITY_AUDIT_SIGNING_KEY=CHANGE_ME_ED25519_PRIVATE_PKCS8_DER_BASE64
SECURITY_AUDIT_VERIFY_KEYS='{"key-2026-11-onprem":"CHANGE_ME_ED25519_PUBLIC_SPKI_DER_BASE64"}'

# 4. Extension Pinning & Internal Outbound CIDR Allowlist (anti-SSRF, requires DEPLOYMENT_TOPOLOGY=ON_PREMISE)
ALLOWED_EXTENSION_IDS=
CONNECTOR_ALLOWED_CIDRS=10.0.0.0/8,172.16.0.0/12,192.168.0.0/16
MCP_ALLOWED_INTERNAL_CIDRS=10.0.0.0/8,172.16.0.0/12,192.168.0.0/16

# 5. RAG Embedding Mode: true = 100 % offline local vectors | false = semantic OpenAI via DB System API Key
PP_FORCE_DETERMINISTIC_EMBEDDINGS=true

# 6. Initial SUPER_ADMIN Bootstrap (remove SEED_PASSWORD immediately after first login!)
SEED_ADMIN_EMAIL=ai-admin@company.com
SEED_PASSWORD=CHANGE_ME_INITIAL_STRONG_PASSWORD_ONCE
```

> **LLM API Keys:** Never place `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, or any LLM secret in `.env`. 100 % of AI provider gateways and LLM API keys are configured via the secure web interface (`ADMINISTRATION > System Setup` and `OPERATIONS > Organisation > API Keys`) and stored encrypted with `AES-256-GCM` in PostgreSQL.

> **Choosing `PP_FORCE_DETERMINISTIC_EMBEDDINGS` (`true` vs `false`):** Set `true` for air-gapped or Zero Cloud Egress deployments (instant local lexical vectors, zero external traffic). Set `false` when an OpenAI or compatible System API Key is authorised in the web interface to benefit from semantic RAG search across synonyms and multilingual queries (with automatic fallback to deterministic mode if unavailable). Decide before ingesting your first Knowledge Bases: changing this mode later requires restarting the backend and re-indexing existing Knowledge Bases so stored and query vectors share the same vector space.

Lock down permissions immediately:

```bash
sudo chmod 600 /opt/powerprompt/.env
sudo chown root:root /opt/powerprompt/.env
```

### Step 4: Docker Compose Manifest (`/opt/powerprompt/docker-compose.yml`)

Use the official **`pgvector/pgvector:pg17`** image so the `vector` extension is available:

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

### Step 5: Database Extensions, Isolated Migrations & Initial Seed

> **Managed PostgreSQL (RDS, Cloud SQL, Azure Flexible Server):** Initial role provisioning (`provision-db-roles.sh`) and schema migrations require an administrative account holding `CREATEROLE` and target role membership (or `SUPERUSER` in self-hosted clusters). The API service never runs under this account: it starts exclusively as `powerprompt_app` with `DB_ENFORCE_LEAST_PRIVILEGE=true`.

```bash
cd /opt/powerprompt

# 1. Start the full stack: database (extensions + least-privilege roles) -> migrate -> backend (powerprompt_app)
sudo docker compose up -d

# 2. Run the initial bootstrap seed once
sudo docker compose exec backend pnpm knex:seed

# 3. Run the daily retention maintenance job (e.g. via cron at 04:15 UTC under pp_maintenance_worker)
sudo docker compose --profile maintenance run --rm security-retention
```

---

## 4. Hardened Nginx Reverse Proxy & TLS

> **Security Check (`CVE-2026-123007`):** Run `nginx -v` before enabling `http2 on;`. Keep `http2 on;` only on `>= 1.30.7` (Stable), `>= 1.31.9` (Mainline), or a patched distro package (e.g. Debian 13 `1.26.3-3+deb13u11`). Note also that Nginx `add_header` directives inside a `location` block override `server`-level headers, so security headers are explicitly repeated inside `location /`.

Create `/etc/nginx/sites-available/powerprompt.conf`:

```nginx
server {
    listen 80;
    server_name powerprompt.internal.company.com;
    server_tokens off;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    http2 on; # Remove this line if Nginx binary is < 1.30.7 / unpatched for CVE-2026-123007
    server_name powerprompt.internal.company.com;
    server_tokens off;

    ssl_certificate /etc/ssl/certs/powerprompt-internal.crt;
    ssl_certificate_key /etc/ssl/private/powerprompt-internal.key;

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

    # Block Swagger/OpenAPI endpoints in production
    location ^~ /api/docs {
        return 404;
    }

    # Fastify API (600s timeout for long-running LLM streaming)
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

    # Static SPA (repeat security headers because Cache-Control is set here)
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

## 5. Connecting Enterprise AI Gateways

Configure LLM gateways directly inside the web interface (`ADMINISTRATION > System Setup > Provider gateways`, `System API Keys`, `System Models`, and `ADMINISTRATION > AI Models > Authorised`):
* **Sovereign Local Inference (Zero Cloud Egress):** Deploy an OpenAI-compatible inference server (`vLLM` or `Ollama`) on internal GPU hardware, enable `DEPLOYMENT_TOPOLOGY=ON_PREMISE`, allow its subnet in `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS`, and register its private URL in `Provider gateways`.
* **Private Cloud Endpoints (`Azure OpenAI` / `AWS Bedrock`):** Register your Private Link / VPC endpoint URL and organisation API keys in `OPERATIONS > Organisation > API Keys`.

---

## 6. OAuth 2.0/2.1, Microsoft Graph, Google Drive & MCP Connectors

Power Prompt supports delegated user connectors (`Microsoft SharePoint & OneDrive`, `Microsoft Outlook & Calendar`, `Google Drive`), remote or internal MCP servers (`Notion`, `Atlassian`, `Miro`, internal MCP), and Webhooks (`n8n`, `Power Automate`) **without exposing your On-Premise instance to the public internet**:
* The backend only initiates **outbound** `443/TCP` HTTPS connections to approved providers.
* The OAuth redirect URI (`https://powerprompt.internal.company.com/api/v1/integrations/oauth/callback`) is followed strictly by the user's browser inside your corporate network or VPN.

| Connector | Required Outbound `443/TCP` Hosts (Backend only) |
|---|---|
| **Microsoft SharePoint & OneDrive** | `login.microsoftonline.com`, `graph.microsoft.com`, `*.sharepoint.com`, `*.1drv.com` |
| **Microsoft Outlook & Calendar** | `login.microsoftonline.com`, `graph.microsoft.com` |
| **Google Drive (Google Workspace)** | `accounts.google.com`, `oauth2.googleapis.com`, `www.googleapis.com` |
| **Open SaaS MCP Servers (DCR)** | `mcp.notion.com`, `mcp.atlassian.com`, `mcp.miro.com` (if enabled) |
| **Internal Automations & MCP** | Private LAN/VLAN endpoints allowlisted in `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS` |

> **Known Vendor Whitelist Limitation (`Canva`, `Figma`):** Hosted MCP servers operated by Canva and Figma enforce closed partner redirect-URI whitelists and reject private corporate domains in public DCR. In On-Premise environments, prioritise native connectors (`SharePoint`, `Outlook`, `Google Drive`), open MCP servers (`Notion`, `Atlassian`, `Miro`), internal MCP servers, and Webhooks (`n8n`, `Power Automate`).

---

## 7. First Login Bootstrap, MFA, Break-Glass & SSO / SCIM v2.0

1. **Initial `SUPER_ADMIN` Login:** Navigate to `https://powerprompt.internal.company.com` and sign in using the `SEED_ADMIN_EMAIL` / `SEED_PASSWORD` credentials seeded in Step 5.
2. **Harden & Purge `SEED_PASSWORD`:** Change the password immediately in **Personal Space > Security**, activate **TOTP MFA**, store recovery codes in your enterprise vault, then **remove `SEED_PASSWORD`** from `/opt/powerprompt/.env` and restart the backend container.
3. **Designate & Test a `Break-Glass Administrator`:** Create or designate a dedicated emergency account with mandatory TOTP MFA and verify its emergency sign-in workflow (documented in your Enterprise onboarding kit; `30 min` non-renewable session, fail-closed audit). Never enable `Enforce SSO` before verifying Break-Glass access.
4. **Configure Identity Federation (`OIDC` / `SAML 2.0` / `SCIM v2.0`):** Open **Administration > System Setup > Identity & SSO**, enter your IdP metadata (Entra ID, Okta, Keycloak, Ping, Google Workspace), configure **Group Mapping**, and generate your SCIM Bearer token.
5. **Sandbox Test & Enforce SSO:** Run **`[ Test SSO connection ]`** (`SSO_TEST`) to verify signatures and group mapping safely before enabling **`Enforce SSO`**.

---

## 8. Post-Installation Verification (`Smoke Tests`)

```bash
# 1. Verify container status and UTC clock drift (< 5 s)
sudo docker compose ps
date -u "+%Y-%m-%d %H:%M:%S UTC"

# 2. Verify canonical API health endpoint (expected: HTTP 200)
curl -sS https://powerprompt.internal.company.com/api/system/health

# 3. Verify hardened security headers and absence of Nginx version disclosure
curl -sSI https://powerprompt.internal.company.com | grep -iE "HTTP/|server:|strict-transport-security|content-security-policy|x-frame-options|x-content-type-options"

# 4. Confirm /api/docs is blocked in production (expected: 404)
curl -s -o /dev/null -w "API_DOCS_STATUS=%{http_code}\n" https://powerprompt.internal.company.com/api/docs
```

---

## 9. Backups, GDPR Erasure Replay & Upgrades

### Automated Daily Binary Backup (`pg_dump -Fc`)

```bash
0 2 * * * docker compose -f /opt/powerprompt/docker-compose.yml exec -T database pg_dump -U pp_admin -Fc -b --no-owner --no-privileges powerprompt_prod > /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump && sha256sum /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump > /opt/powerprompt/backups/pp_$(date +\%Y\%m\%d).dump.sha256
```

### Mandatory Post-Restore Privilege Reconciliation & GDPR Replay (DR / Article 17)

After restoring any historical PostgreSQL backup (`--no-owner --no-privileges`), reconcile least-privilege ownership and grants via the dedicated SQL helper, then run the erasure replay job so previously erased user data is never resurrected:

```bash
cd /opt/powerprompt
sudo docker compose exec -T database psql -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" \
  -c "SELECT public.reconcile_runtime_role_privileges('${POSTGRES_USER}');"
sudo docker compose exec backend pnpm gdpr:replay-erasures --dry-run
sudo docker compose exec backend pnpm gdpr:replay-erasures
```

### Version Upgrade Procedure

```bash
cd /opt/powerprompt
TS=$(date +%Y%m%d_%H%M%S)
sudo docker compose exec -T database pg_dump -U pp_admin -Fc -b --no-owner --no-privileges powerprompt_prod > "backups/pre_upgrade_${TS}.dump"
sudo docker compose pull
sudo docker compose run --rm migrate
sudo docker compose up -d
curl -sS https://powerprompt.internal.company.com/api/system/health
```

---

## 10. Technical Support

* **Documentation Portal:** [https://doc.powerprompt.eu](https://doc.powerprompt.eu)
* **Technical Support:** `support@powerprompt.eu`
* **Diagnostic Bundle (never include `.env` or secret keys):** Power Prompt version, `nginx -v`, `/api/system/health` output, and `sudo docker compose logs --tail=50 backend`.
