---
title: "Prompt Templates and Import"
description: "Browsing the Templates tab under Assets > Prompts, instantiating templates into your workspace, and importing prompts via CSV."
---

The **Templates** tab under **Assets > Prompts > Templates** provides ready-to-use prompt structures displayed as cards, separated visually from your team's operational prompts table. Alongside CSV import and **Tools > Builder**, it helps teams set up and standardise their prompt library quickly.

---

## 1. Browsing the Templates Tab

1. Open **Assets > Prompts** in the left navigation sidebar.
2. Click the **Templates** pill tab at the top of the page.
3. Use the search bar and filters (category, tags) to locate a relevant prompt structure.
4. Click a template card to inspect its title, description, prompt instructions, and declared `{{variables}}`.

> **Note:** Templates displayed in the **Templates** tab are read-only reference blueprints for standard users and managers. They do not carry version histories or comments; versioning starts once you copy a template into a workspace as an operational Prompt.

---

## 2. Using a Template in Your Workspace

To adapt a template for day-to-day work:

1. Open the template card and click **Use this template** (or the corresponding instantiation action).
2. Select the target **Workspace** and **Category** where the new prompt should be stored.
3. Power Prompt creates an independent draft (`1.0`) in **Assets > Prompts**.
4. Edit the instructions, variables, tags (up to `4`), or recommended models as needed, then click **Save** or **Publish**.

Modifying or publishing your workspace copy never alters the source entry in the **Templates** tab.

---

## 3. Importing Prompts via CSV

Organisations migrating existing prompt libraries can import structured prompts in bulk using the CSV import tool:

* **Multilingual tag resolution:** Tag labels in the CSV file are matched automatically against the platform's managed bilingual tag list (English and French labels).
* **4-tag limit enforcement:** Each imported row may specify up to **4 distinct tags**; rows exceeding this limit are flagged during validation so you can correct them before import.
* **Classification assignment:** Imported prompts are assigned to a valid destination **Workspace** and **Category**.

---

## 4. Managing Templates in Self-Hosted Deployments

* **Managed European SaaS:** The global **Templates** tab is maintained centrally; users browse and instantiate templates into their workspaces.
* **On-Premise Deployments:** **Platform Administrators** can add, edit, import via CSV, or unpublish entries in the **Templates** tab to provide internal standard prompts tailored to the organisation's departments.
