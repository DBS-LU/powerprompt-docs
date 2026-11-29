---
title: "Execution Center and HITL Approvals"
description: "Supervising live BPMN processes, processing Human-in-the-Loop approvals in Approval Inbox, inspecting waterfall execution traces, and exporting audit certificates in Operations > Executions."
---

**Operations > Executions** is the real-time operational cockpit for supervising running BPMN 2.0 processes, processing Human-in-the-Loop (**HITL**) approval requests, and auditing every governed execution recorded across native Power Prompt tools and external orchestrators.

---

## 1. Access Scope and Privacy Boundaries

**Operations > Executions** provides **three tabs**: **Processes**, **Approval Inbox**, and **Execution Ledger**. Visibility follows your role:
* **Standard User:** Sees their own runs and HITL approval requests assigned to them.
* **Team Manager:** Supervises runs, processes, and HITL approvals across their managed teams, and manages scheduled triggers and headless API keys for those teams.
* **Organisation Manager:** Supervises all teams and workspaces in the organisation and accesses run audit certificates.
* **Platform Administrator:** Multi-tenant audit view across organisations.

> **Important:** **Private chat confidentiality:** Executions and generated artefacts originating from another user's private **Power Chat** conversation remain strictly confidential to their creator and are never exposed to Team Managers or Organisation Managers.

---

## 2. Tab 1: `Processes` (Live Master-Detail Cockpit)

![Execution Center featuring Processes, Approval Inbox, and Execution Ledger tabs with EUR cost columns](/images/v2/en/executions-center.png)

The **Processes** tab provides a two-column live supervisory view (`35%` left / `65%` right) for published BPMN 2.0 workflows:
* **Left column:** Filterable list of published processes and active or recent runs (`Running`, `Waiting for approval`, `Completed`, `Failed`, `Cancelled`), with direct process launch or navigation to the dedicated [Process Runner](/user-guide/processes/).
* **Right column:** Live step-by-step progress timeline, collapsible intermediate node outputs, inline **Human Task** approval forms, final formatted Markdown deliverable, and downloadable encrypted artefacts (`.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`, up to `25 MB`).

### Scheduled Triggers (Cron)
Team Managers (on managed teams), Organisation Managers, and Platform Administrators can configure recurring scheduled triggers on published shared processes:
* Scheduled executions run under an **autonomous principal** paired with a named accountable user and owning team for FinOps attribution and EU AI Act Art. 14 oversight.
* If the accountable user is suspended or deactivated, their scheduled triggers are paused automatically.
* Autonomous scheduled runs cannot call personal OAuth 2.1 connectors (see [Connectors: M365, Google Drive & MCP](/manager-guide/connectors/)).

---

## 3. Tab 2: `Approval Inbox` (Human-in-the-Loop Supervision)

**Approval Inbox** centralises every paused run (`Waiting for approval`) requiring human review before continuing.

### Two Sources of HITL Requests
1. **Enterprise Policy HITL Gate:** Triggered automatically when the effective security policy requires approval before executing a write/external tool or releasing a final output. The review card displays the requested tool or output, structured arguments, and the governing policy fingerprint.
2. **Process Human Task:** Triggered by a **Human Task** node inside a BPMN 2.0 Process. The review drawer displays read-only **Reviewer Context** variables alongside the dynamic **Human Decision Form** (and optional SLA target).

### Reviewing and Resuming Safely
1. Click **Review & Decide** on a pending row (or switch to the **Resolved** filter to inspect past decisions).
2. Inspect the read-only context and complete the decision form (or choose **Approve and allow execution** / **Reject and block execution** with a mandatory rejection reason).
3. Optionally enter an **Audit Comment / Justification** (screened by active DLP rules and stored in an erasable comment store so GDPR erasure never breaks the immutable decision ledger).
4. Submit your decision:
   * **Atomic single-execution lock:** Prevents race conditions if two reviewers open the same item simultaneously.
   * **Idempotent tool resume:** When approving a paused external write tool, Power Prompt executes the approved tool call once and resumes directly into final completion without ever triggering a duplicate external write.
   * **Monotonic policy recheck:** If your organisation tightened its security policy while the run was waiting, the stricter policy applies immediately on resume.

---

## 4. Tab 3: `Execution Ledger` (Unified Audit Trail)

**Execution Ledger** logs every governed execution across both native Power Prompt workflows and external third-party orchestrators connected through the [Platform Integration API](/api/platform-core-api/).

### Top Layer: Five Operational & FinOps KPI Cards (`€ EUR`)
1. **Total Cost (Period):** Reconciled 1:1 with **Operations > Usage & Costs > FinOps** (`€ EUR`).
2. **Token Volume:** Input, output, and cached tokens across providers.
3. **Executions & Reliability:** Total runs, failed runs, and success rate.
4. **Waiting for Approval:** Pending HITL count and median review latency.
5. **Team Budget:** Live monthly spend gauge against team limits set in **Operations > Usage & Costs > Quotas & Budgets**.

### Filter Bar and Inference Origin Badges
Filter the ledger by free text (`Run ID`, correlation ID, asset name, model, error code), **Team**, **Workspace**, **User**, **Asset Type** (`Prompt`, `Skill`, `Agent`, `Process`, `Knowledge`), **Inference Origin**, **Status**, and date range, or click **Export CSV**:

| Inference Origin Badge | Meaning |
|---|---|
| **Power Prompt Native** | Executed directly inside Power Prompt's runtime with full server-side security policy and DLP enforcement. |
| **External (Third-party)** | Orchestrated externally (for example `n8n`, `Power Automate`, or custom scripts) after resolving an asset and sending telemetry to Power Prompt. |
| **Power Prompt Proxy** | Third-party call routed through the Power Prompt inference proxy. |

---

## 5. Waterfall Execution Trace and Audit Certificates

### Detailed Execution Trace Drawer (`Trace`)
Clicking **Trace** on any ledger row opens a non-destructive right-hand side drawer without hiding the navigation sidebar:
* **Governed provenance header:** Executed asset name and version, verified `SHA-256` content hash, resolved effective policy hash, model used, key scope, token counts, and `€ EUR` cost.
* **Chronological step timeline:** Displays every append-only milestone (`Policy resolved`, `Run started`, `Asset resolved`, `RAG knowledge injection` with cited base/document/chunk/score, `Tool invoked`, `Skill executed`, `HITL pause`, `Resumed`, `Run completed`).
* **Parent-child drill-down:** Click any spawned child execution (`Skill Task`, `Agent Task`, `SubProcess`) to inspect its own timeline while keeping a breadcrumb back to the parent run.
* **Zero-text & guardrail privacy:** Traces contain zero raw secrets or unredacted PII. Non-Platform-Administrator roles see a clean *Blocked by security policy* label on triggered guardrails.

### Audit Certificate (EU AI Act Article 12 Aligned)
Click **Audit Certificate** on any ledger row (or in the Trace drawer footer) to download a structured JSON certificate consolidating:
1. Execution identifiers (`Run ID`, parent run, correlation ID, timestamps, runtime source, inference origin).
2. Governed asset version, verified `SHA-256` hash, and effective policy snapshot hash.
3. Exact list of cited RAG Knowledge Bases, versions, documents, and chunk indices.
4. Resolved AI model, provider, key scope, token breakdown, and certified `€ EUR` cost.
5. Complete HITL decision trail (decision type, trigger policy hash, pseudonymised reviewer ID, outcome, timestamp, and comment hash).
