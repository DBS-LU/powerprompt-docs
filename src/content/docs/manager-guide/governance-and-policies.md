---
title: "AI Governance, Enterprise Policies and DLP"
description: "Managing Enterprise Policies, Most Restrictive Wins composition, Tools governance, DLP & PII rules, EU AI Act Registry, Security Audit Log, and GDPR & Retention in Operations > Governance."
---

**Operations > Governance** is the compliance, security, and risk control console for **Organisation Managers** (strictly scoped to their own organisation) and **Platform Administrators** (multi-tenant selector). Team Managers and Standard Users do not have access to this console.

It brings together **six interconnected tabs**: **Enterprise Policies**, **Tools**, **DLP & PII Rules**, **EU AI Act Registry**, **Security Audit Log**, and **GDPR & Retention**.

---

## 1. Enterprise Policies (`Operations > Governance > Enterprise Policies`)

![Governance console showing the six governance tabs and the three baseline Enterprise Policies with DLP and HITL controls](/images/v2/en/governance-policies.png)

Power Prompt enforces server-side security policies across every native AI run (**Power Chat**, **Builder**, **Skills**, **Agents**, **BPMN Processes**, and API runs).

### Three Baseline Security Tiers
Every organisation inherits a read-only platform baseline structured into three tiers, which managers can extend with custom organisation-default or team-specific policies:

| Security Tier | Baseline Policy | Default DLP / PII Action | Chat History Retention | Human Approval (`HITL`) |
|---|---|---|---|---|
| **Standard** | `Standard AI Governance` (platform floor) | **Redact** financial & national IDs (`IBAN`, `Credit Card`, `SSN`) | `30 days` automatic purge | None |
| **Strict** | `Sensitive Data Protection (HR & Legal)` | **Redact** all 5 built-in PII detectors + custom DLP rules (buffered streaming inspection) | `30 days` automatic purge | **Write & external tools** |
| **Critical** | `Zero-Trust & Regulated Ops (NIS2 & DORA)` | **Block** requests matching any of the 5 PII detectors or critical custom DLP rules | **Strict ephemeral** (zero server chat storage; personal memory disabled) | **Mandatory** (all final outputs and tools) |

> **Important:** Under a **Critical** effective policy, external third-party inference via the asset resolution API is blocked (`HTTP 403`) and generated process artefacts expire automatically after 15 minutes.

### Scope Assignment and `Most Restrictive Wins`
* **Organisation Default Policy:** Exactly one published default policy acts as the mandatory floor for the entire organisation. It cannot be deleted or unpublished without designating a replacement in the same step. If no active default policy exists, AI inference is blocked fail-closed.
* **Team Policies:** Optional additional policies assigned to one or more teams (for example assigning **Strict** to HR and Legal, or **Critical** to Finance/Treasury).
* **Deterministic Composition (`Most Restrictive Wins`):** At every run, Power Prompt resolves the platform baseline, the organisation default, every active team the user belongs to, and the invoked asset's owning team, taking the strictest rule independently across four dimensions:
  1. **Security Tier & DLP Mode:** `Critical > Strict > Standard`; `Block > Redact > None`; union of active detectors.
  2. **Chat History Retention:** `Strict ephemeral > 30 days > Unlimited`.
  3. **HITL Gate:** `Mandatory (all outputs & tools) > Write & external tools > None`.
  4. **Constitutional Security Directives (`Prompt Shield`):** Additive union so team-specific directives reinforce rather than overwrite corporate security rules.
* **Monotonicity:** Nested runs (`Process -> Agent -> Skill`) and HITL resumptions can only maintain or strengthen the effective policy, never weaken it.

### Policy Editor, Simulator, and Optional Four-Eyes Approval
* **Effective Policy Simulator:** Select any user and asset combination to preview the exact resolved policy and contributing policies before publishing changes.
* **Direct-Edit & Auto-Draft Editor:** Policies follow the same direct-edit and draft lifecycle as other assets, requiring a **Change Rationale** and **Review Due Date** (default +12 months) on every publication.
* **Four-Eyes Approval (Optional):** Organisation Managers can enable dual approval when at least two active Organisation Managers exist. Once enabled, publishing policies, changing policy scope, reducing log retention, or disabling Four-Eyes requires approval from a second distinct manager within 7 days.

---

## 2. Tools Governance (`Operations > Governance > Tools`)

The **Tools** tab uses a two-view toggle (**`Tools (7)`** and **`Connectors (N)`**) and never exposes technical secrets or credentials:

### `Tools (7)` (Built-in Native Capabilities)
Lists the seven built-in runtime capabilities (**Web Search**, **Document Reader**, **Word Builder**, **Excel Builder**, **PowerPoint Builder**, **Chart Renderer**, **Math & Data Sandbox**). Click **Inspect & Govern** on any tool to view its immutable technical specification and isolation guarantees (read-only) and configure three organisation controls:
1. **Allow capability in organisation** (Enabled / Disabled).
2. **Human approval policy (`HITL`):** `Auto-approved` or `HITL Required`.
3. **Access scope:** Entire Organisation or specific teams.

### `Connectors (N)` (External Business Connectors)
Governs external connectors registered in [Connectors: M365, Google Drive & MCP](/manager-guide/connectors/):
* Enable or disable a connector for the organisation.
* Assign authorised teams (removing a team automatically revokes stored personal OAuth tokens for users no longer in an authorised team).
* Enable or disable individual operations and set per-operation HITL policy (**Inherit**, **Auto-approved**, or **HITL Required**). Write operations discovered on MCP servers or optional Outlook write operations start disabled by default.
* Review and acknowledge **Schema drift** alerts before blocked upstream changes can run again.

---

## 3. DLP & PII Rules (`Operations > Governance > DLP & PII Rules`)

The DLP & PII engine inspects content sequentially across **five control points**: inbound inputs & RAG chunks, tool call arguments, tool outputs (quarantined as untrusted content), outbound AI answers (including buffered sliding-window inspection in streaming mode), and **Redact-Before-Persist** before writing chat history, execution logs, review comments, or personal agent memory.

### Three Rule Types
1. **Built-in PII (5 algorithmic detectors, non-deletable):**
   * **`IBAN`:** International IBAN formats validated with ISO 7064 Modulo 97 checksum.
   * **`Credit Card`:** 13 to 19 digit sequences validated with issuer prefix and Luhn checksum.
   * **`SSN`:** National identification checksums (Luxembourg 13-digit CNS, France 15-digit NIR, Belgium 11-digit National Register).
   * **`Phone`:** E.164 and national formats with automatic exclusion of dates and currency amounts.
   * **`Email`:** Structural RFC 5322 validation.
2. **Keywords:** Comma-separated lists of confidential project names, client codes, or internal terms matched case-insensitively on word boundaries.
3. **Custom Regex:** Custom structured patterns (up to `500` characters) compiled exclusively with the linear-time **Google RE2** engine and automatically benchmarked under `50 ms` on a 100 KB sample to eliminate ReDoS risk.

### Rule Actions, Security Tiers, and Live Simulator
* **Actions:** Choose **Inherit from policy**, **Redact** (with a custom tag such as `[CONFIDENTIAL]`), or **Block** (stops the request before reaching any AI model).
* **Security tiers:** Assign each rule to one or more tiers (`Standard`, `Strict`, `Critical`).
* **Live Simulator:** Paste sample text and simulate **By policy** or **By context** (`User + Asset`) to preview `Allowed`, `Redacted`, or `Blocked` results and matched rules before activation.

> **Note:** The DLP engine is strictly deterministic and never stores intercepted raw sensitive text in security logs (zero-text audit rule). Free-form narrative sensitive information (such as unstructured health notes) is caught only if covered by custom Keyword/Regex rules; combine **Critical** ephemeral policies with zero-data-retention AI provider contracts for regulated workloads.

---

## 4. EU AI Act Registry (`Operations > Governance > EU AI Act Registry`)

Automatically inventories all **published** production assets (**Agents**, **Processes**, directly invocable **Skills**, and **Power Chat**), excluding unpublished drafts.

* **Classification & Assessment Drawer:** Qualify each system under Regulation (EU) 2024/1689 (**Not Assessed**, **Prohibited (Art. 5)**, **High-Risk (Annex III)**, **Limited Transparency (Art. 50)**, or **Minimal Risk**). Includes an Art. 5 screening checklist, default 12-month review schedule, and dedicated fields for Annex III categories, Art. 6(3) derogation, Art. 14 human oversight, risk documentation, and FRIA requirement when marked High-Risk. All assessment history is preserved immutably.
* **Publication Gate:** Any system qualified as **Prohibited** or **High-Risk** in **Action Required** status is blocked from publishing or promoting to **Team** or **Entire Organisation** until remediated.
* **Signed Compliance Dossier:** Export a cryptographically signed JSON or Markdown dossier covering Articles 11, 12, 14, and 50, together with user AI issue reports submitted from Power Chat and Process Runner.

---

## 5. Security Audit Log (`Operations > Governance > Security Audit Log`)

Maintains the unified, tamper-evident, append-only audit log for security, compliance, and administration across **eleven event categories** (**DLP & PII Incident**, **Governance Modification**, **HITL Human Decision**, **Access Denied (403)**, **Authentication & Access**, **Administration & Organisation**, **API Keys & Credentials**, **Asset Lifecycle**, **GDPR Operation**, **System Integrity**, and **User Concern**):
* **Cryptographic chain:** Every event is chained with `SHA-256` hashes and anchored daily with signed `Ed25519` proofs. Event payloads follow a strict **zero-text** rule (pseudonymised actor IDs, event types, rule IDs, and counts; never raw prompts, replies, secrets, or plaintext emails).
* **Tenant isolation & BYOK visibility:** Organisation Managers consult all categories strictly scoped to their own organisation (including organisation, team, and user BYOK API key events under **API Keys & Credentials**), while platform-level system credentials and global AI model events remain isolated to Platform Administrators.
* **Inspection & Integrity Verification:** Filter by category, severity, inference origin, date range, or search term; export CSV or JSON; click **Verify Integrity** to recompute the cryptographic chain against signed anchors and confirm `INTACT` status (if a verification window exceeds 50,000 events, the modal reports a partial check and invites you to narrow the date range).

For deeper cryptographic and infrastructure security guarantees, see [Security, Audit & Compliance](/admin-guide/security-compliance/).

---

## 6. GDPR & Retention (`Operations > Governance > GDPR & Retention`)

* **Log Retention Window:** Configure security and execution log retention between **6 and 24 months** (default **12 months**). Expired log partitions are detached automatically only after writing a signed cryptographic anchor and rolling up anonymised FinOps totals. Authorised managers can also trigger a manual retention purge and review the unified purge/erasure history table.
* **Regulatory Exports:**
  * **Records of Processing Activities (GDPR Art. 30):** One-click export of processing records.
  * **User Data Export (GDPR Art. 15 & 20):** Exports all personal data held for a user, including user-created artefact metadata and personal connector metadata (without ever exporting secret tokens).
* **Certified Right to Erasure (GDPR Art. 17):**
  1. Ensure the user account is **Suspended/Deactivated** and not placed under **Legal Hold** (manageable per user in this tab).
  2. Click **Preview Erasure** to review exact record counts across data classes (`Content`, `Identity`, `Evidence`, `Certificate`).
  3. Enter the request reference, received date, and reason, and confirm execution.
  4. Power Prompt permanently deletes personal chats, artefacts, personal agent memories, review comments, sessions, MFA settings, and OAuth tokens, anonymises error logs, preserves pseudonymised zero-text audit evidence as required by law, registers a replay-protection marker so backup restorations or SCIM syncs cannot recreate the erased identity, and issues a cryptographically signed erasure certificate.
