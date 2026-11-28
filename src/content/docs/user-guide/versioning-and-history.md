---
title: "Versioning, Auto-Draft, and Visual Diff"
description: "Unified two-digit versioning (1.0, 1.1, 2.0), direct editing with automatic drafts, visual version comparison, and automatic resolution across assets."
---

Power Prompt applies a single, consistent versioning model across **Prompts**, **Skills**, **Agents**, **Knowledge** bases, and **Enterprise Policies**. Published versions are cryptographically immutable so that audit trails and execution certificates always reference the exact text that ran.

---

## 1. Two-Digit Semantic Numbering (`MAJOR.MINOR`)

All governed assets use two-digit decimal version numbers (`1.0`, `1.1`, `1.2`, `2.0`):
* **Initial draft and publication:** Every new asset starts as **Draft `1.0`** and publishes directly as **Published `1.0`** in one click (no intermediate publication modal).
* **Minor update (`+0.1`, default):** Used for compatible refinements, wording improvements, or minor updates (for example, `1.0 -> 1.1`).
* **Major version (`+1.0`):** Used for structural changes, updated input/output contracts, or new tool bindings (for example, `1.0 -> 2.0`, or `1.3 -> 2.0`).

---

## 2. Direct Editing and Automatic Draft (`Direct-Edit & Auto-Draft`)

Power Prompt removes manual draft-unlock steps while protecting live production versions:

1. **Direct editing:** Opening a published asset (such as `1.0 Published`) opens all fields directly for editing if your role grants write access. There is no separate "Create a new draft" button.
2. **Automatic draft creation on Save:** When you modify a published version (`1.0`) and click **Save**, Power Prompt automatically creates a single working draft (`1.1 Draft`) without altering `1.0 Published`. Active users, Agents, and Processes continue executing `1.0 Published`.
3. **Single active draft:** Each asset can have at most one working draft above its latest published version.
4. **Discarding a working draft:** Clicking **Delete** while editing a `1.1` working draft deletes **only the draft** (after single-click confirmation) and restores `1.0 Published` directly into the editor.
5. **Publishing updates:** Clicking **Publish** on a modified published asset or on a `1.1` draft opens the **Publish Version** modal:
   * Choose **Minor update (+0.1)** or **Major version (+1.0)**.
   * Enter mandatory **Release Notes *** describing what changed.
   * Selecting **Major version (+1.0)** from a `1.1` draft renumbers and promotes the draft directly to **`2.0` Published** without leaving a phantom `1.1` version.

| Current Asset State | **Save** Action | **Publish** Action | **Delete** Action |
|---|---|---|---|
| **New creation** | Creates **Draft `1.0`** | Creates and publishes **Published `1.0`** (1 click) | Hidden |
| **Draft `1.0` (never published)** | Updates **Draft `1.0`** | Publishes **Published `1.0`** (1 click) | Deletes the entire asset |
| **Published `1.0` (unmodified)** | Disabled | Disabled | Deletes or archives the asset (`DELETE` confirmation) |
| **Published `1.0` (modified)** | Automatically creates **Draft `1.1`** | Opens **Publish Version** modal (`1.1` or `2.0`) | Deletes or archives the asset (`DELETE` confirmation) |
| **Draft `1.1` (above Published `1.0`)** | Updates **Draft `1.1`** | Opens **Publish Version** modal (`1.1` or `2.0`) | Deletes **only Draft `1.1`** and reloads **Published `1.0`** |

---

## 3. Comparing Versions (`Compare`)

Editors always load the latest active head (the working draft if one exists, otherwise the latest published version). To inspect earlier versions or review pending draft edits:

1. Click **Compare** in the right-hand **Status** card (available whenever an asset has at least two active versions, such as `1.0` published + `1.1` draft, or `1.0` + `1.1` published).
2. Switch between **Side-by-side** view and **Visual Diff** (highlighting additions and deletions).
3. Review each version's release notes, author, and publication date.

Depending on the asset type, the comparator shows:
* **Prompts:** Prompt content and release notes.
* **Skills:** Operational procedure (SOP) instructions and release notes.
* **Agents:** Configuration summary (Skills, Knowledge, Models, Memory), role summary, and system instructions.
* **Knowledge:** Document manifest (file names, sizes, chunk counts), notes/snippets, and description.

---

## 4. Automatic Resolution Across Assets (`Latest Published`)

Dependencies between assets (**Agents** referencing **Skills** or **Knowledge** bases, **Processes** referencing **Agents** or **Skills**) always resolve dynamically to the **latest published version**:

* **Strict draft isolation:** A working draft (`1.1 Draft`) is never executed by a parent Agent, a BPMN Process, **Tools > Power Chat**, or external extensions. Drafts run exclusively inside their own editor test runner (or **Test & Query Lab** for Knowledge bases).
* **Immediate propagation upon publication:** As soon as you publish a new version of a Skill or Knowledge base, subsequent executions of every Agent or Process that references it automatically use the new published version without requiring you to re-publish parent assets.
* **Exact audit pinning at runtime:** Every execution records the exact resolved version number and cryptographic content hash in **Operations > Executions > Execution Ledger**.
