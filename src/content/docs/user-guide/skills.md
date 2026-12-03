---
title: "Skills and Portable Packages"
description: "Creating, configuring, testing, versioning, and importing stateless operational Skills with governed knowledge bases, tools, models, and structured deliverables."
---

A **Skill** in Power Prompt is a reusable, stateless operational procedure written in Markdown. Skills capture *how* a recurring task must be executed (analysis grid, audit checklist, drafting protocol, data transformation) so that the same governed method can be shared across [AI Agents](/user-guide/agents/) and [BPMN 2.0 Processes](/user-guide/processes/).

---

## 1. Design Principles of a Skill

Skills follow a strict separation of responsibilities from Prompts and Agents:

| Aspect | Skill Behaviour |
|---|---|
| **Purpose** | Encapsulates a repeatable business procedure (Standard Operating Procedure) with optional inputs, tools, knowledge, and output structure. |
| **Persona & tone** | None. Persona and conversational posture belong to the calling [AI Agent](/user-guide/agents/). |
| **Security guardrails** | Enforced centrally by the organisation's effective security policy; do not duplicate DLP or compliance rules inside Skill instructions. |
| **Execution model** | Runs in a single bounded pass (including post-reasoning native tool calling when connectors are attached), whereas an Agent runs a multi-turn orchestration loop. |
| **Invocation** | Executed inside an Agent, inside a BPMN Process (`Skill Task`), via the [Platform Integration API](/api/platform-core-api/), or standalone from the **Test Skill** drawer. Skills are not invoked directly with `@` in **Power Chat**. |

---

## 2. Navigating the Skills Catalogue (`Assets > Skills`)

![Skills catalogue table displaying visibility scope, version, publication status, and monochrome quick actions](/images/v2/en/skills-catalog.png)

Open **Assets > Skills** in the left sidebar to browse and manage your organisation's Skills.

### Toolbar Controls
* **Search:** Filter Skills by name or description.
* **Team & Workspace:** Narrow the list to a specific team or collaborative workspace.
* **Filters:** Compact popover combining **Visibility** (`Only Me`, `Team`, `Entire Organisation`) and **Status** (`Published`, `Draft`, `Archived`), with a badge indicating active filter count and a **Reset** link.
* **Import:** Upload a standalone open-standard `SKILL.md` file (`.md`, `.markdown`), an open Agent Skills `.zip` archive, or a portable Power Prompt `.zip` package directly as a private `1.0` draft.
* **Create:** Open the full-screen Skill editor.

### Table Columns and Actions
Each row displays **Name**, **Visibility**, **Version**, **Status**, **Updated**, **Author**, and **Actions**:
* **Edit:** Open the full-screen editor (or read-only audit view when inspecting a private Skill owned by a team member as a manager).
* **Copy:** Copy the Skill's Markdown instructions to your clipboard.
* **Duplicate:** Create an independent copy of the Skill in your chosen workspace.
* **Delete:** Remove a Skill via the confirmation dialog. Deleting a published shared Skill requires typing `DELETE`.

> **Note:** Deletion is protected by a dependency guard. If a Skill is still linked to an active Agent or BPMN Process, deletion is blocked until those references are removed. If the Skill has prior execution history, Power Prompt archives it logically to preserve audit traceability instead of removing historical records.

---

## 3. Creating and Editing a Skill

Click **Create** in **Assets > Skills** (or click **Add to my Skills** from [Builder: Skill Architect](/user-guide/prompt-lab/)) to open the Skill editor.

### Header and Classification
Click **Classification** in the top-right corner to configure:
1. **Team** and **Workspace** (mandatory before publication).
2. **Visibility scope:**
   * **Only Me:** Private to the author (auditable in read-only mode by authorised managers). Standard Users publish Skills at this level.
   * **Team:** Accessible to members of the owning team and any explicitly shared teams.
   * **Entire Organisation:** Accessible across all teams and workspaces in the organisation.

> **Important:** Promoting a Skill to **Team** or **Entire Organisation** requires Team Manager, Organisation Manager, or Platform Administrator rights.

### Core Fields
* **Skill Name:** Clear operational title shown in catalogues and Agent/Process pickers.
* **Description:** Concise statement of the business objective of the Skill (mandatory for publication).
* **Operational Method (Markdown):** Step-by-step SOP detailing inputs to inspect, analysis rules, edge cases, and expected deliverable structure. Switch between **Write** and **Preview** tabs at any time.

### Right-Hand Metadata Panel and Versioning
The right-hand column displays two cards:
1. **Status & Actions:** Shows current **Status** (`Draft` or `Published`), **Version** (`1.0`, `1.1`, `2.0`), **Updated** date, **Author**, and synchronisation state, followed by **Test Skill** and **Compare** (enabled whenever at least two versions exist to review side-by-side or visual diffs).
2. **Comments:** Version-filtered review thread for team feedback (see [Collaboration & Comments](/user-guide/collaboration-and-comments/)).

Skills use the **Direct-Edit & Auto-Draft** model described in [Versioning & Auto-Draft](/user-guide/versioning-and-history/):
* First publication publishes directly to **`1.0`** in one click.
* Editing a published Skill automatically creates a single active draft (`1.1`) while live Agents and Processes continue running `1.0`.
* Publishing a subsequent update lets you choose **Minor update (+0.1)** or **Major version (+1.0)** with mandatory release notes. Deleting the unpublished draft restores the active published version cleanly.

---

## 4. Configuring Capabilities (4 Ordered Panels)

Below the Markdown instructions, four ordered panels define the exact runtime resources and data contract of the Skill:

### 4.1 Knowledge
Attach one or more published [Knowledge Bases](/user-guide/knowledge/) accessible within your scope. Linked bases always resolve dynamically to their **latest published version**, so updating a document in a Knowledge Base immediately benefits the Skill on the next run without republishing the Skill.

### 4.2 Tools
Select the governed tools and external connectors the Skill is allowed to call. Use the filter bar (**All**, **Native tools**, **Connectors**) and search field to locate capabilities:

* **7 native governed tools:**
  * **Web Search:** Controlled web lookup.
  * **Document Reader:** Structured reading of session documents and uploaded files.
  * **Word Builder:** Generates formatted `.docx` deliverables.
  * **Excel Builder:** Generates structured `.xlsx` workbooks.
  * **PowerPoint Builder:** Generates `.pptx` presentations.
  * **Chart Renderer:** Generates `.png`/`.svg` charts from structured datasets.
  * **Math & Data Sandbox:** Deterministic calculations and data processing.
* **External connectors (MCP servers and Webhooks):** External integrations configured in **Operations > Organisation > Connectors** and approved in **Operations > Governance > Tools**.

#### Operation Scope on External Connectors
When you select a ready external connector, expand its scope panel to choose between two modes:
1. **All authorised operations (default):** Grants the Skill access to all active operations authorised for the team in Governance.
2. **Select specific operations:** Restricts the Skill to an explicit allowlist of operations. Use the **Read-only only** quick filter when write operations are present. Each operation displays badges indicating **Read-only**, **Write / Mutation**, and **HITL** (Human-in-the-Loop approval required). Because the allowlist is stored explicitly, newly enabled write operations in Governance are never granted silently to the Skill.

#### Readiness and Personal OAuth Badges
External connectors display two independent status indicators:

| Indicator | Meaning |
|---|---|
| **Ready (N operations)** | Connector is active and has selectable authorised operations. |
| **Sync required** | Connector has no discovered operations yet; an Organisation Manager must synchronise it. |
| **Revalidation required** | Upstream tool schema changed; an Organisation Manager must revalidate it in Governance. |
| **No enabled operations** | Connector is registered, but all operations are disabled in Governance. |
| **Organisation-managed** | Authentication is managed centrally by the organisation. |
| **Connected / Not connected / Expired** | Status of your personal OAuth 2.1 link in [Personal Integrations](/user-guide/personal-integrations/). |

> **Note:** A **Not connected** or **Expired** personal OAuth status never prevents you from attaching a **Ready** connector to a Skill or publishing the Skill for your team. Each user authenticates with their own account at execution time.

#### Runtime Execution and HITL Resume
When a Skill invokes a write or sensitive external operation flagged for Human-in-the-Loop approval, execution pauses cleanly and submits an approval request to **Operations > Executions > Approval Inbox**. Once approved, Power Prompt resumes the Skill directly from the executed tool result without running the write operation a second time.

### 4.3 Models
Skills are **model-agnostic** by default so the calling Agent, Process, or user chooses any authorised model at runtime:
* **Agnostic (default):** Runs on whichever authorised model is active in the calling context.
* **Recommended:** Pre-selects a suggested model in the test drawer while allowing overrides.
* **Locked:** Enforces a specific authorised model whenever the Skill executes, including when called as a sub-task by an Agent running on a different primary model.

### 4.4 Data & Deliverables
Configure how the Skill receives inputs and delivers outputs:

| Output Mode | When to Use It |
|---|---|
| **Freeform Markdown (default)** | Reports, summaries, memos, and analyses intended primarily for human readers. |
| **Structured JSON** | Strict typed indicators and fields required for automated routing (such as `XOR` decision gateways in BPMN Processes or external API integrations). |
| **Hybrid** | Produces both a formatted written report and structured key indicators in the same run. |

* **Input parameters:** Add optional typed fields (name, type, required flag, default value) so **Test Skill** and **BPMN Processes** can render structured input forms automatically.
* **AI-assisted deduction:** Click **Deduce from instructions** to analyse your Markdown SOP and suggest an output mode, input parameters, and output indicators. Existing inputs and default values you entered manually are preserved without overwriting.
* **JSON Schema preview:** Click **View JSON Schema** at the bottom of the modal to inspect the generated contract.

---

## 5. Testing a Skill (`Test Skill` Drawer)

Click **Test Skill** in the right-hand card to validate the Skill directly from the editor:
1. Fill in the generated input fields (pre-populated with default values) or enter free-text instructions if no input parameters are defined.
2. Select an authorised model from the dropdown (pre-selected if `Recommended`, locked if `Locked`).
3. Click **Run** to execute the Skill under your active workspace security policy (DLP/PII inspection is enforced automatically).
4. Review the output (formatted Markdown, structured JSON indicators, or both), along with model used, latency, token consumption, and cost. Every test run is logged for audit traceability.

If the Skill uses a personal OAuth connector that is not yet connected or has expired, the drawer displays a guidance card linking to **Personal Space > Integrations** in a new tab while keeping your entered test inputs intact so you can re-run immediately after connecting.

---

## 6. Import an Existing Skill or Procedure

> **Two ways to turn existing business methods into governed Skills**
>
> 1. **Import directly from Assets > Skills > Import (`.md`, `.markdown`, or `.zip`, up to 5 MB)**: choose the destination **Team** and **Workspace**, then upload either a standalone open-standard `SKILL.md` file (with or without YAML frontmatter), an open Agent Skills `.zip` archive exported from a Git repository (single Skill at root or inside a nested subfolder), or a portable Power Prompt `.zip` package (`manifest.yaml`, `SKILL.md`, `schema.json`, and `tools.json`). Each import creates one Skill as a private `1.0` draft (`Only Me`, model-agnostic) processed strictly in memory with zero disk persistence.
> 2. **Convert an internal SOP document**: in **Tools > Builder > Skill Architect**, click **Attach SOP** and upload a Word document (`.docx`), a digital PDF (`.pdf`), a plain text file (`.txt`), or a Markdown file (`.md`). Power Prompt extracts the document strictly in memory, formats the operational procedure to your organisation's governed standard, and lets you save it in one click to **Assets > Skills**.

### Local Script Governance and Post-Import Summary
Open-source Skill archives often bundle local scripts (`.py`, `.sh`, `scripts/` folders) or supporting reference documents that cannot run unmanaged in a governed enterprise runtime:
* **One Skill per archive:** Archives containing multiple `SKILL.md` definitions are rejected cleanly so you can import each Skill individually under the right team and workspace.
* **Local scripts are never stored or executed:** Any executable or script file inside a `.zip` archive is excluded automatically. After import, the **Post-Import Summary** lists ignored scripts and detected shell directives, and recommends equivalent **governed native tools** (web search, document reader, Word/Excel/PowerPoint builders, chart renderer, or math and data sandbox) without enabling any tool automatically.
* **Reference files:** Supporting documents found in folders such as `references/` or `docs/` are listed in the summary so you can upload them separately into **Assets > Knowledge** if needed.
* **Open the draft immediately:** Click **Open Draft** from the summary screen to inspect the imported Skill in the editor.

### Checking an Imported Skill Before Publication
After importing a file or archive (or saving from **Skill Architect**), review these three points in the editor before clicking **Publish**:
1. Open **Classification** and verify the target **Team**, **Workspace**, and **Visibility** (every imported Skill starts as a private `1.0` draft).
2. Open **Tools** and review any imported tools or recommended governed native tools and external connectors authorised for the target team.
3. Open **Data & Deliverables** and verify that the detected output mode (`Freeform Markdown`, `Structured JSON`, or `Hybrid`) matches how your Agents or Processes will consume the result.
