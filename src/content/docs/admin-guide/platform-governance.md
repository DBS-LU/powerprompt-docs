---
title: "Platform Administration"
description: "Overview of the Administration section reserved for Platform Administrators on dedicated and On-Premise deployments: Administration, Builder Setup, Prompt Management, Translation Centre, Theme Studio, and System Setup."
---

The **Administration** section at the bottom of the left sidebar is strictly reserved for the **Platform Administrator** role (hidden from all client roles and collapsed by default on sign-in). On dedicated and On-Premise deployments, it provides full multi-tenant infrastructure, model, branding, translation, and identity governance.

---

## 1. Overview of the Seven `Administration` Modules

| Sidebar Entry | Functional Scope | Dedicated Guide |
|---|---|---|
| **Administration** | Global multi-tenant dashboard, operations KPIs, organisation directory, global user directory, system administrators, demo sandbox controls, API keys overview, and system error logs. | Covered below |
| **AI Models** | Enterprise allowlist of authorised user models (`Authorised`), multi-provider discovery (`Catalogue`), and live health/failover monitoring (`Health & Incidents`). | [Authorised AI Models](/admin-guide/authorized-ai-models/) |
| **Prompt Management** | Cross-organisation support and oversight console for Prompts across all client organisations. | Covered below |
| **Builder Setup** | Master system instructions, builder options, engine models, prompt improver profiles, and daily quotas powering **Tools > Builder** and automated discovery engines. | Covered below |
| **Theme Studio** | Semantic UI colour palettes (`51` tokens), Light/Dark theme pairs, and organisation theme enforcement. | Covered below |
| **Translation Centre** | Bilingual UI translation catalogue (`EN` / `FR`) and active language management. | Covered below |
| **System Setup** | Core platform infrastructure: Provider gateways, System API Keys, System Models, Emails, Prompt Tags, and Enterprise Identity & SSO. | [System Keys, Models & Gateways](/admin-guide/system-api-keys/) & [Enterprise Identity, SSO & SCIM](/admin-guide/identity-and-sso/) |

---

## 2. Global Console (`Administration > Administration`)

The main **Administration** console is organised into **eight tabs**:

1. **Dashboard:** Five global KPI cards, account growth charts, and spend breakdown by execution context reconciled in `€ EUR`.
2. **Operations:** Multi-tenant operational and financial overview across providers and organisations.
3. **Organisations:** Global directory of client organisations displaying subscription plan badges (`Pro` / `Enterprise`), seat usage (`used / allocated`), team and workspace counts, status (`Active` / `Suspended`), seat editing, and subscription provisioning.
4. **Users:** Cross-organisation user directory filterable by organisation, subscription, identity source (`Local`, `Invited`, `Subscription Sync`, `SSO / JIT`, `SCIM v2.0`, `Directory`), and status, displaying **Break-Glass** flags.
5. **System Admins:** Management of Platform Administrator accounts.
6. **Demo:** Controls for an optional sandbox/demo tenant (lock/maintenance toggle and scheduled baseline reset).
7. **API Keys:** Cross-organisation supervision of configured API keys.
8. **System Error Logs:** Technical backend and frontend error console with automatic fingerprint deduplication, occurrence counters, severity/source filters, resolution notes, and a clean right-hand detail drawer.

---

## 3. Cross-Organisation `Prompt Management`

Open **Administration > Prompt Management** to inspect or support Prompts across organisations:
* Uses the unified collapsible-category Prompt table with cascading **Organisation -> Team -> Workspace** selectors and the compact **Filters** popover (**Status**, **Creation date**, **Tags**).
* Favourites are intentionally disabled in this cross-organisation support view.

---

## 4. `Builder Setup` (System Assistance Engines)

![Administration > Builder Setup opening directly on bilingual System Instructions with dynamic template variables](/images/v2/en/admin-builder-setup.png)

**Administration > Builder Setup** governs the internal AI engines behind **Tools > Builder**, Skill contract deduction, and BPMN SOP discovery. It opens directly on **System Instructions** and provides **seven tabs**:

1. **System Instructions (default tab):** Unified bilingual (`EN` / `FR`) editor with **five engine sub-tabs** (**Prompts**, **Skills**, **Skill Contracts**, **Agents**, **Processes**). Each sub-tab provides a **Write / Preview** toggle, character counter, clickable dynamic variable chips, locked backend JSON output contracts where applicable, and a **Reset to Default** button restoring neutral system prompts.
2. **Purposes:** Manages selectable goals offered in **Builder > Prompt Architect** (core built-in purposes are protected from deletion).
3. **Formats:** Manages output formats (`Markdown Standard`, `Claude (XML)`, `Markdown GPT`, `JSON`).
4. **Target Models:** Manages target optimisation model labels shown in **Builder**.
5. **Settings:** Configures the centralised **Primary System Model** and **Fallback System Model** pair used by Builder and Skill Contract Deduction, along with supported output languages and available tones.
6. **Prompt Improver:** Configures bilingual improvement profiles, the maximum input prompt length safeguard (`50,000` characters by default), and an integrated test playground.
7. **Quota:** Sets daily usage limits protecting platform system API keys from runaway consumption.

---

## 5. `Theme Studio` and `Translation Centre`

### `Theme Studio` (`Administration > Theme Studio`)
* Generates and edits semantic colour themes across **51 UI tokens** with live Light and Dark preview.
* Includes four reference themes (**Power Prompt Classic**, **Executive Dark**, **Nordic Slate**, **Emerald Trust**) and supports paired Light/Dark twin themes.
* Assigns default themes per organisation and optionally enforces an organisation's corporate branding across all its users.

### `Translation Centre` (`Administration > Translation Centre`)
* **Translations tab:** Paginated catalogue of interface strings with filters by language, category, status, **Missing only**, and CSV export.
* **Languages tab:** Activates available interface languages and sets the platform default language.

---

## 6. `Emails` and `Prompt Tags` in `System Setup`

Alongside [Provider gateways, System API Keys, and System Models](/admin-guide/system-api-keys/) and [Identity & SSO](/admin-guide/identity-and-sso/), **Administration > System Setup** includes two additional operational tabs:

* **Emails:** Configures outbound SMTP settings, edits bilingual transactional email templates (invitations, password resets, MFA, HITL notifications), and inspects outbound email delivery logs in a right-hand detail drawer.
* **Prompt Tags:** Manages the global bilingual taxonomy of Prompt tags (capped at `4` tags per Prompt across the platform). English labels are mandatory, generated technical keys are immutable after creation, and tags currently referenced by active Prompts or Templates are protected against accidental deletion (`HTTP 409`).

---

## 7. Built-in `@Power Prompt Admin` Platform Assistant

Platform Super Administrators also have access to **`@Power Prompt Admin`** (English and French, isolated strictly inside the System organisation and unavailable to client tenants). It combines all three official Knowledge Bases (User & Studio, Manager & Operations, and Platform Administration & IT / On-Premise) to assist with SSO/SCIM federation, AI Models governance, security compliance, and On-Premise operations.
