---
title: "AI Agents and Personal Memory"
description: "Building, governing, and running specialised AI Agents with inline system instructions, Skills, Knowledge bases, tools, model routing, and personal user memory."
---

An **AI Agent** in Power Prompt is a governed, multi-turn assistant tailored to a specific role or business function. An Agent brings together inline **System Instructions & Persona**, optional [Skills](/user-guide/skills/), [Knowledge Bases](/user-guide/knowledge/), governed native and external tools, model routing rules, and optional personal user memory.

Published Agents can be invoked with `@Agent` inside [Power Chat](/user-guide/power-chat/), executed as steps inside [BPMN 2.0 Processes](/user-guide/processes/), or called programmatically via the [Platform Integration API](/api/platform-core-api/).

---

## 1. Navigating the Agents Catalogue (`Assets > Agents`)

![Agents catalogue listing the official @Power Prompt assistant with its bound Skills, governance policy, and version](/images/v2/en/agents-catalog.png)

Open **Assets > Agents** in the left sidebar to browse and manage Agents within your access scope.

### Toolbar Controls
* **Search:** Filter Agents by name or role summary.
* **Team & Workspace:** Scope the catalogue to a specific team or workspace.
* **Filters:** Compact popover grouping **Visibility** (`Only Me`, `Team`, `Entire Organisation`) and **Status** (`Published`, `Draft`, `Archived`).
* **Favourites (`★`):** Filter the table to Agents you have starred. Starred Agents also appear first under **My Favourites** when typing `@` in **Power Chat**.
* **Create:** Open the single-screen Agent editor.

### Table Actions
Each Agent row provides direct actions:
* **Favourite (`★`):** Pin or unpin the Agent in your personal favourites list.
* **Launch in Power Chat:** Open a governed conversation with this published Agent pre-attached.
* **Edit:** Open the Agent editor. Managers inspecting a private Agent belonging to a team member open it in read-only audit mode.
* **Copy:** Copy the Agent's system instructions to your clipboard.
* **Duplicate:** Clone the Agent configuration into a selected workspace.
* **Delete:** Remove the Agent via the confirmation dialog (typing `DELETE` is required for shared published Agents). If the Agent is still linked to an active BPMN Process, deletion is blocked until the Process reference is removed.

---

## 2. Building an Agent on a Single Screen

Power Prompt uses a unified single-screen Agent editor with no separate System Prompt library to maintain.

### Header and Classification
Click **Classification** in the top-right corner to set:
* **Team** and **Workspace** (required before publication).
* **Visibility:** **Only Me**, **Team**, or **Entire Organisation**.

### Core Identity Fields
1. **Agent Name:** Display name shown in the catalogue and `@Agent` menu (minimum 3 characters).
2. **Role Summary:** Concise summary of the Agent's mandate (mandatory for publication).
3. **System Instructions & Persona (Markdown):** Inline Markdown editor (up to `60,000` characters, with **Write** and **Preview** tabs) defining the Agent's role, tone, decision boundaries, escalation rules, and response structure.

---

## 3. Configuring Agent Capabilities (5 Ordered Panels)

Five ordered panels below the System Instructions configure everything the Agent can access:

### 3.1 Skills
Attach zero, one, or several published [Skills](/user-guide/skills/).
* Skills are optional: an Agent can operate with System Instructions and Knowledge/Tools alone, or delegate specialised sub-tasks to bound Skills.
* Bound Skills always resolve dynamically to their **latest published version**. Draft edits on a Skill never leak into live Agent runs.

### 3.2 Knowledge
Attach published [Knowledge Bases](/user-guide/knowledge/) directly to the Agent.
* Any Knowledge Base already attached to one of the Agent's bound Skills appears automatically as a read-only **Via Skill** item so you always have a complete view of grounded sources.
* Direct and inherited Knowledge Bases resolve dynamically to their latest published version.

### 3.3 Tools
Attach any of the 7 native governed tools (**Web Search**, **Document Reader**, **Word Builder**, **Excel Builder**, **PowerPoint Builder**, **Chart Renderer**, **Math & Data Sandbox**) and ready external connectors (MCP servers and Webhooks authorised for the team).
* **Operation scope:** On every ready external connector, choose either **All authorised operations** (default) or **Select specific operations** (explicit allowlist with `Read-only only` filter and `Read-only`, `Write / Mutation`, and `HITL` badges).
* **Inherited tools (`Via Skill`):** Tools required by attached Skills appear automatically in read-only mode so authors can audit the Agent's full operational footprint before publishing. At runtime, direct and inherited tool bindings are merged safely while respecting the declared operation allowlists.
* **Readiness & OAuth badges:** Connectors show their readiness status (`Ready`, `Sync required`, `Revalidation required`, `No enabled operations`) and your personal OAuth link status (`Organisation-managed`, `Connected`, `Not connected`, `Expired`). A disconnected personal account never blocks configuring or publishing the Agent.

### 3.4 Models
Configure the Agent's execution model behaviour:
* **Agnostic (default):** Runs on the authorised model selected by the user in **Power Chat** or by the calling Process.
* **Recommended:** Pre-selects a preferred authorised model while allowing the user to switch models.
* **Locked:** Enforces a specific authorised model whenever the Agent runs.

> **Note:** **Best-of-breed routing with Skills:** If an Agent delegates a step to a bound Skill whose own model setting is **Locked**, that Skill executes on its locked model while the Agent continues orchestrating the conversation on its primary model.

### 3.5 Guardrails & Settings
This panel provides two controls:
1. **Effective security policy floor (read-only):** Displays the governance policy applied to the Agent (DLP/PII filtering, data residency, history rules). Security policies are managed centrally in **Operations > Governance > Enterprise Policies** and cannot be weakened inside an Agent.
2. **Personal User Memory toggle:** Disabled (**OFF**) by default. Enable it only when the Agent benefits from remembering an individual user's recurring working preferences across conversations.

---

## 4. Personal User Memory

When enabled on an Agent, **Personal User Memory** allows the Agent to retain concise, attributed preferences and session takeaways for each individual user while maintaining strict privacy and auditability.

### Core Isolation and Storage Rules
* **Off by default:** Every new Agent starts with Personal User Memory disabled.
* **Strictly per-user scope:** Stored memories belong exclusively to the individual user who created them. Memories are never shared across colleagues or teams. Shared corporate procedures and reference documents must be stored in **Assets > Knowledge**.
* **Atomic entries (max `2,000` characters):** Each stored item is classified as either **Semantic** (formatting preferences, terminology conventions, role details) or **Episodic** (short summary of a past session).
* **Bounded retrieval & audit trail:** At run start, Power Prompt retrieves up to the `5` most relevant active memories (capped at `800` tokens) using hybrid semantic and keyword ranking weighted by pinned status and recency. Every memory injected into a run is recorded in the Execution Ledger.

### Security, DLP, and GDPR Controls
* **Automatic DLP & PII screening before storage:** Every candidate memory (whether entered manually or extracted at the end of a conversation) is inspected against active built-in PII detectors (email addresses, phone numbers, IBANs, payment cards, national ID numbers) and custom organisation DLP rules before persistence. Depending on your effective security policy, sensitive values are redacted (for example `[REDACTED_IBAN]`) or blocked completely.
* **Ephemeral policy override:** If the effective security policy enforces ephemeral chat history, writing new personal memories is automatically disabled.
* **Default retention:** Auto-extracted and episodic memories expire automatically after `90` days unless pinned by the user.
* **Full user control & GDPR compliance:**
  * In **Power Chat**, click **Inspect** on the memory indicator below an assistant reply to see which memories were used, edit or pin them, or delete them.
  * In **Personal Space > Preferences**, view, edit, pin, delete individual items, or purge your entire personal memory in one click.
  * Personal memories are included in GDPR data access/portability exports and permanently deleted during GDPR right-to-erasure workflows.

---

## 5. Publishing, Visibility Promotion, and Compliance Gates

Agents share the **Direct-Edit & Auto-Draft** workflow, right-hand status card, visual **Compare** dialog, and version-filtered **Comments** card described in [Versioning & Auto-Draft](/user-guide/versioning-and-history/) and [Collaboration & Comments](/user-guide/collaboration-and-comments/).

### Pre-Publication Checks
Clicking **Publish** enforces three safeguards:
1. **Required fields & placement:** **Agent Name**, **Role Summary**, **System Instructions & Persona**, **Team**, and **Workspace** must be completed.
2. **Published dependencies:** Every bound Skill and Knowledge Base must have an active published version (non-archived).
3. **Scope compatibility & EU AI Act gate:** When publishing or promoting an Agent to **Team** or **Entire Organisation**:
   * Bound Skills and Knowledge Bases must be compatible with the target visibility scope.
   * The platform checks the Agent's status in **Operations > Governance > EU AI Act Registry**. An Agent classified as prohibited or as high-risk with status **Action Required** cannot be published to a shared scope until compliance requirements are resolved. Unassessed Agents may be published and are automatically listed in the registry for governance review.

### Interactive vs Autonomous Runs with Personal OAuth Connectors
If an Agent attaches an external connector that uses individual OAuth 2.1 user consent (such as Microsoft SharePoint, Microsoft Outlook, Google Drive, or a user-authenticated MCP server):
* **Interactive runs (`Power Chat` or manual process launches):** The Agent runs with the signed-in user's own permissions. If the user has not linked their account yet or their token expired, Power Prompt restores the user's draft and opens a guided prompt to **Personal Space > Integrations**.
* **Autonomous runs (scheduled triggers or external API keys without an interactive user session):** Calls to personal OAuth connectors are blocked (`HTTP 403`) by design so an autonomous job can never borrow another user's or approver's personal credentials. For unattended automation, configure an organisation-managed connector or service credential.

---

## 6. Built-in `@Power Prompt` Official Assistant

Every organisation (`PRO`, `TEAM`, `ENTERPRISE`) is provisioned with the official **`@Power Prompt`** assistant (available in English and French inside **Tools > Power Chat**):
* **Backed by the official v2 Knowledge Bases:** Answers day-to-day questions across **Tools**, **Assets**, **Operations**, and **Personal Space** using the official User & Studio and Manager, Governance & Operations guides.
* **Strict role boundary:** `@Power Prompt` focuses exclusively on organisation-facing menus and politely refers platform-wide `Administration` or On-Premise infrastructure questions to your platform `SUPER_ADMIN`.
