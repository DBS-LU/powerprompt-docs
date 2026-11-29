---
title: "Builder: Prompt Architect, Prompt Improver, and Skill Architect"
description: "Using Tools > Builder to design prompts, audit and refine existing prompts, and convert SOPs or SKILL.md files into governed Skills."
---

**Tools > Builder** is the assisted engineering workspace for creating structured prompts, refining existing prompts, and formalising operational procedures into governed **Skills**.

All three tabs of **Builder** run on the platform's managed system models under organisational security policies and daily feature quotas, so users can work in **Builder** even before configuring team-level execution API keys.

---

## 1. Builder Navigation

![Builder studio with Prompt Architect, Prompt Improver, and Skill Architect tabs](/images/v2/en/builder.png)

Open **Tools > Builder** to access three tabs sharing a consistent two-card workspace (configuration and input on the left, generated result and save actions on the right):

| Tab | Primary Purpose | Resulting Asset |
|---|---|---|
| **Prompt Architect** | Generate a structured prompt (or an Agent system prompt) from natural-language requirements. | Draft `1.0` Prompt in **Assets > Prompts** (or Draft `1.0` Agent in **Assets > Agents** when the **Agent (System Prompt)** type is selected). |
| **Prompt Improver** | Audit, clarify, and strengthen an existing prompt with a side-by-side visual diff. | Draft `1.0` Prompt in **Assets > Prompts** or copied text. |
| **Skill Architect** | Turn a business method, SOP document (`.docx`, `.pdf`, `.txt`), or open-standard `SKILL.md` file into a structured governed Skill. | Draft `1.0` Skill in **Assets > Skills** with method instructions and optional I/O fields pre-filled. |

---

## 2. Prompt Architect

Use **Tools > Builder > Prompt Architect** when starting from a business requirement rather than an existing prompt.

### Configuration (Left Card)
1. **Prompt Type:** Select the intended objective (including **Standard / All** for general prompts, or **Agent (System Prompt)** when designing the persona and behavioural instructions of an AI Agent).
2. **Target Model:** Choose the target model family for structural formatting hints.
3. **Tone:** Select the communication register expected in the output.
4. **Requirement input:** Describe your task, context, expected deliverables, and constraints (up to `5,000` characters).
5. **Output language:** Defaults to your active interface language and can be switched before generating.
6. Click **Generate**.

### Reviewing and Saving (Right Card)
* Switch between four output formats: **Markdown Standard**, **Claude (XML Tags)**, **Markdown GPT**, and **JSON**.
* Click **Copy** to place the generated prompt in your clipboard.
* Click **+ Add to My Prompts** to save it as a `1.0` draft (you must select a destination **Workspace** and **Category**).
* When **Prompt Type** is set to **Agent (System Prompt)**, the save button automatically switches to **+ Create Agent**, creating a private `1.0` draft Agent with its system instructions pre-populated and opening the Agent editor.

---

## 3. Prompt Improver

Use **Tools > Builder > Prompt Improver** to refine an existing prompt without rebuilding it from scratch.

1. Select an active improvement profile configured by your Platform Administrator.
2. Paste your existing prompt in the left panel (up to the configured input size ceiling, `50,000` characters by default).
3. Click the optimisation action to analyse and rewrite the prompt while preserving dynamic `{{variables}}` and security constraints.
4. On the right panel, switch between **Improved Prompt** and **Visual Diff** to inspect every addition and deletion before deciding what to keep.
5. Click **Copy** or **+ Add to My Prompts** (selecting the target workspace and category).

---

## 4. Skill Architect (Converting Procedures and `SKILL.md` Files)

Use **Tools > Builder > Skill Architect** to formalise a repeatable business method or import an existing Standard Operating Procedure (SOP) into a governed Power Prompt **Skill**.

### Input and Document Attachment (Left Card)
1. Select the desired **Tone**.
2. Optionally click **Attach SOP** (accepted formats: `.docx`, `.pdf`, `.md`, `.txt`).
   * Power Prompt extracts the document text strictly in memory with zero disk persistence and applies DLP inspection automatically.
   * This works equally well for internal Word/PDF procedures and open-standard Markdown `SKILL.md` files.
3. Add a brief instruction describing the expected workflow or decision criteria (up to `10,000` characters), verify the output language, and click **Generate**.

### Generated Skill Review (Right Card)
The generated result is presented in two editable sub-tabs:
1. **Skill Method (SOP):** The structured Markdown operational method (objective, rules, step-by-step workflow, quality checks, and deliverable format). By default, generated Skills use freeform Markdown output without forcing rigid schemas.
2. **Data & Deliverables (I/O):** Suggested structured input fields and optional output deliverables automatically deduced from the procedure.

Click **Copy** or **+ Add to My Skills** to save the Skill as a `1.0` draft in **Assets > Skills**, where you can link Knowledge bases, governed Tools, and execution models before publishing.

---

## 5. Choosing the Right Builder Tab

| Scenario | Recommended Tab |
|---|---|
| Starting a new prompt from a plain-language goal | **Prompt Architect** |
| Drafting system instructions for a new Agent | **Prompt Architect** (with **Prompt Type = Agent (System Prompt)**) |
| Cleaning up, structuring, or tightening an existing prompt | **Prompt Improver** |
| Converting an internal Word/PDF SOP or a `SKILL.md` file into a reusable Skill | **Skill Architect** |
