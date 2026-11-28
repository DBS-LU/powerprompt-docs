---
title: "Testing and Multi-Model Evaluation"
description: "Running live tests on Prompts, Skills, Agents, and Knowledge bases, and evaluating authorised AI models."
---

Power Prompt includes integrated test runners across its asset editors so that you can verify behaviour, format compliance, DLP filtering, and cost before publishing an asset to your team.

---

## 1. Prerequisites

Before running a live execution test:
1. At least one AI provider API key (organisation or team level) is configured under **Operations > Organisation > API Keys**.
2. At least one authorised AI model is enabled for your platform in **Administration > AI Models**.
3. An active security policy is published in **Operations > Governance > Enterprise Policies**.

---

## 2. Testing a Prompt (`Run`)

1. Open any draft or published prompt in **Assets > Prompts**.
2. Click **Run** in the right-hand **Status** card to open the Prompt test modal.
3. Select an authorised AI model:
   * If the prompt is **Model-agnostic** or uses a **Recommended** model, you can select any authorised model available to your team.
   * If a model is **Locked** on the prompt, the test modal enforces that locked model automatically.
4. Fill in the automatically generated fields for any `{{variables}}` declared in the prompt.
5. Launch the test and review the response alongside execution duration, input/output token counts, and exact EUR cost.

---

## 3. Built-In Testing for Other Asset Types

Each governed asset provides a dedicated sandbox adapted to its structure:

| Asset Type | Where to Test | What Is Validated |
|---|---|---|
| **Prompt** | **Run** button in the Prompt editor | Dynamic `{{variables}}`, locked/recommended model routing, DLP filtering, response text, tokens, and EUR cost. |
| **Skill** | **Test Skill** drawer inside the Skill editor | Structured inputs, freeform or structured/hybrid deliverables, connected Knowledge bases, governed tools, and OAuth prompts. |
| **Agent** | **Run** / **Test draft** in the Agent editor (or `@Agent` in **Tools > Power Chat**) | Inline system instructions, assigned Skills, inherited Knowledge citations, tool loops, and personal memory behaviour. Requires non-empty system instructions (works even when model-agnostic). |
| **Knowledge** | **Assets > Knowledge > Test & Query Lab** | Pure RAG retrieval (**Hybrid**, **Vector Only**, **Keyword Only**) with chunk scores and DLP verification at zero LLM token cost. |
| **Process** | **Run** action in **Assets > Processes** or simulation inside the Process Designer | End-to-end BPMN flow, gateway routing (`XOR` / `AND`), and Human-in-the-Loop (HITL) forms. |

---

## 4. Criteria for Multi-Model Evaluation

When benchmarking authorised cloud models or self-hosted local models (**Ollama**, **vLLM**) on the same prompt or skill, compare four operational metrics:

* **Instruction fidelity:** Consistency of tone, structure, and adherence to constraints across repeated runs.
* **Structured output reliability:** Ability to respect exact deliverable layouts (Markdown tables, JSON fields) without extra commentary.
* **Latency:** Acceptable response time for interactive chat vs background workflows.
* **Cost efficiency (EUR):** Comparing lightweight models for classification, extraction, and triage against high-reasoning models reserved for complex analysis, verified in **Operations > Usage & Costs > FinOps**.
