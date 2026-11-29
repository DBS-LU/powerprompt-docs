---
title: "Creating and Managing Prompts"
description: "Using the Prompt editor: classification, Markdown authoring, tags, model governance, status card, and publication guards."
---

Prompts are reusable natural-language instruction templates managed under **Assets > Prompts**. They can be tested directly in the editor, invoked via `/Prompts` in **Tools > Power Chat**, and accessed from the browser extension or Microsoft 365 Add-in.

---

## 1. Opening the Prompt Editor

![Prompt Editor displaying the Classification popover, Write and Preview tabs, Variables, Tags, and Models controls](/images/v2/en/prompt-editor.png)

* **Create a new prompt:** Open **Assets > Prompts**, click **Create** in the top-right corner of the toolbar, and select **Create Prompt**.
* **Edit an existing prompt:** Click a prompt row or its edit icon in **Assets > Prompts**.

The editor uses a two-column layout shared across all operational assets (Prompts, Skills, Agents, and Knowledge bases):
* **Top bar:** Back navigation, page title (**Create Prompt** / **Edit Prompt**), and the **Classification** button on the right.
* **Left column:** Main authoring card containing metadata, Markdown content, and bottom attachment pills (**Tags**, **Models**).
* **Right column:** Unified **Status & Metadata** card (**Status**, **Version**, **Updated**, **Author**), action buttons (**Run**, **Compare**), and **Comments**.
* **Bottom action bar:** **Cancel** on the left; **Delete**, **Save**, and **Publish** on the right.

---

## 2. Classification and Governance

Click the **Classification** button in the top-right header to define where the Prompt belongs:
1. **Team *:** Owning operational team.
2. **Workspace *:** Collaborative workspace within that team.
3. **Category *:** Mandatory category inside the selected workspace (changing the workspace refreshes the list of valid categories automatically).

### Access Rules for Prompts
Prompt visibility is derived automatically from its lifecycle state and classification:
* **Initial Draft (`1.0`, never published):** Private to its author (consultable in read-only audit mode by Team Managers, Organisation Managers, and Platform Administrators).
* **Published (`1.0`, `1.1`, `2.0`, etc.):** Automatically shared with authorised members of the prompt's **Workspace** and **Category**. Opening a new working draft (`1.1`) above a published version (`1.0`) keeps the published version continuously accessible to the team.
* **Editing and deleting permissions:** Every authorised workspace member can create, publish, edit, and delete their own Prompts. Editing, moving, or deleting a published Prompt authored by another user is restricted to **Team Managers**, **Organisation Managers**, and **Platform Administrators**.

---

## 3. Core Content Fields

Fill in the three mandatory fields marked with `*`:

| Field | Purpose | Limit / Behaviour |
|---|---|---|
| **Prompt Title \*** | Clear operational title displayed in tables, search, and extensions. | Required to publish. |
| **Description \*** | Short summary explaining when to use the prompt and what result it produces. | Required to publish. |
| **Prompt Content \*** | Main instruction body authored in Markdown (**Write** and **Preview** tabs). | Up to `60,000` characters (live character counter displayed). Supports `{{variable_name}}` placeholders. |

> **Note:** You can click **Save** at any time to preserve an incomplete draft (for example, while drafting the content before writing the description). The **Publish** button activates only once all mandatory fields (`*`) are populated and a valid **Workspace** and **Category** are set in **Classification**.

---

## 4. Tags and Execution Models

Below the Markdown editor, two configuration pills manage optional metadata and execution routing:

### Tags (0 to 4)
* Click **Tags** to attach up to **4 distinct tags** from the platform's bilingual tag taxonomy.
* The numeric counter on the pill is hidden at `0` and displays `1` to `4` once tags are attached.
* Tags improve cross-category filtering in **Assets > Prompts** and **Administration > Prompt Management**.

### Execution Models (Model-Agnostic by Default)
Click **Models** to configure optional execution guidance:
* **Model-agnostic (default):** Leave no model attached; users pick any authorised model at runtime.
* **Recommended (unlocked):** Attach one or more preferred models as suggestions while allowing users to switch models during testing.
* **Locked:** Toggle the lock icon on an attached model to enforce that specific model inside the Prompt test runner.

> **Note on Power Chat:** When a user invokes a published Prompt via `/Prompts` inside **Tools > Power Chat**, the user always keeps free choice of the AI model selected in the chat bar. Model locking applies in the Prompt test modal.

---

## 5. Right Sidebar: Status, Actions, and Comments

The right column consolidates lifecycle tracking and collaboration:

* **Status & Metadata block:** Displays **Status** (`Draft` or `Published`), **Version** (`1.0`, `1.1`, `2.0`), **Updated** (`DD/MM/YYYY`), and **Author** (full name), followed by the synchronisation indicator (*All changes saved* / *Unsaved changes*).
* **Run:** Opens the test runner modal to populate dynamic variables and execute the prompt live against authorised models.
* **Compare:** Disabled until the prompt has at least two active versions (for example, `1.0` published + `1.1` draft, or `1.0` + `1.1` published). Opens the side-by-side and visual diff comparator.
* **Comments (N):** Displays threaded comments filterable by version number (`1.0`, `1.1`, or `All`).
