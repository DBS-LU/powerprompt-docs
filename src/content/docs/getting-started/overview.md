---
title: "Platform Overview"
description: "Navigation structure, governed AI asset types, organisational hierarchy, and B2B subscription tiers in Power Prompt."
---

Power Prompt is a B2B platform for AI governance, governed asset management, multi-model execution, and agentic workflow orchestration. It is available as a managed European SaaS service and as a self-hosted On-Premise deployment.

---

## 1. Navigation Structure

The left navigation sidebar is organised into four functional sections, complemented by the user menu at the bottom (**Personal Space**). Each section can be expanded or collapsed independently.

| Sidebar Section | Available Modules | Typical Audience |
|---|---|---|
| **Tools** | **Power Chat**, **Builder** (*Prompt Architect*, *Prompt Improver*, *Skill Architect*), **Converter** | All authenticated users |
| **Assets** | **Prompts** (*Prompts*, *Templates*), **Skills**, **Agents**, **Processes**, **Knowledge** | All authenticated users (actions governed by role) |
| **Operations** | **Executions** (*Processes*, *Approval Inbox*, *Execution Ledger*), **Usage & Costs** (*AI Usage*, *FinOps*, *Quotas & Budgets*, *API Keys*, *Activity Logs*), **AI Strategy** (*Adoption & ROI*, *Governance & Risk*, *Value Model*), **Governance** (*Enterprise Policies*, *Tools*, *DLP & PII Rules*, *EU AI Act Registry*, *Security Audit Log*, *GDPR & Retention*), **Organisation** (*Organisations*, *Teams*, *Users*, *Workspaces*, *API Keys*, *Connectors*) | Team Managers, Organisation Managers, Platform Administrators (Standard Users have limited access to their own approvals and runs) |
| **Administration** | **Administration**, **AI Models**, **Prompt Management**, **Prompt Studio**, **Theme Studio**, **Translation Centre**, **System Setup** | Platform Administrators only (hidden from standard client roles) |
| **Personal Space** | **Profile**, **Security**, **Preferences**, **Extensions**, **Integrations** | All authenticated users |

---

## 2. Governed Asset Types

Power Prompt manages six categories of governed AI assets within a single lifecycle and audit model:

| Asset Type | Purpose | Where It Is Managed |
|---|---|---|
| **Prompt** | Reusable instruction template with dynamic `{{variables}}` and up to 4 tags. | **Assets > Prompts** |
| **Skill** | Reusable operational method (Markdown procedure, optional structured input/output deliverables, linked knowledge bases, and governed tools). | **Assets > Skills** |
| **Agent** | Specialised AI assistant combining inline system instructions (persona), optional skills, knowledge bases, tools, and optional personal memory. | **Assets > Agents** |
| **Process** | Multi-step BPMN 2.0 workflow combining Human Tasks (approval forms), Skill Tasks, Agent Tasks, System Tasks, and conditional or parallel gateways. | **Assets > Processes** |
| **Knowledge** | Governed RAG knowledge base (structured Markdown notes or uploaded documents extracted in memory and indexed for hybrid search). | **Assets > Knowledge** |
| **Enterprise Policy** | Organisational security policy defining mandatory rules, DLP & PII filtering, chat retention, and Human-in-the-Loop (HITL) approval thresholds. | **Operations > Governance > Enterprise Policies** |

---

## 3. Organisational Hierarchy and Classification

Every asset belongs to a strict multi-tenant hierarchy that determines access rights, API key inheritance, connector availability, and cost attribution:

```mermaid
graph TD
    Org["Organisation (Tenant, Policies, Connectors, Seat Quota)"]
    Team["Team (Operational Unit, Cost Centre, AI Provider Keys)"]
    WS["Workspace (Collaborative Project Container)"]
    Cat["Category (Prompts only)"]
    Asset["Governed Asset (Prompt, Skill, Agent, Process, Knowledge)"]

    Org --> Team
    Team --> WS
    WS --> Cat
    Cat --> Asset
    WS --> Asset
```

* **One account, one organisation:** Each user account belongs to exactly one active organisation at any time, ensuring clear tenant isolation.
* **Classification vs visibility:** From the **Classification** menu inside each asset editor, you define where the asset is stored (**Team**, **Workspace**, and **Category** for Prompts). For Skills, Agents, Processes, and Knowledge bases, you also control who can view and run the published asset (**Only Me**, **Team**, or **Entire Organisation**).
* **Prompts governance:** A draft Prompt is visible only to its author (and in read-only audit mode to managers). Once published, it is available to authorised members of its Workspace and Category.

---

## 4. Subscription Tiers (100% B2B)

Power Prompt operates exclusively under B2B plans. All plans use a **Bring Your Own Key (BYOK)** model for AI execution: no external AI provider key is pre-injected into customer organisations.

| Tier | Seat Allocation | Target Usage | Key Characteristics |
|---|---|---|---|
| **PRO** | 1 seat (dedicated solo container) | Independent consultants, specialists, and single-user professionals | Full access to **Tools**, **Assets**, and personal settings in an isolated single-seat organisation. |
| **TEAM** | 20 seats by default (adjustable) | Departments, SMEs, and multi-team organisations on European SaaS | Multi-team management, shared workspaces, FinOps budgets and quotas, OAuth 2.0/2.1 connectors, governance policies, DLP/PII, and EU AI Act registry. |
| **ENTERPRISE** | Custom seat capacity | Regulated organisations and large accounts (SaaS or On-Premise) | All TEAM capabilities plus Enterprise SSO (**OIDC** / **SAML 2.0**), **SCIM v2.0** directory provisioning, Group Mapping, and optional On-Premise deployment with local AI inference gateways (**Ollama**, **vLLM**). |

---

## 5. Lifecycle and Execution Principles

* **Direct editing and automatic drafts:** Assets use two-digit semantic versioning (`1.0`, `1.1`, `2.0`). Editing a published version automatically creates a working draft without disrupting active users. Publishing promotes the draft as a minor (`+0.1`) or major (`+1.0`) immutable version.
* **Flexible model routing:** Prompts, Skills, and Agents can remain model-agnostic, recommend preferred models, or lock a specific authorised model when strict reproducibility is required.
* **Unified telemetry and audit:** Every execution from **Power Chat**, **Builder**, **Processes**, browser extensions, or the integration API is evaluated against active security policies and recorded in **Operations > Executions > Execution Ledger** and **Operations > Usage & Costs**.
