---
title: "Roles and Access Rights"
description: "Operational scopes, responsibilities, and access boundaries of the four roles in Power Prompt."
---

Power Prompt enforces Role-Based Access Control (RBAC) across all workspaces, assets, executions, and administrative consoles. Every user account is assigned a role within its organisation, complemented by team and workspace memberships.

---

## 1. Roles Summary

| Role | Operational Scope | Access to **Operations** | Access to **Administration** |
|---|---|---|---|
| **Standard User** (`User`) | Assigned teams and workspaces | Own approvals in **Executions** only | Hidden |
| **Team Manager** (`Team Manager`) | Managed teams and their workspaces | **Executions**, **Usage & Costs**, **AI Strategy**, **Organisation** (scoped to managed teams) | Hidden |
| **Organisation Manager** (`Org Manager`) | Entire organisation (single tenant) | Full **Operations** section including **Governance** and **Organisation** (all teams) | Hidden |
| **Platform Administrator** (`Platform Admin`) | Global platform (all organisations) | Full **Operations** across organisations | Full **Administration** section |

---

## 2. Standard User (`User`)

The Standard User creates, organises, and executes governed AI assets within their assigned workspaces.

Key capabilities:
* Use **Tools > Power Chat**, **Tools > Builder**, and **Tools > Converter**.
* Create, edit, test, and publish their own **Prompts**, **Skills**, **Agents**, **Knowledge** bases, and **Processes** within their workspace boundaries.
* Use published assets shared with their **Team** or **Entire Organisation**.
* Modify or delete their own published Prompts; published Prompts created by other members are read-only for Standard Users.
* Configure personal OAuth 2.0/2.1 connections in **Personal Space > Integrations** and manage MFA and active sessions in **Personal Space > Security**.
* Submit reviews assigned to them in **Operations > Executions > Approval Inbox**.

Restrictions:
* Cannot invite users, manage teams, configure organisation API keys or connectors, edit governance policies, view organisation-wide FinOps budgets, or access **Administration**.

---

## 3. Team Manager (`Team Manager`)

The Team Manager supervises one or more functional teams, their workspaces, their operational budgets, and the quality of published assets.

Additional capabilities over Standard User:
* Manage members, workspaces, and categories within their assigned teams in **Operations > Organisation**.
* Register and rotate team-scoped AI provider API keys in **Operations > Organisation > API Keys**.
* Create runtime API keys and scheduled triggers for their managed teams.
* Publish assets with **Entire Organisation** visibility where authorised, and edit, move, or archive published assets belonging to their team.
* Inspect private (**Only Me**) assets belonging to their team members in **read-only audit mode** (indicated by an audit icon; managers cannot silently alter a private draft).
* Monitor team executions, approve Human-in-the-Loop (HITL) tasks, review team consumption and quotas in **Operations > Usage & Costs**, and track adoption in **Operations > AI Strategy**.

---

## 4. Organisation Manager (`Org Manager`)

The Organisation Manager is the functional and governance administrator of the organisation.

Additional capabilities over Team Manager:
* Structure all teams, workspaces, and users in **Operations > Organisation** (when directory provisioning via SCIM is enabled, directory-managed user attributes and group assignments are displayed in read-only mode).
* Configure organisation-level AI provider API keys and register external connectors (**Microsoft 365**, **Google Drive**, **MCP**, **Webhooks**) in **Operations > Organisation > Connectors**.
* Administer all six tabs of **Operations > Governance** for the organisation:
  * **Enterprise Policies** (organisation default policy and team-specific policies).
  * **Tools** (activation and HITL approval rules for native capabilities and external connectors).
  * **DLP & PII Rules** (built-in detectors and custom rules).
  * **EU AI Act Registry** (risk assessment and compliance documentation export).
  * **Security Audit Log** (read-only verification of organisation security events).
  * **GDPR & Retention** (retention durations, subject access exports, and Article 17 erasure certificates).
* Configure budgets, quotas, and alerts across the entire organisation in **Operations > Usage & Costs** and customise ROI benchmarks in **Operations > AI Strategy > Value Model**.
* If designated as an emergency recovery administrator (*Break-Glass*), temporarily disable mandatory SSO enforcement during an identity provider outage.

---

## 5. Platform Administrator (`Platform Admin`)

The Platform Administrator operates the underlying Power Prompt platform. In European SaaS mode, this role is restricted to platform operations; in On-Premise deployments, it is assigned to the customer's IT administration team.

Key responsibilities:
* Provision and manage organisations and global user directories in **Administration > Administration**.
* Configure provider gateways, system API keys, system models, email transport, prompt tags, and **Identity & SSO** (**OIDC**, **SAML 2.0**, **SCIM v2.0**, **Group Mapping**) in **Administration > System Setup**.
* Govern the central list of authorised cloud and local AI models and monitor availability in **Administration > AI Models**.
* Manage system instructions and assistance parameters in **Administration > Builder Setup**, interface themes in **Administration > Theme Studio**, and multilingual labels in **Administration > Translation Centre**.

For a detailed action-by-action breakdown, see the [RBAC Roles & Permissions Matrix](/admin-guide/rbac-matrix/).
