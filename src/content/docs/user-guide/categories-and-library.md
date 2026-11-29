---
title: "Library, Categories, and Tags"
description: "Navigating Assets > Prompts: collapsible category tables, compact filters, favourites, 4-tag limit, moving prompts, and safe deletion rules."
---

**Assets > Prompts** provides the central catalogue of your organisation's operational prompts, organised by **Team**, **Workspace**, and **Category**.

---

## 1. Navigation and Toolbar

![Assets > Prompts library with Prompts and Templates tabs, search bar, tag filters, and cards](/images/v2/en/prompts-library.png)

At the top of **Assets > Prompts**, two pill tabs separate operational prompts from templates:
* **Prompts:** Tabular view grouped by collapsible categories. Clicking a category header opens the dedicated category drill-down view.
* **Templates:** Card gallery of ready-to-use prompt templates (see [Prompt Templates](/user-guide/template-catalog/)).

The compact toolbar directly beneath the tabs provides:
1. **Search field:** Instant filtering across prompt titles and descriptions.
2. **Team and Workspace selectors:** Scope the table to a specific team or workspace.
3. **Filters popover:** Opens a compact panel combining **Status** (`All statuses`, `Published`, `Draft`), **Creation Date**, and **Tags**, with an active filter badge and a one-click **Reset** link.
4. **Favourites button (`☆`):** Square star button filtering the list to your personal favourites.
5. **Create menu:** Create a new prompt, create a category, or import prompts from CSV (when permitted by your role).

---

## 2. Structuring Categories

Categories partition a workspace into clear operational folders (for example: *Contract Review*, *Customer Support*, *Financial Analysis*, *HR Screening*).

* Every prompt must belong to a valid category inside its workspace.
* **Team Managers**, **Organisation Managers**, and **Platform Administrators** can create, rename, and organise categories within their authorised workspaces.
* Deleting a category is blocked if active prompts remain inside it; move or delete those prompts first.

---

## 3. Tags and the 4-Tag Rule

Tags provide cross-cutting classification across workspaces and categories:
* Each prompt supports **up to 4 distinct tags** selected from the platform's managed bilingual tag list.
* Tags are maintained centrally in **Administration > System Setup > Prompt Tags** so that English and French labels stay consistent across teams.
* Use the **Tags** filter inside the **Filters** popover to retrieve all matching prompts across categories.

---

## 4. Row Actions and Moving Prompts

Each prompt row exposes concise monochrome actions on the right:
* **Favourite (`☆`):** Add or remove the prompt from your personal favourites (also surfaced first in **Tools > Power Chat** `/Prompts` and the browser extension).
* **Copy:** Copy the prompt content to your clipboard.
* **Edit / View:** Open the full editor (or read-only audit view when a Standard User inspects a published prompt authored by another team member).
* **Move / Reclassify:** Change the destination **Workspace** and **Category** from the **Classification** menu inside the editor (or via bulk/row actions where enabled). Moving a published prompt authored by another collaborator is reserved for managers.
* **Delete:** Opens the standard confirmation dialog.

---

## 5. Safe Deletion Rules

Power Prompt protects audit trails and shared assets through a two-tier confirmation dialog:
* **Single-click confirmation:** Applies to drafts (including deleting a `v+1` working draft without affecting the published version).
* **Typed confirmation (`DELETE`):** Required before deleting any published shared prompt.
* **Audit-safe behaviour:** Prompts that have never been executed are removed permanently. Prompts already referenced in execution history or analytics are archived cleanly rather than hard-deleted so that historical FinOps and audit records remain intact.
