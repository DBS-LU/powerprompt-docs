---
title: Power Prompt Documentation
description: Official user, manager, administrator, and IT documentation for the Power Prompt enterprise AI governance and orchestration platform.
template: splash
hero:
  tagline: User, operations, administration, and deployment manual for managing prompts, skills, agents, knowledge bases, BPMN processes, and AI governance.
  actions:
    - text: Getting Started
      link: /getting-started/overview/
      icon: right-arrow
      variant: primary
    - text: On-Premise Deployment Guide
      link: /installation/on-premise/
      icon: external
      variant: secondary
    - text: Open Application
      link: https://app.powerprompt.eu
      icon: external
      variant: minimal
    - text: Official Website
      link: https://powerprompt.eu/
      icon: external
      variant: minimal
---

## Where to start by goal

| Goal | Starting Point |
|---|---|
| Choose between a Prompt, Skill, Agent, Process, or Knowledge Base | [Which Component to Use?](/getting-started/choosing-the-right-component/) |
| Run a governed multi-model chat or analyse an office document | [Power Chat & Converter](/user-guide/power-chat/) |
| Set up a new organisation, teams, workspaces, and BYOK API keys | [Team & Enterprise Onboarding](/getting-started/onboarding-team/) |
| Connect Microsoft 365 (SharePoint, Outlook), Google Drive, or MCP | [Connectors: M365, Google Drive & MCP](/manager-guide/connectors/) |
| Configure security policies, DLP rules, and EU AI Act governance | [AI Governance, Policies & DLP](/manager-guide/governance-and-policies/) |
| Resolve a block, missing connector, quota limit, or error message | [Troubleshooting & Common Messages](/references/troubleshooting/) |

## Documentation by profile

Select the section that corresponds to your role in Power Prompt:

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">

:::note[1. User Guide]
For collaborators creating and running governed AI assets in daily operations (**Tools**, **Assets**, and **Personal Space**).
* **[Power Chat & Converter](/user-guide/power-chat/)**: Governed multi-model chat (`/Prompts`, `@Agents`, `#Knowledge`, RAM-only attachments) and document-to-Markdown conversion.
* **[Builder: Prompt & Skill Architect](/user-guide/prompt-lab/)**: Prompt Architect, Prompt Improver, and Skill Architect (SOP & `SKILL.md` conversion).
* **[Prompts](/user-guide/creating-prompts/)**, **[Library & Tags](/user-guide/categories-and-library/)**, **[Variables](/user-guide/templates-and-variables/)** & **[Templates](/user-guide/template-catalog/)**: Full prompt authoring, categories, dynamic `{{variables}}`, templates tab, and CSV import.
* **[Skills & Portable Packages](/user-guide/skills/)**: Stateless SOP procedures, governed tools, structured deliverables, `.zip` import, and test drawer.
* **[AI Agents & Personal Memory](/user-guide/agents/)**: Inline system instructions, bound Skills, inherited Knowledge and tools, model routing, and per-user memory.
* **[Knowledge Bases & RAG Lab](/user-guide/knowledge/)**: RAM-only document ingestion, snippets, federated connectors, hybrid search, and Test & Query Lab.
* **[BPMN 2.0 Processes & Runs](/user-guide/processes/)**: Visual BPMN studio, AI SOP import, human approval forms, parallel branches, and Process Runner.
* **[Versioning](/user-guide/versioning-and-history/)**, **[Testing](/user-guide/testing-and-evaluation/)**, **[Collaboration](/user-guide/collaboration-and-comments/)**, **[Personal Integrations](/user-guide/personal-integrations/)** & **[Extensions](/user-guide/browser-extension/)**: Auto-draft lifecycle, OAuth 2.1 links, browser extension, and Microsoft 365 Add-in.
:::

:::note[2. Manager Guide]
For Organisation Managers and Team Managers overseeing **Operations** (organisation, connectors, governance, executions, FinOps, and AI strategy).
* **[Organisation & Teams](/manager-guide/organization-and-teams/)**, **[Users](/manager-guide/users-management/)** & **[Workspaces](/manager-guide/workspaces-management/)**: Team structures, directory locks, seat quotas, and collaborative workspace boundaries.
* **[AI Keys & Providers (BYOK)](/manager-guide/team-api-keys/)**: Encrypted organisation and team API keys, inheritance, and sovereign AI gateways.
* **[Connectors: M365, Google Drive & MCP](/manager-guide/connectors/)**: Step-by-step Entra ID and Google Workspace BYOA setup, remote MCP servers, and Action Webhooks.
* **[AI Governance, Policies & DLP](/manager-guide/governance-and-policies/)**: Most Restrictive Wins policies, tools governance, DLP/PII rules, EU AI Act Registry, Security Audit Log, and GDPR.
* **[Execution Center & HITL](/manager-guide/executions-and-approvals/)**: Live BPMN supervision, Approval Inbox, waterfall traces, and EU AI Act audit certificates.
* **[Usage, FinOps & Quotas](/manager-guide/cost-tracking/)** & **[AI Strategy & ROI](/manager-guide/ai-strategy/)**: EUR FinOps attribution, monthly budgets, API key telemetry, adoption KPIs, and Value Model.
:::

:::note[3. Administrator Guide]
For Platform Administrators operating **Administration** on On-Premise or dedicated deployments.
* **[Platform Administration](/admin-guide/platform-governance/)**: Global console, Builder Setup, Prompt Management, Translation Centre, Theme Studio, Emails, and Prompt Tags.
* **[Enterprise Identity, SSO & SCIM](/admin-guide/identity-and-sso/)**: OIDC and SAML 2.0 federation, JIT and SCIM v2.0 provisioning, Group Mapping, Enforce SSO, and Break-Glass recovery.
* **[System Keys, Models & Gateways](/admin-guide/system-api-keys/)**: Configuring provider gateways, encrypted system API keys, and scope-isolated system models with fallback models.
* **[Authorised AI Models](/admin-guide/authorized-ai-models/)**: Enterprise allowlist, multi-provider catalogue sync, offline-resilient EUR pricing, and two-tier failover.
* **[RBAC Roles & Permissions Matrix](/admin-guide/rbac-matrix/)**: Complete permissions table across all four roles and v2 modules.
* **[Security, Audit & Compliance](/admin-guide/security-compliance/)**: Encryption, tamper-evident audit logs, DLP & PII policies, EU AI Act, and GDPR controls.
:::

:::note[4. IT & Infrastructure Guide]
For IT teams, systems administrators, and integrators deploying or connecting Power Prompt.
* **[System Architecture Overview](/architecture/system-overview/)**: Application stack, multi-tenant isolation, memory-only document extraction, and data flows.
* **[On-Premise Deployment Guide](/installation/on-premise/)**: Containerised deployment, reverse proxy TLS hardening, local AI gateways, and connector prerequisites.
* **[On-Premise Keys & Secrets](/installation/secrets-management/)**: Cryptographic key generation and environment file hardening.
* **[Datacenter CORS & Network](/installation/datacenter-cors/)**: Origin validation, reverse proxy headers, and network configuration.
* **[Platform Integration API](/api/platform-core-api/)**: Headless asset execution, run status inspection, and telemetry ingestion.
:::

</div>

## Reference and onboarding

* **[Roles & Access Rights](/getting-started/roles/)**: Scope and responsibilities of Standard User, Team Manager, Organisation Manager, and Platform Administrator.
* **[Team & Enterprise Onboarding](/getting-started/onboarding-team/)**: Step-by-step checklist to configure a new organisation.
* **[PRO Plan & Personal Space](/getting-started/personal-account/)**: Solo B2B workspace setup and personal account settings.
* **[Account Login & Security](/getting-started/account-security/)**: Local login, enterprise SSO, Multi-Factor Authentication (MFA), and active sessions.
* **[Best Practices](/references/best-practices/)**, **[Troubleshooting](/references/troubleshooting/)**, and **[Glossary](/references/glossary-and-checklist/)**: Operational standards, common error resolution, and terminology reference.
