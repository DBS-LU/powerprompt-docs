---
title: "Usage, FinOps, Quotas and Activity Logs"
description: "Monitoring AI usage, EUR FinOps cost attribution by team, model, asset type, and user, enforcing monthly quotas and budgets, and auditing activity logs in Operations > Usage & Costs."
---

**Operations > Usage & Costs** consolidates AI consumption tracking, financial attribution (FinOps), monthly budget enforcement, API key telemetry, and operational activity logs in a single five-tab workspace for managers.

All financial figures across Power Prompt are unified in **`€ EUR`** and reconciled 1:1 with **Operations > Executions > Execution Ledger** and the authorised model pricing catalogue. Historical FinOps totals are preserved in anonymised daily rollups even after operational log retention purges.

---

## 1. The Five Tabs of `Operations > Usage & Costs`

![Usage & Costs FinOps dashboard tracking AI spend in EUR, runs, tokens, and model distribution](/images/v2/en/finops-usage.png)

### 1.1 `AI Usage` (Default)
Tracks consumption trends over the selected timeframe and scope:
* **5 summary KPI cards:** Total requests, token volume, cumulative spend (`€ EUR`), active AI models, and active contributors.
* **Longitudinal charts:** **Daily token usage** and **Cost over time** across connected models and teams.
* **Filters:** Time period, organisation (Platform Administrator), team, and workspace.

### 1.2 `FinOps`
Delivers financial breakdown and inter-departmental chargeback reporting:
* **4 summary KPI cards:** Total Cost (`€ EUR`), Total Executions, Tokens In, and Tokens Out.
* **Export CSV:** Downloads a structured FinOps CSV report containing the global summary and per-team financial breakdown (`Team`, `Executions`, `Tokens In`, `Tokens Out`, `Cost (€ EUR)`, `% Total Spend`, `Budget Status`).
* **Four paginated attribution tables:**
  1. **By Team:** Executions, input/output tokens, cost (`€ EUR`), share of total spend (`%`), and budget compliance status.
  2. **By Resolved Model:** Calls, token volume, cumulative cost, and average cost per run for each AI model actually invoked at runtime.
  3. **By Governed Asset Type:** Expenditure split across **Power Chat (Direct)**, **Prompts (Library)**, **Skills**, **AI Agents**, **BPMN Processes**, and **Knowledge Base**.
  4. **By User:** Individual consumption within your authorised management scope.

### 1.3 `Quotas & Budgets`
Enables proactive monthly cost and token governance at both team and individual user levels:
* **4 summary KPI cards:** **Total Monthly Spend**, **Monitored Teams**, **Monitored Users**, and compliance overview.
* **Two paginated governance tables:**
  1. **Team Budgets & Quotas:** Displays each team's monthly spend (`€ EUR`), monthly tokens, execution volume, utilisation bar, status badge (`Quota compliant`, `Near limit`, `Exceeded`, or `No cap` / `Unlimited`), and **Set Quota** action.
  2. **User Quotas & Consumption:** Configures and monitors per-user monthly spend or token caps.

#### Enforcement Modes
When clicking **Set Quota** on a team or user, choose the enforcement behaviour once a threshold is crossed:

| Mode | Runtime Behaviour |
|---|---|
| **Alert Only** | Flags the team or user as **Near limit** / **Exceeded** and notifies managers without interrupting active workflows. |
| **Hard Block** | Transactionally blocks new AI executions once the monthly cap is reached. Multi-turn Agent runs also recheck quotas periodically (every 3 turns) to prevent runaway spend. |

### 1.4 `API Keys`
Breaks down expenditure and operational reliability per configured BYOK API credential:
* **4 summary KPI cards:** **Total API Keys**, **Active Keys**, execution volume, and cumulative cost.
* **Paginated credentials table:** Lists each organisation or team API key with status (`Active` / `Revoked`), invocations, cost (`€ EUR`), and performance metrics.

### 1.5 `Activity Logs`
Provides a chronological operational audit stream for workspace and user actions (logins, asset edits, workspace changes, invitations, administrative updates):
* **4 summary KPI cards:** **Total Activity Events**, **Active Contributors**, **Security & Governance** events, and period activity summary.
* **Paginated log table (10 rows per page):** Filterable by search text, scope, and timeframe.
* **Activity Log Detail Drawer:** Clicking any row opens a clean right-hand side drawer displaying **Event ID**, **Actor / User**, **Network & Security** details, and structured **Event Metadata**.

> **Note:** **Activity Logs** covers everyday operational telemetry. The tamper-evident, cryptographically chained security log (`SHA-256` and `Ed25519` anchors) used for regulatory audits resides in **Operations > Governance > Security Audit Log** (see [AI Governance, Policies & DLP](/manager-guide/governance-and-policies/)).

---

## 2. Recommended FinOps Practices

1. **Monitor average cost per run by model and asset type:** In the **FinOps** tab, check whether high-volume extraction or classification Skills are running on expensive reasoning models when lighter authorised models achieve equivalent precision.
2. **Combine monthly team budgets with warning thresholds:** Set **Alert Only** caps during initial team onboarding to establish a real consumption baseline, then switch critical cost centres to **Hard Block** once normal usage ranges are known.
3. **Cross-check FinOps with business impact:** Pair expenditure from **Operations > Usage & Costs > FinOps** with estimated time savings and net financial impact in [AI Strategy, ROI & Value Model](/manager-guide/ai-strategy/).
