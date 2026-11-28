---
title: "System Keys, Models and Provider Gateways"
description: "Configuring Provider Gateways, encrypted System API Keys, and System Models with isolated fallback models in Administration > System Setup."
---

Power Prompt strictly separates **platform infrastructure credentials and system models** (managed centrally by Platform Administrators in **Administration > System Setup**) from **customer inference credentials and authorised user models** (BYOK organisation/team keys in **Operations > Organisation > API Keys** and the allowlist in **Administration > AI Models**).

---

## 1. The Four-Step Model Governance Architecture

```mermaid
flowchart LR
    GW["1. Provider Gateways\n(Cloud & Local Endpoints)"] --> SYSKEY["2. System API Keys\n(Encrypted Platform Secrets)"]
    SYSKEY --> SYSMOD["3. System Models\n(Builder, Studio & Discovery)"]
    GW --> USRMOD["4. Authorised User Models\n(Customer BYOK Allowlist)"]
```

1. **Provider Gateways (`Administration > System Setup > Provider gateways`):** Declare cloud AI providers and private/local inference endpoints (`Ollama`, `vLLM`, `LiteLLM`, corporate proxies).
2. **System API Keys (`Administration > System Setup > System API Keys`):** Register encrypted platform-level API keys powering internal platform intelligence services.
3. **System Models (`Administration > System Setup > System Models`):** Define and govern the dedicated models consumed exclusively by internal platform features, including isolated system fallback models.
4. **Authorised User Models (`Administration > AI Models`):** Maintain the allowlist of models available to client teams using their own BYOK API keys (see [Authorised AI Models](/admin-guide/authorized-ai-models/)).

> **Important:** **Strict Scope Isolation:** System Models and Authorised User Models are maintained as strictly separate records. A single foundation model can exist in both scopes independently without sharing health state, activation switches, or fallback chains.

---

## 2. Step 1: Provider Gateways (`System Setup > Provider gateways`)

Declare and verify the outbound AI endpoints available across the deployment:
* **Toolbar:** Search, **Type** (`Cloud`, `Local`), **Status** (`Active`, `Inactive`), and **+ Add Gateway**.
* **Supported protocols:** **OpenAI Compatible** (OpenAI, OpenRouter, Ollama, vLLM, LiteLLM), **Anthropic Messages**, **Google Gemini**, **Azure OpenAI**, and **AWS Bedrock**.
* **Table columns & actions:** `Name`, `Type`, `Protocol`, `Base URL`, `Status`, and `Actions`:
  * **Test connection:** Probes reachability of the configured gateway URL.
  * **Toggle active:** Disabling a gateway is blocked while an active API key still depends on it.
  * **Edit / Delete:** Available for custom and local gateways (built-in system gateways are protected against accidental deletion).
* **Security safeguards:** Custom gateway URLs pass anti-SSRF validation (respecting private topology allowlists on On-Premise deployments), custom HTTP headers are sanitised against reserved headers, and provider authentication headers are always applied last.

---

## 3. Step 2: System API Keys (`System Setup > System API Keys`)

**System API Keys** power built-in platform services transparently without consuming customer BYOK keys or team FinOps quotas:
* **Tools > Builder:** **Prompt Architect**, **Prompt Improver**, and **Skill Architect**.
* **Skill Contract Deduction:** AI-assisted inference of Skill input/output contracts.
* **Translation Centre:** Assisted interface translation workflows.
* **On-Premise Web Search:** Underlying search engine API credential for the native Web Search capability.

### Operational Controls
* **Encrypted at rest (fail-closed):** System keys are stored encrypted and never returned in plaintext to browsers. Any decryption error fails closed rather than falling back to customer credentials.
* **Connectivity test & rotation log:** Verify live provider connectivity with latency measurement directly from the table; every key update or rotation is recorded in the system credential audit log. Rotate keys every 90 days as standard operational hygiene.

---

## 4. Step 3: System Models and Fallback Governance (`System Setup > System Models`)

Register and manage the exact models available to internal platform features (referenced by **Administration > Prompt Studio > Settings** for the **Primary System Model** and **Fallback System Model** pair).

### System Models Table (8 Columns)
Each row displays **Model**, **Provider**, **Fallback Model**, **Model ID**, **Input / 1M**, **Output / 1M** (in `€ EUR`), **Status**, and **Actions**:
* **Toggle active:** Enables or disables the system model independently of user models.
* **Edit:** Updates display properties, manual EUR pricing overrides, **Capability Tier** (`High Reasoning`, `Standard`, `Fast Ingestion`), and **Fallback Model**.
* **Health probe:** Runs a live availability check updating system health status (supporting both cloud APIs and self-hosted local gateways).
* **Delete:** Removes the model and automatically clears any incoming fallback references pointing to it.

### Fallback Model Rules and Identity Lock
* **Scope-isolated fallback selector:** A System Model can only designate another active, non-archived, non-retired **System Model** as its **Fallback Model** (Level 1 failover). Cross-scope fallbacks (pointing a System Model to a User Model), self-references, and fallback chains containing cycles (checked up to depth 5) are rejected cleanly (`HTTP 400`).
* **Level 2 tier failover:** If both the primary system model and its designated fallback are unavailable, Power Prompt automatically selects an active healthy system model matching the same **Capability Tier** (`High Reasoning`, `Standard`, or `Fast Ingestion`).
* **Model Identity Lock:** Once a System Model is actively referenced by platform settings or runs, its **Provider** and technical **Model ID** are locked (`HTTP 409`) to preserve audit traceability, while pricing, Capability Tier, and Fallback Model remain editable.
