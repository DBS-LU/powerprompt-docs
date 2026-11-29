---
title: "RBAC Roles and Permissions Matrix"
description: "Complete reference matrix of operational, governance, execution, and platform administration permissions across all four Power Prompt roles."
---

Power Prompt enforces Role-Based Access Control (**RBAC**) across **four fixed roles** applying least-privilege isolation per organisation, team, and workspace. Permissions are enforced server-side on every API route and reflected across the interface.

---

## 1. Complete Role Permissions Matrix

| Section / Module | Action or Capability | Platform Administrator (`Super Admin`) | Organisation Manager (`Org Manager`) | Team Manager (`Team Manager`) | Standard User (`User`) |
|---|---|:---:|:---:|:---:|:---:|
| **Tools** | Use **Power Chat** (`/Prompts`, `@Agents`, `#Knowledge`, RAM attachments), **Builder**, and **Converter** | Yes | Yes | Yes | Yes |
| **Personal Space** | Manage own Profile, Security (MFA, sessions), Preferences (Personal Agent Memory), Extensions, and **Integrations (OAuth)** | Yes | Yes | Yes | Yes |
| **Assets: Prompts** | Create, edit, publish, move, and delete **own** Prompts in an authorised workspace category | Yes | Yes | Yes | Yes |
| | View teammates' published Prompts in assigned workspaces | Yes | Yes | Yes | Yes |
| | Edit, move, or delete teammates' published Prompts | Yes | Yes | Yes (managed teams) | No |
| | Inspect private (`Only Me`) drafts of teammates in read-only audit mode | Yes | Yes (own org) | Yes (managed teams) | No |
| **Assets: Skills, Agents, Knowledge & Processes** | Create, edit, test, and publish private (`Only Me`) assets | Yes | Yes | Yes | Yes |
| | Promote or edit shared assets at **Team** visibility | Yes | Yes (own org) | Yes (managed teams) | No |
| | Promote or edit shared assets at **Entire Organisation** visibility | Yes | Yes (own org) | No | No |
| | Inspect private (`Only Me`) assets of members in read-only audit mode | Yes | Yes (own org) | Yes (managed teams) | No |
| **Operations: Executions** | Run published Processes and process own assigned HITL approvals | Yes | Yes | Yes | Yes |
| | Supervise team/org Processes, **Approval Inbox**, **Execution Ledger**, and download Audit Certificates | Yes (multi-tenant) | Yes (own org) | Yes (managed teams) | Own runs only |
| | Inspect another user's private **Power Chat** runs or private chat artefacts | No | No | No | No |
| | Configure scheduled triggers (`Cron`) and headless execution API keys | Yes | Yes (own org) | Yes (managed teams) | No |
| **Operations: Usage & Costs** | View **AI Usage**, **FinOps (`€ EUR`)**, **Quotas & Budgets**, **API Keys** telemetry, and **Activity Logs** | Yes (multi-tenant) | Yes (own org) | Yes (managed teams) | No |
| | Set monthly team or user budget quotas (`Alert Only` / `Hard Block`) | Yes | Yes (own org) | Yes (managed teams) | No |
| **Operations: AI Strategy** | View **Adoption & ROI** and **Governance & Risk** | Yes (multi-tenant) | Yes (own org) | Yes (managed teams) | No |
| | Edit **Value Model** hourly rates and time-saving benchmarks | Yes | Yes (own org) | No | No |
| **Operations: Governance** | Manage organisation **Enterprise Policies**, optional **Four-Eyes**, **Tools & Connectors governance**, custom **DLP & PII Rules**, **EU AI Act Registry**, **Security Audit Log**, and **GDPR & Retention** | Yes (multi-tenant) | Yes (own org, locked) | No (`403`) | No (`403`) |
| | Edit platform global baseline policies or built-in PII detectors | Yes | No (read-only) | No | No |
| | Trigger emergency **Disable Enforce SSO** circuit breaker (only during active Break-Glass session) | Yes | Break-Glass only | No | No |
| **Operations: Organisation** | Manage **Organisations** tab (multi-tenant directory & subscription provisioning) | Yes | No (`403`) | No (`403`) | No (`403`) |
| | Manage **Teams**, **Users**, **Workspaces**, and **API Keys (BYOK)** | Yes (multi-tenant) | Yes (own org) | Yes (managed teams) | No (`403`) |
| | Register and configure **Connectors** (M365, Google Drive, MCP, Webhooks) | Yes (multi-tenant) | Yes (own org) | No (`403`) | No (`403`) |
| **Administration** | Access **Administration**, **AI Models**, **Prompt Management**, **Builder Setup**, **Theme Studio**, **Translation Centre**, and **System Setup** (including **Identity & SSO**) | Yes | No (`403`) | No (`403`) | No (`403`) |

---

## 2. Key Security Invariants Behind the Matrix

* **Directory-managed locks:** When an organisation uses **SCIM v2.0** or **Directory Group Mapping**, externally managed user fields and directory-assigned roles/teams are locked against local edits across all manager tiers.
* **Zero Platform Administrator escalation:** The **Platform Administrator** role can never be assigned through SSO claims, SCIM groups, Group Mapping rules, or bulk organisation user actions.
* **Private chat confidentiality:** Private **Power Chat** threads, personal Agent memories, and private chat artefacts remain accessible exclusively to their owner.
* **Non-bypassable governance:** Every role, including managers and Platform Administrators, is subject to effective security policies, DLP/PII screening, and tamper-evident audit logging during native AI executions.
