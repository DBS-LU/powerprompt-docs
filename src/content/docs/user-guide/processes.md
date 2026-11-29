---
title: "BPMN 2.0 Processes and Runs"
description: "Designing, generating from SOP documents, validating, publishing, and running governed BPMN 2.0 processes combining Skills, AI Agents, human decisions, and enterprise connectors."
---

**Assets > Processes** provides a visual **BPMN 2.0** studio and execution engine for orchestrating repeatable, multi-step business workflows. A Process combines [Skills](/user-guide/skills/), [AI Agents](/user-guide/agents/), structured human approvals (**Human Tasks**), governed system connectors (**System Tasks**), and conditional or parallel routing gateways under full organisational governance.

```mermaid
flowchart LR
    SRC["Blank, BPMN 2.0 XML, or SOP Import"] --> STUDIO["Visual BPMN 2.0 Studio"]
    STUDIO --> VAL["Structural Validation & Publish"]
    VAL --> RUN["Process Runner (AI, HITL & Deliverables)"]
```

---

## 1. Navigating the Processes Catalogue (`Assets > Processes`)

Open **Assets > Processes** in the left sidebar to view, create, import, and run processes within your scope.

### Toolbar Controls
* **Search:** Filter processes by name or description.
* **Team & Workspace:** Scope the list to a specific team or workspace.
* **Filters:** Compact popover combining **Visibility** (`Only Me`, `Team`, `Entire Organisation`) and **Status** (`Published`, `Draft`, `Archived`).
* **Import BPMN 2.0:** Upload a standard `.bpmn` / `.xml` BPMN 2.0 diagram.
* **Import SOP / Document:** Generate a structured BPMN 2.0 process from an internal procedure or text using an authorised AI model.
* **Create:** Open a blank process in the visual studio.

### Table Actions
Each row provides quick actions based on status and permissions:
* **Run (`▶`):** Available on published processes to launch an execution directly in the **Process Runner**.
* **Edit:** Open the process in the visual studio.
* **Duplicate:** Clone the process package into a selected workspace.
* **Delete:** Remove the process via the confirmation dialog.

---

## 2. Three Ways to Create a Process

### 2.1 Starting from a Blank Canvas
Click **Create** to open the studio with a default Start event, configure **Classification** (`Team`, `Workspace`, and visibility `Only Me`, `Team`, or `Entire Organisation`), and build your workflow using the element palette.

### 2.2 Importing and Exporting Standard BPMN 2.0 XML
Click **Import BPMN 2.0** to upload a standard OMG BPMN 2.0 `.bpmn` or `.xml` file exported from external modelling tools (such as Bizagi, Camunda, or Signavio):
* Preserves task types (`Skill Task`, `Agent Task`, `Human Task`, `System Task`, `SubProcess`), documentation attached to every task, event, and gateway, sequence flow names, conditional expressions, default flows, and typed end events (`Completed`, `Cancelled`, `Business Error`).
* Preserves existing 2D visual coordinates when present in the imported diagram.
* Any process designed in Power Prompt can be exported back to standard BPMN 2.0 XML round-trip.

### 2.3 Generating a Process from an SOP Document (`Import SOP / Document`)
Click **Import SOP / Document** to turn an existing Standard Operating Procedure into a structured BPMN 2.0 draft:
1. Paste plain text or upload a supported office document (`.pdf` digital text, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.csv`, `.html`), up to **`120,000` characters** (roughly 40 to 50 pages). Files are extracted strictly in memory with zero disk storage; scanned PDFs without an extractable text layer are rejected cleanly.
2. Select an active authorised text AI model from the dropdown.
3. Click **Start Import** to run single-pass AI BPMN 2.0 modelling. Progress indicators track extraction, BPMN modelling, structural checks, optional automatic refinement (up to one targeted repair pass if a structural issue is detected), and 2D layout. You can click **Cancel** at any point during generation (maximum timeout: 3 minutes).
4. When the studio opens, an ephemeral **Discovery Summary Banner** appears above the canvas showing:
   * The AI model used and the number of generated tasks, gateways, and end events.
   * An **Auto-refined** badge when automatic structural refinement improved the diagram.
   * An expandable list of **Business points to review** highlighting ambiguities or open questions found in the source SOP.
   * Closing the banner dismisses it without marking the diagram as modified.

> **Important:** For security and governance, SOP import never binds your organisation's Agents or Skills automatically and never executes any step before human review. Generated AI tasks include detailed operational documentation so you can link them to published Skills or Agents in the studio.

---

## 3. Modelling in the Visual Process Studio

![Visual BPMN 2.0 Process Studio combining Governed Skills, Autonomous Agent (@Power Prompt), and Human Review tasks](/images/v2/en/processes-designer.png)

### Workspace Controls
* **View switcher:** Toggle between **Business** view (simplified business cards) and **BPMN 2.0** view (standard BPMN notation).
* **Auto-Align:** Computes a clean, collision-free left-to-right 2D layout at any time.
* **Classification:** Set **Team**, **Workspace**, and visibility (`Only Me`, `Team`, `Entire Organisation`) in the top-right header.
* **Left palette:** Add standard BPMN elements or drag published **Agents** directly onto the canvas.
* **Polymorphic right inspector:** Selecting any node or transition adapts the inspector tabs automatically to the selected element type.

### Supported Node Families

| Node Type | Purpose and Configuration |
|---|---|
| **Start Event** | Defines how the process starts (**Manual**, **API**, **Webhook**, or **Scheduled Cron**) and declares typed **Process Inputs** that automatically generate the launch form. Autonomous triggers (`Webhook`, `API`, `Cron`) are disabled on `Only Me` (private) and `Draft` processes. |
| **Skill Task** | Executes a published [Skill](/user-guide/skills/) mapped to upstream variables and resolved dynamically to its latest published version. |
| **Agent Task** | Executes a published [AI Agent](/user-guide/agents/) resolved dynamically to its latest published version. |
| **Human Task** | Pauses the process for human review, decision, or data entry. Configure the assignee role, optional SLA, read-only **Reviewed Variables** presented to the reviewer, and the visual **Form as Schema** decision form (including a **Standard Validation** preset). Form submissions immediately feed downstream `XOR` gateways or AI tasks. |
| **System Task** | Calls a governed external connector (native Microsoft 365 / Google connectors, MCP servers, or Webhooks). Recoverable connector errors transition the step to `Failed` cleanly instead of leaving the run stuck. |
| **XOR Decision (`X`)** | Exclusive conditional gateway. Configure branch conditions (including equality, comparison, and `is one of` set matching) and designate one mandatory default branch (marked `/`). |
| **AND Parallel (`+`)** | Balanced parallel **Fork** and **Join** gateways. Each branch runs on an isolated working memory snapshot and merges outputs and artefacts deterministically at the Join barrier without collisions. |
| **Inclusive Gateway (`O`)** | Evaluates one or more matching outgoing paths simultaneously before reconverging. |
| **SubProcess** | Encapsulates a reusable sub-flow inside the main diagram. |
| **End Event** | Terminates the flow with a clear business status: **Completed** (nominal), **Cancelled** (terminate), or **Business Error**. |
| **Draft Task** | Unspecified placeholder node used during initial sketching or SOP import. Must be converted into a concrete task type (`Skill`, `Agent`, `Human`, or `System`) before publication. |

---

## 4. Data Propagation, Validation, and Publication

### Working Memory and Artefact Propagation
During execution, Power Prompt maintains a structured working memory shared cleanly across steps:
* Initial inputs, validated step outputs, and **Human Task** form decisions are available to all downstream steps and gateways.
* Generated artefacts (initial uploaded documents, `.docx` reports, `.xlsx` workbooks, `.pptx` slides, `.png`/`.svg` charts, up to `25 MB` each and encrypted per tenant) propagate automatically across nodes so a final Agent or Skill can assemble a composite deliverable.

### Structural Validation and Publication Gates
The studio continuously evaluates structural quality invariants and blocks publication if any blocking error remains:
* Exactly one Start event and at least one reachable End event (business loops are permitted as long as a valid exit path reaches an End event).
* Every diverging `XOR` gateway defines a default branch; every `AND Parallel Fork` has a matching `Join`.
* Zero remaining unqualified **Draft Tasks**.
* Every linked Skill and Agent has an active published version (not draft-only and not archived).
* **EU AI Act compliance gate:** Publishing or promoting a Process to **Team** or **Entire Organisation** checks compliance in **Operations > Governance > EU AI Act Registry** (prohibited or high-risk processes with status **Action Required** are blocked until remediated).

### Dynamic `Latest Published` Resolution
There is no version-locking toggle on Skill Tasks or Agent Tasks inside the studio: every published Process always runs the **latest published version** of its bound Skills and Agents. When a run pauses for a Human Task, the exact asset version IDs already executed are preserved in the Execution Ledger for audit accuracy.

---

## 5. Running a Published Process (`Process Runner`)

Click **Run (`▶`)** on any published process in **Assets > Processes** to open the two-column **Process Runner**:

1. **Left column (Launch & Timeline):**
   * Fill in the typed inputs declared on the Start event.
   * Optionally attach a supporting document (extracted strictly in memory for downstream steps).
   * Click **Start Process** and monitor the live step-by-step timeline (`Running`, `Waiting for approval`, `Completed`, `Failed`, `Cancelled`).
2. **Right column (Outputs, Approvals & Deliverables):**
   * Inspect each completed step's structured output and trace.
   * When a **Human Task** pauses for your decision, complete the decision form inline in the Runner (or from **Operations > Executions > Approval Inbox**).
   * Download generated deliverables (`.md`, `.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`) directly from the deliverables area.
   * Use **Report an AI Issue** if an output requires governance review.

> **Note:** If a step in a manual run calls a personal OAuth connector that you have not linked yet or whose token has expired, connect or refresh it in [Personal Integrations](/user-guide/personal-integrations/) and relaunch. Autonomous scheduled runs cannot invoke personal OAuth connectors and require organisation-managed credentials.
