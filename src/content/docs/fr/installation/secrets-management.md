---
title: "Clés cryptographiques et secrets On-Premise"
description: "Guide de référence pour générer, configurer et protéger les clés cryptographiques d'un déploiement Power Prompt On-Premise."
---

Ce guide décrit les variables cryptographiques obligatoires pour exploiter **Power Prompt Enterprise** au sein de votre propre infrastructure privée (datacenter sur site ou cloud privé souverain).

---

## 1. Principes fondamentaux de sécurité

1. **Démarrage Fail-Closed :** le serveur applicatif refuse de démarrer si une variable cryptographique obligatoire est absente ou mal formée. Aucun secret par défaut ni mot de passe codé en dur n'existe dans les images logicielles.
2. **Cloisonnement strict des secrets sur l'hôte :** sous Linux natif (`systemd`), séparez impérativement les identifiants dans trois fichiers `chmod 600` détenus par `root:root` (`/etc/powerprompt/backend.env` pour le runtime `powerprompt_app` sous `pp-app`, `/etc/powerprompt/migration.env` pour les migrations DDL et `/etc/powerprompt/maintenance.env` pour `pp_maintenance_worker` sous `pp-maintenance`, avec `PP_DISABLE_DOTENV=1`). Sous Docker Compose, verrouillez `/opt/powerprompt/.env` en `chmod 600 root:root` pour la substitution Compose et injectez exclusivement les variables nécessaires à chaque conteneur via `environment:` (sans jamais monter `env_file: .env` dans `backend` ou `frontend`).
3. **Zéro clé API LLM dans `.env` :** 100 % des passerelles fournisseurs, clés API LLM et jetons OAuth de connecteurs sont configurés via l'interface sécurisée et stockés chiffrés dans PostgreSQL 17 en **AES-256-GCM** avec dérivation de clé par organisation (**HKDF-SHA256**).
4. **Conservation séparée des clés :** sauvegardez `DATA_ENCRYPTION_KEY`, `PP_PSEUDONYMIZATION_MASTER_KEY` et les clés `SECURITY_AUDIT_*` dans votre coffre-fort IT d'entreprise (HSM, HashiCorp Vault, CyberArk, KeePassXC) séparément des sauvegardes de base de données.

---

## 2. Génération des clés obligatoires

Générez des clés uniques à haute entropie sur un poste d'administration sécurisé ou dans votre coffre-fort d'entreprise avant le premier démarrage :

```bash
# 1. Mot de passe PostgreSQL (32 caractères alphanumériques compatibles URI)
openssl rand -base64 32 | tr -dc 'A-Za-z0-9' | head -c 32

# 2. JWT_SECRET et ORIGIN_KEY (exécuter 2 fois pour obtenir 2 secrets distincts)
openssl rand -base64 48 | tr -d '\n'

# 3. DATA_ENCRYPTION_KEY et PP_PSEUDONYMIZATION_MASTER_KEY (exécuter 2 fois : 64 car. hex exacts)
openssl rand -hex 32

# 4. Paire de clés Ed25519 pour le scellement de la chaîne d'audit
# IMPORTANT : ne jamais utiliser openssl rand -hex 32 pour SECURITY_AUDIT_SIGNING_KEY.
# Le service d'ancrage exige PKCS#8 DER base64 (privée) et SPKI DER base64 (publique).
docker run --rm node:24-alpine node -e '
const crypto = require("crypto");
const { privateKey, publicKey } = crypto.generateKeyPairSync("ed25519");
console.log("SECURITY_AUDIT_SIGNING_KEY=" + privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"));
console.log("PUBLIC_SPKI_B64=" + publicKey.export({ type: "spki", format: "der" }).toString("base64"));
'
```

---

## 3. Matrice des variables cryptographiques

| Variable | Format attendu | Rôle |
|---|---|---|
| `DB_USER` / `DB_PASSWORD` | `powerprompt_app` + 32 car. alphanumériques | Authentification moindres privilèges de l'application sur PostgreSQL 17 (`DB_ENFORCE_LEAST_PRIVILEGE=true`) |
| `PP_DB_MIGRATION_URL` | URI PostgreSQL administrateur (`pp_admin`) | Connexion hors runtime dédiée aux migrations DDL et sauvegardes `pg_dump` (conteneur `migrate` ou `/etc/powerprompt/migration.env`) |
| `PP_DB_MAINTENANCE_URL` | URI PostgreSQL (`pp_maintenance_worker`) | Connexion isolée dédiée à la rétention quotidienne (partitions d'audit, ledger et télémétrie via `security-retention` ou `/etc/powerprompt/maintenance.env`) |
| `JWT_SECRET` | `>= 32` car. Base64URL | Signature des jetons d'accès JWT (les refresh tokens sont hachés `SHA-256` en base) |
| `ORIGIN_KEY` | `>= 32` car. Base64URL | Jeton de liaison origine / reverse proxy |
| `DATA_ENCRYPTION_KEY` | Exactement 64 car. hex (256 bits) | Clé maître `AES-256-GCM` + `HKDF-SHA256` (clés LLM, secrets MFA, jetons OAuth 2.1, artefacts) |
| `PP_PSEUDONYMIZATION_MASTER_KEY` | Exactement 64 car. hex (256 bits) | Clé maître HMAC-SHA256 de pseudonymisation des journaux |
| `SECURITY_AUDIT_SIGNING_KEY_ID` | Identifiant de clé | Identifiant de la clé Ed25519 active (ex. `key-2026-11-onprem`) |
| `SECURITY_AUDIT_SIGNING_KEY` | Ed25519 PKCS#8 DER base64 | Clé privée scellant les ancres cryptographiques de la chaîne d'audit |
| `SECURITY_AUDIT_VERIFY_KEYS` | Objet JSON quoté `key_id -> SPKI DER base64` | Clés publiques conservées pour vérifier les ancres d'audit actives et historiques |

---

## 4. Hygiène opérationnelle en datacenter client

* **Purger `SEED_PASSWORD` après le bootstrap :** dès la première connexion du compte `SUPER_ADMIN`, le changement de mot de passe et l'activation du MFA TOTP, supprimez la ligne `SEED_PASSWORD` du fichier `.env` et redémarrez le backend.
* **Conserver les clés publiques historiques :** lors d'une rotation de la clé Ed25519 selon la politique de votre entreprise, conservez les anciennes clés publiques dans `SECURITY_AUDIT_VERIFY_KEYS` sur toute la période de rétention afin de préserver la vérifiabilité des ancres passées.
* **Ne jamais changer `DATA_ENCRYPTION_KEY` sans migration :** toute modification de `DATA_ENCRYPTION_KEY` rend illisibles les secrets, clés API, jetons OAuth et artefacts déjà chiffrés en base en l'absence d'une procédure de ré-chiffrement planifiée.
