---
title: "Which Component to Use?"
description: "Decision guide explaining when to choose a Prompt, Skill, AI Agent, BPMN 2.0 Process, Knowledge Base, or Enterprise Policy in Power Prompt."
---

Power Prompt structures enterprise AI work around **six distinct governed components**. Choosing the right component keeps your workspace clear, avoids unnecessary complexity, and ensures security policies apply cleanly at every level.

---

## 1. Quick Decision Matrix

| Your Goal | Recommended Component | Where to Manage | Typical Author / Owner |
|---|---|---|---|
| Reuse a clear written instruction with optional `{{variables}}` | **[Prompt](/user-guide/creating-prompts/)** | **Assets > Prompts** | Any collaborator (in an authorised workspace category) |
| Formalise a repeatable specialist method or SOP (with optional structured output or tools) | **[Skill](/user-guide/skills/)** | **Assets > Skills** | Collaborator (`Only Me`) or Manager (`Team` / `Organisation`) |
| Combine instructions/posture, one or more Skills, Knowledge bases, tools, and optional memory for interactive chat or delegation | **[AI Agent](/user-guide/agents/)** | **Assets > Agents** | Collaborator (`Only Me`) or Manager (`Team` / `Organisation`) |
| Orchestrate a multi-step workflow with conditional branches (`XOR`), parallel tasks (`AND`), or Human-in-the-Loop (HITL) approvals | **[Process (BPMN 2.0)](/user-guide/processes/)** | **Assets > Processes** | Collaborator (`Only Me`) or Manager (`Team` / `Organisation`) |
| Ground answers in verified internal documents, internal notes, or federated cloud sources with citations | **[Knowledge Base](/user-guide/knowledge/)** | **Assets > Knowledge** | Collaborator (`Only Me`) or Manager (`Team` / `Organisation`) |
| Enforce security levels, DLP/PII rules, chat retention, budgets, or HITL requirements across teams | **[Enterprise Policy](/manager-guide/governance-and-policies/)** | **Operations > Governance > Enterprise Policies** | Organisation Manager or Platform Administrator |

---

## 2. How the Components Fit Together

Each component plays a dedicated role and builds cleanly on the previous layers:

```mermaid
flowchart LR
    KB["Knowledge Bases\n(Verified Sources)"] --> SK["Skills\n(Reusable SOPs)"]
    TOOLS["Native Tools &\nConnectors"] --> SK
    KB --> AG["AI Agents\n(Role + Memory)"]
    TOOLS --> AG
    SK --> AG
    AG --> PR["BPMN 2.0 Processes\n(Orchestration & HITL)"]
    SK --> PR
    PR --> EX["Execution Center\n(Approvals & Audit Ledger)"]
    AG --> EX
    POL["Enterprise Policies\n(DLP, Retention & Guardrails)"] -.-> EX
```

**How to read this flow:**
1. **Knowledge Bases** supply verified internal facts, and **Native Tools & Connectors** supply actions (document generation, web search, Microsoft 365, Google Drive, MCP, Webhooks).
2. **Skills** package a repeatable business procedure (SOP) using those sources and tools, without carrying a conversational persona.
3. **AI Agents** combine role instructions (persona), one or more Skills, Knowledge bases, tools, and optional personal memory. They can be invoked directly in **Tools > Power Chat** (`@Agent`) or inside Processes.
4. **BPMN 2.0 Processes** chain Skills, Agents, system connectors, conditional gateways, and Human-in-the-Loop approvals into auditable workflows.
5. **Enterprise Policies** wrap every execution automatically (in **Power Chat**, test runners, Processes, and API runs) and record full traceability in **Operations > Executions > Execution Ledger**.

---

## 3. Practical Examples: When to Stop at a Simpler Component

Start with the simplest component that achieves the goal, and graduate only when the use case genuinely requires it:

| Concrete Scenario | Best Choice | Why |
|---|---|---|
| "I want my team to draft consistent customer follow-up emails using `{{client_name}}` and `{{topic}}`." | **Prompt** | A single structured instruction with variables invoked via `/Prompts` in **Power Chat** or the browser extension is sufficient. |
| "I want a strict 5-step contract risk checklist extracted into a standardised JSON structure and report." | **Skill** | A repeatable SOP with a **Structured JSON** or **Hybrid** deliverable mode can be reused across multiple Agents and Processes. |
| "I want a Legal Assistant in Power Chat that answers questions using our policy Knowledge base, runs two review Skills, and queries SharePoint." | **AI Agent** | Combines persona instructions, inherited Skills, RAG citations, and governed connectors in an interactive `@Agent`. |
| "When a contract risk score exceeds a threshold, route the dossier to a Legal Manager for formal sign-off before pushing a summary via Webhook." | **BPMN 2.0 Process** | Requires deterministic `XOR` routing, a formal **Approval Inbox (HITL)** pause, and end-to-end audit certification. |

---

## 4. Scope, Visibility, and Lifecycle Rules

* **Anchor hierarchy:** Every asset belongs to an **Organisation -> Team -> Workspace** (and a **Category** for Prompts), configured via the **Classification** button inside each editor.
* **Three visibility levels (Skills, Agents, Knowledge, Processes):** **Only Me** (private), **Team** (shared with assigned team members), and **Entire Organisation**. Prompts inherit visibility directly from their **Team -> Workspace -> Category**.
* **Safe updates everywhere:** Editing a published Prompt, Skill, Agent, or Knowledge base creates an automatic working draft without interrupting colleagues or running Processes (see [Versioning & Auto-Draft](/user-guide/versioning-and-history/)).
* **Next step:** Review [Roles & Access Rights](/getting-started/roles/) to see what each role can create, share, and govern.
