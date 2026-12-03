---
title: "Authorised AI Models"
description: "Managing the enterprise allowlist of authorised AI models, multi-provider catalogue sync, offline-resilient EUR pricing, and health monitoring with failover in Administration > AI Models."
---

**Administration > AI Models** governs the enterprise allowlist of AI models available to collaborators and managers across the platform. Collaborators can only run models that are both **Authorised** here and covered by an active organisation or team BYOK API key (eliminating Shadow AI and unapproved endpoints).

---

## 1. Asset-Level Model Routing

Power Prompt separates model governance from asset design across all editors, test runners, and provider gateways:
* **Three asset-level routing modes:** Prompts, Skills, and Agents govern model selection via **Agnostic** (default), **Recommended**, or **Locked** (see [Creating & Managing Prompts](/user-guide/creating-prompts/) and [AI Agents & Personal Memory](/user-guide/agents/)).
* **OpenRouter prepaid credit note:** Prepaid OpenRouter keys reserve credit against the model's maximum output window while a call is running; ensure prepaid balances maintain sufficient headroom when authorising large-window models.

---

## 2. Three Tabs of `Administration > AI Models`

![Administration > AI Models console displaying authorised models, EUR pricing per million tokens, health status, and lifecycle badges](/images/v2/en/admin-ai-models.png)

### 2.1 `Authorised` (Enterprise Allowlist)
Lists every user-accessible AI model approved for the deployment:
* **Columns:** `Model`, `Provider`, `Region` (visual region badge with full localised tooltip), `Cost / 1M Input`, `Cost / 1M Output` (formatted in `€ EUR`, or `Dynamic` badge for dynamic meta-routers), `Health`, `Status`, `Lifecycle` (`Active`, `Deprecated`, `Retired`, `Archived`), and `Actions` (toggle status, edit pricing/hosting region/tier/fallback, run health probe, delete).
* **Toolbar:** Search (by model name, provider, API reference, or hosting region), filters (**Lifecycle**, **Provider**, **Region**, **Status**, **Health**, **Price**), **Export CSV** (respecting all active filters and including the Hosting Region column), and **+ Add local model** (to declare self-hosted `Ollama`, `vLLM`, `LiteLLM`, or private enterprise gateway models).
* **Offline-resilient EUR pricing & manual override protection:** Direct provider APIs do not always expose pricing tables. Power Prompt maintains a local PostgreSQL pricing reference updated on catalogue syncs so EUR FinOps attribution remains accurate even in isolated On-Premise environments. Any input/output price explicitly edited by a Platform Administrator is flagged as a manual override and never overwritten by subsequent syncs.
* **Hosting Region & EU AI Act / GDPR Chapter V compliance:** Both **Administration > AI Models** and **Administration > System Setup > System Models** display a dedicated **Region** column and **Region** filter, and allow Platform Administrators to declare each model's **Hosting Region** in the model edit modal using eight standardised values (`EU`, `EU (Self-Hosted)`, `US`, `US / Global (Router)`, `CH`, `UK`, `CN`, `Multi-Region`). Default regions are inferred automatically on import or creation (including `CN` for China-hosted cloud providers, while self-hosted local gateways always default to `EU (Self-Hosted)`), and manual overrides are preserved across subsequent catalogue syncs. These regions feed **Operations > Governance > EU AI Act Registry** compliance dossiers and **Operations > Governance > GDPR & Retention** Chapter V transfer exports (distinguishing EEA hosting, EU Article 45 adequacy jurisdictions such as Switzerland and the United Kingdom, and non-adequate third countries such as the United States and China).

### 2.2 `Catalogue` (Multi-Provider Discovery)
Provides unified discovery across **OpenRouter** (covering all output modalities: `text`, `embeddings`, `image`, `video`, `transcription`, `speech`, `decisions`, `rerank`) and direct provider gateways (**OpenAI**, **Anthropic**, **Google**, **Mistral**):
* Discovered models and gateway sync states (`Synced`, `Never synced`, `Error`, `No key`) are stored persistently in PostgreSQL.
* Click **Sync Catalogue** or **Sync Prices** to refresh all configured gateways in parallel (also synchronised automatically on a 12-hour schedule).
* If a gateway displays `No key`, follow the direct link to **Administration > System Setup > System API Keys** to register its discovery credential.
* Select one or multiple discovered models to import directly into the **Authorised** allowlist with pre-matched EUR pricing.

### 2.3 `Health & Incidents` (Monitoring & Two-Tier Failover)
Monitors real-time model reliability and manages automatic failover strictly within the **User model scope**:
* **Live health & incident history:** Tracks active availability, consecutive failure counts, incident timelines, and configurable alert notifications. Both cloud models and self-hosted local gateways are supported by health probes.
* **Two-tier automatic failover:**
  1. **Level 1 (Designated Fallback Model):** Configured per model in the edit modal. Validated against self-references, inactive/retired/archived targets, cycles (up to depth 5), and cross-scope mixing (User models can only fall back to other active **Authorised User Models**).
  2. **Level 2 (Capability Tier Failover):** If no Level 1 fallback is available, Power Prompt automatically falls back to a healthy authorised user model in the same **Capability Tier** (`High Reasoning`, `Standard`, or `Fast Ingestion`), preferring predictable pricing and lowest cost among models accessible to the user's organisation/team keys.
* **Clean lifecycle transitions:** Marking a model `Retired` or `Archived` (or deleting it) automatically removes incoming fallback references pointing to it and prevents archived models from executing.
