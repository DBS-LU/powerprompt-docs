---
title: "On-Premise Cryptographic Keys & Secrets"
description: "Reference guide for generating, configuring, and safeguarding cryptographic keys in a customer On-Premise Power Prompt deployment."
---

This guide covers the cryptographic variables required when operating **Power Prompt Enterprise** inside your own private infrastructure (On-Premise or Private Cloud).

---

## 1. Core Security Principles

1. **Fail-Closed Startup:** The backend refuses to boot if any mandatory cryptographic variable is missing or malformed. No default secrets or fallback passwords exist in the application images.
2. **Strict Host Secret Isolation:** On native Linux (`systemd`), separate credentials across three `chmod 600 root:root` files (`/etc/powerprompt/backend.env` for the least-privilege `powerprompt_app` runtime under `pp-app`, `/etc/powerprompt/migration.env` for offline DDL migrations, and `/etc/powerprompt/maintenance.env` for `pp_maintenance_worker` under `pp-maintenance`, with `PP_DISABLE_DOTENV=1`). Under Docker Compose, lock `/opt/powerprompt/.env` to `chmod 600 root:root` for Compose interpolation and inject only scoped variables per container via `environment:` (never mount `env_file: .env` into `backend` or `frontend`).
3. **Zero LLM Keys in `.env`:** 100 % of AI provider gateways, LLM API keys, and OAuth connector tokens are configured through the web interface and stored encrypted inside PostgreSQL 17 using **AES-256-GCM** with tenant-scoped **HKDF-SHA256** key derivation.
4. **Independent Key Custody:** Back up your `DATA_ENCRYPTION_KEY`, `PP_PSEUDONYMIZATION_MASTER_KEY`, and `SECURITY_AUDIT_*` keys inside your corporate secrets vault (e.g. HSM, HashiCorp Vault, CyberArk, KeePassXC) separately from database dumps.

---

## 2. Generating Mandatory Keys

Generate unique, high-entropy keys locally on your administration workstation or inside your enterprise vault before first boot:

```bash
# 1. PostgreSQL password (32 alphanumeric characters, URL-safe)
openssl rand -base64 32 | tr -dc 'A-Za-z0-9' | head -c 32

# 2. JWT_SECRET and ORIGIN_KEY (run twice for two distinct secrets)
openssl rand -base64 48 | tr -d '\n'

# 3. DATA_ENCRYPTION_KEY and PP_PSEUDONYMIZATION_MASTER_KEY (run twice: exact 64 hex chars)
openssl rand -hex 32

# 4. Ed25519 key pair for tamper-evident audit chain anchoring
# IMPORTANT: Do not use openssl rand -hex 32 for SECURITY_AUDIT_SIGNING_KEY.
# The audit anchor service requires PKCS#8 DER base64 (private) and SPKI DER base64 (public).
docker run --rm node:24-alpine node -e '
const crypto = require("crypto");
const { privateKey, publicKey } = crypto.generateKeyPairSync("ed25519");
console.log("SECURITY_AUDIT_SIGNING_KEY=" + privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"));
console.log("PUBLIC_SPKI_B64=" + publicKey.export({ type: "spki", format: "der" }).toString("base64"));
'
```

---

## 3. Cryptographic Environment Variable Reference

| Variable | Format | Purpose |
|---|---|---|
| `DB_USER` / `DB_PASSWORD` | `powerprompt_app` + 32 alphanumeric chars | Least-privilege application authentication on PostgreSQL 17 (`DB_ENFORCE_LEAST_PRIVILEGE=true`) |
| `PP_DB_MIGRATION_URL` | Administrative PostgreSQL URI (`pp_admin`) | Out-of-band connection dedicated to DDL migrations and `pg_dump` backups (`migrate` container or `/etc/powerprompt/migration.env`) |
| `PP_DB_MAINTENANCE_URL` | Maintenance PostgreSQL URI (`pp_maintenance_worker`) | Isolated connection dedicated to daily retention (security audit partitions, ledger, telemetry via `security-retention` or `/etc/powerprompt/maintenance.env`) |
| `JWT_SECRET` | `>= 32` chars Base64URL | Access token signing (refresh tokens are stored hashed with `SHA-256`) |
| `ORIGIN_KEY` | `>= 32` chars Base64URL | Origin / reverse-proxy request binding token |
| `DATA_ENCRYPTION_KEY` | Exact 64 hex chars (256-bit) | Master key for `AES-256-GCM` + `HKDF-SHA256` encryption of LLM keys, MFA secrets, OAuth 2.1 tokens, and execution artifacts |
| `PP_PSEUDONYMIZATION_MASTER_KEY` | Exact 64 hex chars (256-bit) | HMAC-SHA256 master key for audit log pseudonymisation |
| `SECURITY_AUDIT_SIGNING_KEY_ID` | Key identifier string | Active Ed25519 signing key identifier (e.g. `key-2026-11-onprem`) |
| `SECURITY_AUDIT_SIGNING_KEY` | Ed25519 PKCS#8 DER base64 | Private key sealing cryptographic audit chain anchors |
| `SECURITY_AUDIT_VERIFY_KEYS` | Quoted JSON map `key_id -> SPKI DER base64` | Public keys retained to verify historical and active audit chain anchors |

---

## 4. Operational Hygiene for On-Premise Teams

* **Remove `SEED_PASSWORD` after Bootstrap:** Once the initial `SUPER_ADMIN` account has logged in, changed its password, and enabled TOTP MFA, delete `SEED_PASSWORD` from `.env` and restart the backend service.
* **Preserve Historical Verification Keys:** When rotating the Ed25519 audit signing key according to your organisation's security policy, keep previous public keys inside `SECURITY_AUDIT_VERIFY_KEYS` for the entire audit retention period so historical audit anchors remain cryptographically verifiable.
* **Never Modify `DATA_ENCRYPTION_KEY` Without Re-Encryption:** Changing `DATA_ENCRYPTION_KEY` renders previously encrypted API keys, MFA secrets, connector tokens, and artifacts unreadable unless a planned key migration is performed.
