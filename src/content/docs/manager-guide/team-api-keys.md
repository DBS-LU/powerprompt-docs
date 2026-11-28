---
title: "AI Keys and Providers (BYOK)"
description: "Configuring encrypted organisation and team AI provider API keys, managing inheritance, verifying connectivity, and connecting sovereign gateways in Operations > Organisation > API Keys."
---

Power Prompt operates on a strict **100% Bring Your Own Key (BYOK)** model for business inference. New organisations start with zero pre-injected provider keys; managers connect their organisation's own AI provider accounts in **Operations > Organisation > API Keys** so collaborators can run authorised models in **Power Chat**, **Skills**, **Agents**, and **BPMN Processes**.

> **Important:** Access to **Operations > Organisation > API Keys** is restricted to Team Managers, Organisation Managers, and Platform Administrators. Standard Users cannot view or modify API credentials.

---

## 1. The API Keys Console

### Toolbar Controls
* **Search:** Filter configured keys by provider name or scope.
* **Provider:** Filter by AI provider (`OpenAI`, `Anthropic`, `Google`, `Mistral AI`, `OpenRouter`, or configured private gateways).
* **Scope:** Filter by `Organisation` or `Team`.
* **Team:** Narrow the list to a specific team.
* **Status:** Filter by `Active` or `Inactive`.
* **Create:** Open the modal to register a new organisation or team API key.

### Table Columns and Quick Actions
The full-width paginated table displays eight columns:
* **Provider:** Provider logo and display name.
* **Scope:** Target organisation or team name.
* **Key Type:** Origin and effective state (`Org Default`, `Team Custom Key`, `Inherited Org Key`, `User Custom Key`, `Deactivated`, or `Not Set`).
* **Masked Key:** Masked credential prefix/suffix for identification.
* **Invocations (30d):** Execution count over the last 30 days.
* **Cost (30d):** Cumulative estimated spend over the last 30 days in `€ EUR`.
* **Status:** Active or inactive state.
* **Actions:**
  * **Inspect (eye icon):** Opens the Key Detail Drawer on the right.
  * **Toggle Active (power icon):** Suspends or resumes traffic on this key without deleting the secret.
  * **Edit (pencil icon):** Rotates the secret token or adjusts key settings.
  * **Test Connectivity (refresh icon):** Executes a live connectivity check against the provider API.
  * **Delete (trash icon):** Permanently deletes the credential after typing `DELETE`.

---

## 2. Key Inheritance Architecture

Power Prompt reduces administrative overhead across multi-team organisations through automatic key inheritance:

| Key Type | How It Works |
|---|---|
| **Organisation Key (`Org Default`)** | Configured once at organisation root. Automatically powers all authorised models for that provider across every team in the organisation. |
| **Inherited Key (`Inherited Org Key`)** | Teams automatically inherit active organisation keys without duplicating provider billing accounts or configuration. |
| **Team Override (`Team Custom Key`)** | A team with a dedicated budget, separate provider contract, or isolated cost centre can register a team-specific key that overrides the organisation default for that team only. |

> **Note:** Only authorised AI models (enabled in **Administration > AI Models**) that are covered by at least one **active** organisation or team API key appear in user model selectors. Disabling a key immediately stops routing new runs through it.

---

## 3. Key Detail Drawer

Clicking any row opens the right-hand **Key Detail Drawer**:
* **Configuration:** Displays target **Scope**, **Masked Key**, and **Last Check** timestamp.
* **Usage (Last 30 days):** Displays **Invocations**, **Estimated Cost (`€ EUR`)**, **Success Rate**, and a direct **FinOps Analytics** link to [Usage, FinOps & Quotas](/manager-guide/cost-tracking/).
* **Footer actions:** **Test Key** and **Delete**.

---

## 4. Supported Providers and Sovereign Gateways

Depending on the provider gateways enabled for your instance, you can connect:
* **Cloud AI Providers:** **OpenAI**, **Anthropic**, **Google (Gemini)**, **Mistral AI**, and **OpenRouter**.
* **Sovereign & Local Gateways (On-Premise / Private Cloud):** OpenAI-compatible inference gateways such as **Ollama**, **vLLM**, **LiteLLM**, or private regional endpoints declared by your Platform Administrator.

---

## 5. Security Standards and Rotation

* **Encrypted at rest:** All API keys are encrypted with AES-256 before database storage.
* **Zero browser exposure:** Plaintext API keys are never returned to client browsers after initial submission.
* **Regular rotation:** Use the **Edit** action to rotate keys periodically (recommended every 90 days) and run **Test Connectivity** immediately afterward to confirm uninterrupted service.
