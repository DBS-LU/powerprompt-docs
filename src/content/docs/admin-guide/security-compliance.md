---
title: "Security, Audit Trail, and Compliance"
description: "Data encryption, immutable event logging, AI governance policies, DLP/PII guardrails, and GDPR / EU AI Act / NIS2 / SOC 2 alignment."
---

Power Prompt embeds enterprise-grade security and regulatory compliance controls into its architectural foundation.

---

## 1. Cryptographic Protection and Data Encryption

Safeguarding proprietary AI assets, API credentials, and OAuth tokens relies on stringent cryptographic controls:
* **Encryption in Transit:** All client, API, and extension traffic is encrypted using TLS 1.2 / TLS 1.3 with hardened cipher suites, `HSTS`, and `Content-Security-Policy` headers.
* **Encryption at Rest (`AES-256-GCM` + `HKDF-SHA256`):** Provider API keys (BYOK), MFA secrets, OAuth 2.0/2.1 connector tokens (bound to `tenantId:userId:toolId`), and execution artifacts are encrypted in PostgreSQL 17 using **AES-256-GCM** with tenant-scoped key derivation (`HKDF-SHA256`).
* **Hardened Sessions & Identity Federation:** Sessions rely on `HttpOnly; Secure; SameSite=Lax` refresh cookies with atomic rotation, reinforced by TOTP MFA, **SSO (`OIDC` PKCE / `SAML 2.0`)**, **`SCIM v2.0`** directory provisioning, `Enforce SSO`, and an audited `Break-Glass` emergency administrator workflow.

---

## 2. Comprehensive Security Audit Trail

To satisfy enterprise compliance and regulatory audit mandates, Power Prompt records an immutable, append-only log of system and AI execution events:
* **Tamper-Evident Cryptographic Chain:** Security audit logs are partitioned and linked via a **SHA-256** hash chain sealed by **Ed25519** cryptographic anchors.
* **Authentication & Identity Events:** Timestamps of successful logins, failed attempts, MFA challenges, SSO/SCIM provisioning events, and `Break-Glass` sessions.
* **AI Asset & Execution Traceability (`Execution Ledger`):** Full provenance for Prompt, Skill, Agent, Knowledge, Policy, and BPMN Process lifecycle actions and runtime executions.
* **Access Control & Governance Shifts:** Records of role reassignments, DLP/policy edits, API key provisioning, and authorised model updates.

Audit trail records are tamper-evident and can be exported in structured formats for compliance reviews and external oversight.

---

## 3. Regulatory Compliance

Power Prompt is designed to support major European and international regulatory frameworks:
* **General Data Protection Regulation (GDPR):**
  * Built-in support for data subject rights (access/portability Art. 15 & 20, erasure Art. 17 across execution artifacts, logs, memories, and connector tokens, plus post-restore erasure replay).
  * Formal zero-training guarantees on prompt and document content.
  * 100 % EU sovereign SaaS hosting or dedicated On-Premise deployment within customer datacentres.
* **EU AI Act (`Regulation (EU) 2024/1689`):** Built-in AI System Registry (**Operations > Governance > EU AI Act Registry**), Art. 12 immutable execution ledger, and Art. 14 Human-in-the-Loop (`HITL`) approval controls.
* **NIS2, DORA & SOC 2 Alignment:** Strong tenant isolation (`1 Account = 1 Organisation`), runtime isolated sandboxing for analytical calculations, outbound SSRF protection, and structured retention and disaster recovery procedures.

---

## 4. Enterprise AI Governance Policies and DLP & PII Guardrail Engine

Under **Operations > Governance**, Power Prompt enforces deterministic guardrails across all AI executions (`Power Chat`, `Skills`, `Agents`, `BPMN Processes`, and API calls) through its unified **Policy Enforcement Gateway**.

### 4.1. Three Enterprise Policy Levels (**Enterprise Policies**)
Every organisation is provisioned with 3 baseline governance policies covering its teams (evaluated under the **Most Restrictive Wins** rule when multiple policies apply):
* **Standard (`Corporate Standard AI Governance`)**: default organisation policy, automatic redaction (`REDACT`) of financial and national identifiers (`IBAN`, `SSN`, `CREDIT_CARD`).
* **Strict (`Strict GDPR & Sensitive Data Protection`)**: tailored for HR, Legal, and Finance teams, extending redaction to personal contact details (`EMAIL`, `PHONE`) and enforcing Human-in-the-Loop (`HITL`) approval on external or write tools.
* **Critical (`Critical Zero-Trust & Regulated Operations`)**: tailored for regulated operations (NIS2, DORA, Executive), immediately blocking (`BLOCK`) any request containing sensitive data and enforcing ephemeral chat sessions.

### 4.2. The 3 DLP Rule Types (**DLP & PII Rules**)
The **DLP & PII Rules** catalogue serves as the single source of truth for configuring rule scope by organisation and by policy security level (`Standard`, `Strict`, `Critical`). It supports **3 complementary rule types**:

| UI Type | Internal Code | Origin | Detection Mechanism | Concrete Example |
|---|---|---|---|---|
| **1. Built-in PII (`Natif PII`)** | `BUILTIN` | System (pre-installed) | Regular expression + **mathematical or contextual validation** eliminating false positives | IBAN, Credit card, National ID / SSN, Email, Phone |
| **2. Keywords (`Mots clés`)** | `KEYWORD` | Administrator | Comma-separated term list, **case-insensitive** with automatic **word boundaries (`\b`)** | `Project Titan, Merger 2026, Client Alpha` |
| **3. Regex (`Expressions`)** | `REGEX` | Administrator | Custom structured pattern compiled with high-security **Google RE2** (linear-time guarantee) | `DOS-\d{4}-[A-Z]{3}` (e.g. `DOS-2026-LUX`) |

1. **Built-in PII (`BUILTIN`)**: the 5 pre-installed detectors verify official mathematical check digits to prevent masking ordinary numbers:
   * **IBAN (`IBAN`)**: validates the official **ISO 7064 Modulo 97** checksum.
   * **Credit Cards (`CREDIT_CARD`)**: validates the **Luhn** algorithm and issuer prefix (13 to 19 digits).
   * **National Identifiers (`SSN`)**: validates the Luxembourg 13-digit CNS matricule (dual Luhn + Verhoeff check), French 15-digit NIR (Modulo 97 key), and Belgian 11-digit National Register (Modulo 97 key).
   * **Phone Numbers (`PHONE`)**: detects international/national phone formats while automatically excluding calendar dates (`2026-10-23`) and currency amounts (`12.500,00 EUR`).
   * **Email Addresses (`EMAIL`)**: validates RFC 5322 structure.
2. **Keywords (`KEYWORD`)**: allows administrators to enter a comma-separated list of confidential terms (M&A codenames, sensitive clients). Matching is case-insensitive and respects word boundaries (`\b`).
3. **Regex (`REGEX`)**: captures custom structured corporate identifiers (contract numbers, employee IDs, internal API keys). Every expression is compiled via **Google RE2** and automatically benchmarked against a 100 KB corpus (strict 50 ms maximum budget) to prevent any runtime slowdown.

For each rule, administrators select the applicable policy levels (`Standard Policy`, `Strict Policy`, `Critical Policy`) and enforcement action (`Inherit from policy`, `Redact data`, or `Block request`) directly inside the DLP rule modal.

---

## 5. Related Operational Guides

* **[AI Governance, Policies & DLP](/manager-guide/governance-and-policies/):** Day-to-day administration of Enterprise Policies, Tools governance, DLP rules, EU AI Act Registry, Security Audit Log, and GDPR retention/erasure.
* **[Execution Center & HITL](/manager-guide/executions-and-approvals/):** Supervising Approval Inbox decisions, waterfall traces, and EU AI Act Art. 12 audit certificates.
* **[Enterprise Identity, SSO & SCIM](/admin-guide/identity-and-sso/):** OIDC/SAML 2.0 federation, SCIM v2.0 atomic offboarding, Group Mapping, Enforce SSO, and Break-Glass resilience.
