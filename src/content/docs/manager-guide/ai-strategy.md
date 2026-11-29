---
title: "AI Strategy, ROI and Value Model"
description: "Tracking enterprise AI adoption, net financial impact, EU AI Act risk distribution, DLP effectiveness, and configuring workspace time-saving benchmarks in Operations > AI Strategy."
---

**Operations > AI Strategy** gives Organisation Managers, Team Managers (scoped to their teams), and executive stakeholders a unified view of operational AI adoption, financial return on investment (**ROI**), and risk coverage.

All financial figures reconcile directly with **Operations > Usage & Costs > FinOps** (`€ EUR`), and compliance indicators align directly with **Operations > Governance > EU AI Act Registry**.

---

## 1. Tab 1: `Adoption & ROI`

![AI Strategy dashboard showing Adoption Rate, Net Financial Impact, Published Assets, and Workspace Value metrics](/images/v2/en/ai-strategy.png)

Track real platform usage across teams, workspaces, channels, and business assets over any selected reporting period.

### Five Executive KPI Cards
1. **Adoption Rate:** Percentage of active members versus total members in the selected scope.
2. **Total Interactions:** Combined count of governed runs and interactions across active workflows and chat.
3. **Net Financial Impact:** Estimated realised financial value minus FinOps AI spend (`€ EUR`), paired with equivalent **FTE saved** and **hours saved**.
4. **Total AI Spend:** Reconciled expenditure in `€ EUR`.
5. **Published Assets & Runtime Reliability:** Active published asset count and execution success rate.

### Six Analytical Widgets
* **Team & Workspace Adoption Velocity:** Tracks interaction trends over time, switchable between **By Team** and **By Workspace**.
* **Multi-Channel & Maturity Distribution:** Breaks down activity across **Power Chat**, **Builder & Prompts**, **Processes (BPMN)**, and **Browser Extension, M365 & API**.
* **Workspace Value & Adoption:** Compares headcount, adoption percentage, runs, spend (`€ EUR`), and estimated value per workspace.
* **User Engagement Spectrum & Internal Champions:** Categorises users into four activity tiers (**Daily Power**, **Weekly Regulars**, **Occasional**, **Dormant / Onboarding**) and highlights **Top AI Champions**.
* **Top 10 High-Impact AI Assets:** Ranks the highest-impact published Prompts, Skills, Agents, and Processes.
* **Top AI Builders & Architects:** Identifies internal contributors authoring and publishing governed assets.

---

## 2. Tab 2: `Governance & Risk`

Monitor compliance posture, automated data protection, and human oversight assurance in one view.

### Five Governance KPI Cards
1. **Coverage Score:** Proportion of published assets assessed versus total published assets.
2. **High & Limited Risk:** Count of systems classified under EU AI Act Annex III (High Risk) and Article 50 (Limited Risk).
3. **Pending Validation:** Number of published assets still awaiting compliance assessment.
4. **DLP / PII Redactions:** Split between **Pre-LLM** interceptions (prompts masked or blocked before reaching a model) and **Ledger** anonymised fields.
5. **SLA & HITL Compliance:** Percentage of Human-in-the-Loop reviews resolved within the target SLA (`24h` assurance target) and overall approval rate.

### Four Risk Widgets (2 × 2 Grid)
* **EU AI Act & Internal Risk Distribution:** Distribution across **High Risk Annex III**, **Limited Risk Art. 50**, **Minimal Risk**, and **Unassessed / Pending**.
* **Active DLP, PII & Security Policy Enforcement:** Team distribution across security tiers (**Standard**, **Strict**, **Critical**), masked vs blocked totals, custom corporate DLP rule hits, and live **`SHA-256 Verified Intact`** audit chain status.
* **Human Oversight (HITL) & Operational SLA Assurance:** Total HITL reviews, approval rate, average resolution time versus the `24h` SLA target, and runtime reliability.
* **Asset Governance & Validation Matrix:** Filterable inventory of published Prompts, Skills, Agents, and Processes indicating **Valid** versus **Pending** governance status.

---

## 3. Tab 3: `Value Model`

The **Value Model** tab makes ROI calculations fully transparent and adjustable to your organisation's real internal cost structure rather than relying on fixed generic assumptions.

### Section 1: Organisation Economic & Workforce Baseline
Configure three baseline parameters:
* **Average Fully Loaded Hourly Cost (`€/h`):** Average employer cost per hour across the organisation.
* **Monthly Standard Working Hours per FTE (`h/mo`):** Standard monthly working hours used to convert hours saved into FTE equivalents.
* **Time-to-Value Realization Factor (`%`):** Conservative realisation percentage reflecting the portion of raw minutes saved that converts into actual productive capacity.

### Section 2: Default Time Savings per AI Interaction Mode
Define default time savings (in minutes per interaction) for each interaction mode:
* **Chat Turn**
* **Prompt Copy**
* **Builder Run**
* **Skill Run**
* **Agent Run**
* **Process Run**

### Section 3: Granular Time-Saving Matrix by Workspace
Because a minute saved in a Legal or Engineering workspace carries a different economic weight than in general administration, you can override defaults per workspace:
* Set a custom **Workspace Rate (`€/h`)** and custom per-mode time savings (**Prompt**, **Skill**, **Agent**, **Process** in minutes) for any workspace.
* Review the computed **Monthly Real Impact (`€`)** based on actual runs recorded over the last 30 days.

Click **Save Value Model** to persist your parameters across **Adoption & ROI**, or click **Reset to Benchmarks** at any time to restore recommended enterprise reference values.
