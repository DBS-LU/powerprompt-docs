---
title: "Collaboration, Sharing Scopes, and Comments"
description: "Using version-scoped comments, understanding visibility levels across asset types, read-only manager audit mode, and copying assets."
---

Power Prompt supports structured team collaboration across **Prompts**, **Skills**, **Agents**, **Processes**, and **Knowledge** bases while maintaining clear ownership and audit boundaries.

---

## 1. Version-Scoped Comments

Every saved **Prompt**, **Skill**, **Agent**, and **Knowledge** base displays a **Comments (N)** card in the right-hand column of its editor:

1. Open the saved asset in edit or view mode.
2. Scroll to the **Comments** card below the **Status** block.
3. Use the compact version filter next to the title to display comments for the active version (`1.0`, `1.1`, `2.0`), an earlier version, or **All**.
4. Enter your review note, feedback, or requested adjustment and submit.

Comments remain linked to the version on which they were posted so reviewers can follow why changes were made across iterations.

---

## 2. Visibility Levels and Audit Access

### Prompts (`Assets > Prompts`)
* **Before first publication (`Draft 1.0`):** Visible only to the author and in read-only audit mode to authorised managers.
* **Once published:** Automatically available to members of the assigned **Workspace** and **Category**.

### Skills, Agents, Processes, and Knowledge (`Classification`)
From the **Classification** menu inside the editor, published assets support three visibility scopes:

| Visibility | Who Can View and Run | Who Can Set This Scope |
|---|---|---|
| **Only Me** | Creator only (plus read-only audit inspection by Team Managers, Organisation Managers, and Platform Administrators). Locked automatically on an unpublished `1.0` draft. | Any authenticated user |
| **Team** | All members of the owning team (default scope upon first publication). | Authorised team members and managers |
| **Entire Organisation** | All teams within the organisation (while remaining maintained by the owning team). | Team Managers, Organisation Managers, and Platform Administrators |

> **Read-only audit mode:** When a Team Manager or Organisation Manager opens a collaborator's private (**Only Me**) asset, the interface opens in read-only mode (indicated by an audit eye icon). Managers can review compliance without modifying the author's private draft.

---

## 3. Copying vs Duplicating Assets

Across catalogues and editors, Power Prompt distinguishes two distinct actions:
* **Copy (clipboard icon):** Copies clean Markdown content to your clipboard for direct reuse in external tools (for Prompts, copies instructions; for Skills, copies the operational SOP together with declared inputs and structured outputs; for Agents, copies system instructions). Copy events on saved assets are counted in adoption metrics under **Operations > AI Strategy > Adoption & ROI**.
* **Duplicate (copy-plus icon):** Creates an independent new draft copy inside Power Prompt that you can reclassify and evolve separately.
