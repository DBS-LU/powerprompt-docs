---
title: "Dynamic Variables in Prompts"
description: "Declaring {{variable}} placeholders in prompts, using automatic runtime input forms, copy modes, and DLP inspection."
---

**Dynamic variables** turn a static instruction into a reusable parameterised prompt. Variables are declared directly inside the prompt text using double curly braces: `{{variable_name}}`.

---

## 1. Declaring Variables in the Editor

1. Open a prompt in **Assets > Prompts** (**Write** tab).
2. Insert placeholders wherever runtime values should be supplied: for example `{{client_name}}`, `{{target_date}}`, `{{document_excerpt}}`.
3. Power Prompt detects all declared `{{...}}` placeholders automatically and builds the corresponding input form whenever the prompt is tested or invoked.

Use clear, concise snake-case names without spaces (`{{contract_type}}`, `{{word_limit}}`) so that generated form labels remain self-explanatory for collaborators.

---

## 2. How Variables Behave

Each prompt variable renders as a flexible text input field capable of receiving:
* **Short values:** Client names, roles, tones, or identifiers (`{{audience}}`).
* **Numbers and thresholds:** Word limits, percentages, or budgets (`{{word_limit}}`).
* **Dates and deadlines:** Delivery schedules or reporting periods (`{{target_date}}`).
* **Long text blocks:** Pasted clauses, meeting notes, or customer messages (`{{source_text}}`).

---

## 3. Example of a Parameterised Prompt

```markdown
You are a compliance analyst reviewing a vendor contract.

Context:
- Client organisation: {{company_name}}
- Contract category: {{contract_type}}
- Review deadline: {{target_date}}

Source excerpt:
"""
{{source_excerpt}}
"""

Instructions:
1. Identify the three main operational or regulatory risks in fewer than {{word_limit}} words.
2. Propose concrete revision wording for each risk.
3. Deliver the summary in a {{deliverable_tone}} tone.
```

---

## 4. Runtime Execution, Copy Modes, and Security

### In the Prompt Test Modal (`Run`)
* Clicking **Run** in the prompt editor renders an interactive input form with one field per detected variable.
* Fill in the fields and preview the resolved text before running it against an authorised AI model.

### In `Tools > Power Chat` (`/Prompts`)
* Selecting a parameterised prompt via `/Prompts` in **Tools > Power Chat** displays compact inline variable fields directly above the message composer.
* Populate the values and send the message using any authorised model in the chat selector.

### Copy Options
* **Copy with variables:** Copies the raw prompt containing its `{{variable_name}}` placeholders (useful for documentation or sharing the template structure).
* **Copy with values:** Substitutes the values you entered into the form and copies the resolved text to your clipboard for direct use in external tools.

### Automatic DLP & PII Governance
All values entered into dynamic variables are inspected by your organisation's active **DLP & PII Rules** before the resolved prompt is sent to an AI model. Sensitive values are redacted or blocked according to the active security policy.
