---
title: "Team and Enterprise Onboarding"
description: "Step-by-step setup procedure to configure a new Team or Enterprise organisation in Power Prompt."
---

Setting up a **Team** or **Enterprise** organisation establishes the operational structure, AI provider credentials, governance baselines, and access rights required before opening the platform to users.

---

## Default Initial Provisioning

When a new organisation is provisioned, Power Prompt automatically creates:
* Three baseline security policies in **Operations > Governance > Enterprise Policies** (*Corporate Standard*, *Strict GDPR*, and *Critical Zero-Trust*), with a default policy assigned to the organisation.
* Seven built-in governed capabilities in **Operations > Governance > Tools** (web search, document reader, Word/Excel/PowerPoint generation, chart rendering, and isolated calculation sandbox).
* An initial workspace structure ready to receive your teams and categories.

> [!NOTE]
> Power Prompt operates strictly on a **Bring Your Own Key (BYOK)** basis. No third-party AI provider key is pre-configured for customer executions. Adding at least one provider API key in Step 3 is mandatory before running prompts, skills, agents, or chat sessions.

---

## 7-Step Setup Checklist

### Step 1: Structure Teams and Workspaces

1. Open **Operations > Organisation > Teams** and create functional teams aligned with your departments or cost centres (for example: *Legal*, *Finance*, *Sales*, *IT*).
2. Open **Operations > Organisation > Workspaces** and create one or more collaborative workspaces under each team.
3. Define workspace categories for organising Prompts cleanly from day one.

### Step 2: Configure Identity and Invite Users

Choose the onboarding method that matches your IT policy:
* **Direct invitations (standard):** In **Operations > Organisation > Users**, click **Create** (or import users via CSV) to send activation invitations and assign each user's role (**Standard User**, **Team Manager**, or **Organisation Manager**).
* **Enterprise SSO and directory provisioning (Enterprise plan):** Coordinate with your Platform Administrator to configure **OIDC** or **SAML 2.0**, **Just-In-Time (JIT)** or **SCIM v2.0** provisioning, and **Group Mapping** in **Administration > System Setup > Identity & SSO**. Verify a test sign-in and designate a recovery administrator (*Break-Glass*) with MFA before enabling mandatory SSO enforcement.

### Step 3: Connect AI Model Providers (BYOK)

1. Open **Operations > Organisation > API Keys**.
2. Add your API key for one or more authorised providers (**OpenRouter**, **OpenAI**, **Anthropic**, **Google Gemini**, **Mistral**, or a private gateway such as **Azure OpenAI**, **Ollama**, or **vLLM** in On-Premise deployments).
3. Choose whether the key applies to the entire organisation or to a specific team (team keys override organisation keys for that team's executions).
4. Validate connectivity and confirm that your users see the expected models in **Tools > Power Chat**.

### Step 4: Review Security Policies, DLP & PII, and Tools Governance

1. Open **Operations > Governance > Enterprise Policies**, review the default organisation policy, and assign stricter policies to sensitive teams if needed. When multiple policies apply, Power Prompt automatically enforces the most restrictive rule per criterion.
2. Open **Operations > Governance > DLP & PII Rules** to review the five built-in PII detectors (*Email*, *Phone*, *IBAN*, *Credit Card*, *SSN*) and add any organisation-specific keyword lists or regular expressions.
3. Open **Operations > Governance > Tools** to review which native capabilities are active and which actions require Human-in-the-Loop (HITL) approval.

### Step 5: Configure Optional External Connectors

If your teams connect external data sources or automation tools:
1. Register the connector in **Operations > Organisation > Connectors** (for example: **Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendar**, **Google Drive**, **Notion**, **Atlassian**, **Miro**, **n8n**, or **Power Automate**).
2. Review operation-level permissions and HITL requirements in **Operations > Governance > Tools**.
3. Inform end users that they can link their individual OAuth accounts from **Personal Space > Integrations**.

### Step 6: Set FinOps Budgets and Value Benchmarks

1. Open **Operations > Usage & Costs > Quotas & Budgets** to define monthly EUR budgets, token ceilings, or execution caps per team or user, selecting either **Alert Only** or **Hard Block** enforcement.
2. Open **Operations > AI Strategy > Value Model** to align the hourly rate and time-saving assumptions with your organisation's internal benchmarks.

### Step 7: Populate Initial Assets and Open Access

1. Import existing prompt collections via CSV or instantiate ready-to-use structures from **Assets > Prompts > Templates**.
2. Upload key internal reference documents into **Assets > Knowledge** and verify retrieval quality in **Assets > Knowledge > Test & Query Lab**.
3. Use **Tools > Builder** to convert internal procedures into governed **Skills**, assemble domain **Agents**, or generate initial **Processes** before onboarding all collaborators.
