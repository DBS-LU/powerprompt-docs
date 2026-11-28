---
title: "Best Practices and AI Governance Methodology"
description: "Operational recommendations for designing Prompts, Skills, AI Agents, RAG Knowledge Bases, BPMN 2.0 Processes, connectors, and FinOps governance."
---

Reliable enterprise AI adoption relies on clear asset boundaries, consistent workspace organisation, and disciplined governance habits across users, managers, and administrators.

---

## 1. Prompts and Templates

* **Use explicit operational titles:** State the concrete task and domain clearly (for example `[Support] Incident Triage Summary` or `[Legal] Contract Liability Review`).
* **Keep categories concise:** Maintain 3 to 6 clear categories per workspace so collaborators locate `/Prompts` rapidly in **Power Chat**, the browser extension, and the Microsoft 365 Add-in.
* **Apply the 4-tag rule:** Assign up to 4 standardised tags per Prompt for clean cross-workspace filtering.
* **Parameterise recurring inputs:** Replace changing values (client name, date, language, audience) with dynamic `{{variables}}` so the same Prompt stays reusable across the team.
* **Version instead of duplicating:** Edit existing published Prompts using **Direct-Edit & Auto-Draft** with concise release notes instead of creating duplicate files (`prompt_v2_final`).

### Recommended 5-Section Prompt Structure

```markdown
# 1. ROLE
You are a [domain specialist role].

# 2. CONTEXT
[Business situation, audience, and scope].

# 3. TASK
[Numbered sequential instructions].

# 4. CONSTRAINTS
- Rely exclusively on the provided input and reference sources; flag missing facts explicitly.
- Keep a neutral, factual, concise professional tone.

# 5. OUTPUT FORMAT
Return a Markdown table with columns:
| Topic | Finding | Risk Level | Recommended Action |
```

---

## 2. Skills (`Assets > Skills`)

* **Keep Skills stateless and persona-free:** Document the exact repeatable procedure (SOP) in Markdown. Leave conversational tone and escalation posture to the calling **AI Agent**.
* **Do not hardcode security or DLP rules:** Security policies, DLP redaction, and HITL gates are enforced centrally by **Operations > Governance**.
* **Leave models Agnostic by default:** Lock a specific model only when a Skill depends on a particular capability or compliance boundary.
* **Choose the right deliverable mode:** Keep **Freeform Markdown** (default) for human-readable reports; use **Structured JSON** or **Hybrid** when downstream BPMN `XOR` gateways or external API consumers need typed fields.
* **Restrict external connector operations explicitly:** When attaching external connectors (Microsoft 365, Google Drive, MCP), use **Select specific operations** and the **Read-only only** filter whenever write actions are unnecessary.

---

## 3. AI Agents and Personal Memory (`Assets > Agents`)

* **Compose rather than inflate:** Keep an Agent's inline System Instructions focused on its role, decision boundaries, and escalation criteria, and attach modular **Skills** for complex analytical procedures.
* **Keep Personal User Memory `OFF` by default:** Enable it only on Agents where remembering an individual collaborator's recurring format or style preferences adds genuine operational value.
* **Separate memory from corporate knowledge:** Never rely on personal memory for shared corporate procedures, legal clauses, or product documentation; store shared reference corpora in **Assets > Knowledge**.
* **Review inherited footprints before publishing:** Inspect the `Via Skill` rows in the **Knowledge** and **Tools** panels so you know every source and connector the Agent will expose before promoting it to **Team** or **Entire Organisation**.

---

## 4. Knowledge Bases and RAG (`Assets > Knowledge`)

* **Match chunking presets to document structure:**
  * **Compact (`256` tokens):** FAQs, glossaries, short policy articles.
  * **Standard (`512` tokens, default):** SOPs, contracts, internal procedures, user manuals.
  * **Large Context (`1024` tokens):** Long technical specifications and complex multi-section reports.
* **Upload clean digital sources:** Ensure PDFs contain a real digital text layer (OCR scanned documents beforehand) and clear Markdown/Word headings so chunk headers preserve context.
* **Validate in `Test & Query Lab` before sharing:** Inspect extracted chunks in the **Document & Chunk Inspector**, test natural-language questions and exact codes with **Hybrid Search (RRF)**, verify active **DLP / PII** redaction, and test a **Grounded AI Answer** before linking the base to production Agents.

---

## 5. BPMN 2.0 Processes and HITL (`Assets > Processes`)

* **Keep process granularity readable:** Target roughly 6 to 14 business steps per process rather than splitting minor actions into excessive micro-tasks.
* **Place Human Tasks at real decision boundaries:** Use **Human Tasks** (with structured decision forms and read-only reviewed variables) where accountability, sign-off, or exception handling is required.
* **Review every SOP import carefully:** After using **Import SOP / Document**, inspect the **Business points to review** list in the Discovery Summary Banner, qualify every Draft Task, and bind published Skills and Agents manually before publishing.
* **Separate interactive and unattended connectors:** Use organisation-managed connectors (`n8n`, Action Webhooks, organisational Bearer/API Key/HMAC integrations) for scheduled Cron processes rather than personal OAuth 2.1 connectors.

---

## 6. Governance, Security, and FinOps for Managers

* **Apply least privilege and MFA:** Assign **Standard User** by default, reserve **Organisation Manager** for designated leads, require TOTP MFA for all managers (mandatory for Break-Glass accounts), and audit team rosters periodically.
* **Tier security policies by department sensitivity:** Keep **Standard** as organisation baseline, assign **Strict** to HR, Legal, and Finance teams, and reserve **Critical** (ephemeral chat, strict blocking, mandatory HITL) for regulated or zero-trust operations.
* **Enable Four-Eyes where possible:** Activate optional Four-Eyes dual approval in **Operations > Governance > Enterprise Policies** once at least two Organisation Managers are active.
* **Review FinOps and Value Model monthly:** Check average cost per run by model and asset type in **Operations > Usage & Costs > FinOps**, set team monthly caps in **Quotas & Budgets**, and calibrate workspace hourly rates in **Operations > AI Strategy > Value Model**.
