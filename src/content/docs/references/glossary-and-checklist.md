---
title: "Glossary and Onboarding Checklists"
description: "Reference definitions of Power Prompt v2 concepts and step-by-step operational onboarding checklists by role."
---

Use this glossary and role-based checklists as an operational reference when onboarding teams or administering Power Prompt.

---

## 1. Terminology Glossary

| Term | Operational Definition |
|---|---|
| **Prompt** | Governed natural-language instruction stored in a mandatory **Team -> Workspace -> Category** hierarchy, optionally parameterised with `{{variables}}` and up to `4` tags. |
| **Prompt Template** | Reusable prompt pattern browsable in **Assets > Prompts > Templates** and importable via CSV to accelerate team workspace setup. |
| **Dynamic Variable (`{{...}}`)** | Placeholder inside a Prompt that automatically renders structured input fields in **Power Chat**, the test modal, the browser extension, and the Microsoft 365 Add-in. |
| **Skill** | Stateless, reusable operational procedure (Markdown SOP) without persona, bundling optional Knowledge Bases, governed tools, model rules, and structured output deliverables (`Freeform Markdown`, `Structured JSON`, `Hybrid`). |
| **AI Agent** | Specialised multi-turn assistant combining inline System Instructions & Persona, optional Skills, direct and inherited Knowledge Bases, governed tools, model routing, and optional Personal User Memory. |
| **Personal User Memory** | Opt-in (`OFF` by default), strictly per-user long-term Agent memory (`Semantic` preferences and `Episodic` summaries) screened by DLP before storage, capped at 90-day retention unless pinned, and fully manageable/erasable by the user. |
| **Knowledge Base (RAG)** | Governed retrieval repository (**Document Collection** extracted strictly in RAM, **Internal Note & Rule**, or read-only connector search) indexed for hybrid semantic + keyword (RRF) search and testable in **Test & Query Lab**. |
| **BPMN 2.0 Process** | Visual multi-step workflow orchestrating **Skill Tasks**, **Agent Tasks**, **Human Tasks** (decision forms), **System Tasks**, and `XOR` / `AND` / `Inclusive` gateways, supporting standard BPMN 2.0 XML round-trip and AI SOP import. |
| **Human-in-the-Loop (HITL)** | Mandatory human approval pause triggered either by an Enterprise Security Policy gate or a BPMN **Human Task**, reviewed in **Operations > Executions > Approval Inbox** with atomic single-execution locking. |
| **Power Chat** | Governed multi-model conversational workspace (**Tools > Power Chat**) supporting `/Prompts`, `@Agents`, `#Knowledge`, RAM-only file attachments, saved vs ephemeral threads, and downloadable encrypted deliverables. |
| **Builder** | Assisted authoring workspace (**Tools > Builder**) grouping **Prompt Architect**, **Prompt Improver**, and **Skill Architect** (including SOP / `SKILL.md` conversion). |
| **Direct-Edit & Auto-Draft** | Unified versioning lifecycle across Prompts, Skills, Agents, Knowledge Bases, and Policies: editing a published `1.0` asset automatically opens a single isolated draft (`1.1`) without disrupting production until published (`+0.1` or `+1.0`). |
| **Latest Published Resolution** | Dynamic runtime rule ensuring Agents, Skills, and Processes always execute the latest published version of linked sub-assets while never leaking unpublished drafts into live runs. |
| **Enterprise Policy & Most Restrictive Wins** | Server-side security policy model (`Standard`, `Strict`, `Critical`) merged deterministically across platform floor, organisation default, user teams, and asset owner team by retaining the strictest rule per dimension. |
| **DLP & PII Guardrails** | Deterministic 5-checkpoint data loss prevention engine combining 5 algorithmic built-in PII detectors (`IBAN`, `Credit Card`, `SSN`, `Phone`, `Email`), keyword lists, and linear-time **Google RE2** regular expressions. |
| **BYOK vs System API Keys** | **BYOK** (organisation/team keys in **Operations > Organisation > API Keys**) powers all business AI runs; **System API Keys** (in **Administration > System Setup**) power internal platform tools like Builder without touching customer quotas. |
| **BYOA Connectors & Personal Integrations** | Organisation-registered Microsoft 365 / Google Drive apps (**Bring Your Own App**), remote MCP servers, and Action Webhooks governed in **Operations > Governance > Tools**; individual users link delegated OAuth 2.1 accounts in **Personal Space > Integrations**. |
| **Execution Ledger & Audit Certificate** | Append-only record of all native and external governed runs (**Operations > Executions > Execution Ledger**) with waterfall step traces and downloadable EU AI Act Article 12 aligned JSON certificates. |
| **Break-Glass Administrator** | Designated active **Organisation Manager** with local password and strict TOTP MFA required before enabling **Enforce SSO**, providing a 30-minute audited emergency recovery session during IdP outages. |

---

## 2. Operational Onboarding Checklists

### 2.1 Platform Administrator / IT (Dedicated & On-Premise)

| Setup Step | Status |
|---|:---:|
| Reverse proxy TLS, CORS origins, and cryptographic secrets configured per On-Premise guides | [ ] |
| **Administration > System Setup > Provider gateways** configured (cloud and/or local `Ollama`/`vLLM`) | [ ] |
| **System API Keys** and **System Models** (with isolated **Fallback Models**) registered and probed | [ ] |
| **Administration > AI Models** allowlist enabled and catalogue synced with EUR pricing | [ ] |
| **System Setup > Emails** SMTP configuration tested for invitations, MFA, and HITL alerts | [ ] |
| If Enterprise SSO is used: OIDC/SAML tested in sandbox (`Test SSO Configuration`), Break-Glass Manager designated with TOTP MFA, SCIM v2.0 & Group Mapping verified before enabling `Enforce SSO` | [ ] |

---

### 2.2 Organisation Manager and Team Manager

| Setup Step | Status |
|---|:---:|
| Teams and collaborative Workspaces created in **Operations > Organisation** | [ ] |
| Collaborators invited (or synchronised via SSO/SCIM) within allocated seat quota | [ ] |
| Organisation and/or Team **AI API Keys (BYOK)** registered and tested | [ ] |
| Default and team **Enterprise Policies** (`Standard`, `Strict`, `Critical`) reviewed in **Operations > Governance** | [ ] |
| Custom **DLP & PII Rules** tested in the Live Simulator; **Four-Eyes** enabled if 2+ Org Managers exist | [ ] |
| External **Connectors** (M365 Entra BYOA, Google Drive Internal BYOA, MCP, Webhooks) registered and approved per team/operation in **Governance > Tools** | [ ] |
| Monthly **Quotas & Budgets** configured in **Operations > Usage & Costs** | [ ] |
| **Value Model** hourly rates calibrated in **Operations > AI Strategy > Value Model** | [ ] |
| Published Agents and Processes assessed in **Operations > Governance > EU AI Act Registry** | [ ] |

---

### 2.3 Standard User

| First Steps | Status |
|---|:---:|
| Account activated (via email invitation or corporate SSO) and **TOTP MFA** enabled in **Personal Space > Security** | [ ] |
| Active Team and Workspace verified in the **Context & Governance** card of **Power Chat** (for multi-workspace accounts) | [ ] |
| Authorised personal OAuth accounts (Microsoft 365, Google Drive, MCP) linked in **Personal Space > Integrations** if needed | [ ] |
| Tested **Tools > Power Chat** (`/Prompts`, `@Agents`, `#Knowledge`, RAM-only attachments) and **Tools > Converter** | [ ] |
| Created or tested a first Prompt, Skill, or Agent (using **Tools > Builder** if starting from scratch or an SOP) | [ ] |
| Installed the **Browser Extension** and/or **Microsoft 365 Add-in** from **Personal Space > Extensions** | [ ] |
