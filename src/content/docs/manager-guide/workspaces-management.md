---
title: "Workspace Management and Access Boundaries"
description: "Provisioning, structuring, and governing isolated collaborative workspaces, member rosters, and prompt categories in Operations > Organisation > Workspaces."
---

A **Workspace** is the primary collaborative container inside a team. Every governed asset in Power Prompt (**Prompts**, **Skills**, **Agents**, **Processes**, and **Knowledge Bases**) is anchored to a **Team** and a **Workspace**. Collaborators with access to multiple workspaces switch their active Team and Workspace directly from the **Context & Governance** card at the top of the right-hand column in [Power Chat](/user-guide/power-chat/), and filter catalogues by Team and Workspace across **Assets**.

Manage workspaces from **Operations > Organisation > Workspaces**.

---

## 1. The Workspaces Console

### Toolbar Controls
* **Search:** Filter workspaces by name.
* **Team Filter:** Restrict the list to workspaces belonging to a specific team.
* **Status Filter:** Filter by `Active` or `Inactive`.
* **Create:** Open the workspace creation modal.

### Workspaces Table
The full-width paginated table displays six columns:
* **Name:** Workspace title (with organisation badge in multi-tenant Platform Administrator view).
* **Team:** Parent team owning the workspace.
* **Members:** Count of authorised team members assigned to the workspace.
* **Created:** Creation date (`DD/MM/YYYY`).
* **Status:** Operational availability (`Active` or `Inactive`).
* **Actions:**
  * **Inspect (eye icon):** Opens the Workspace Detail Drawer on the right.
  * **Edit (pencil icon):** Opens the workspace configuration modal to update properties or manage member access.
  * **Delete (trash icon):** Removes the workspace after confirmation (`DELETE`).

---

## 2. Workspace Detail Drawer

Clicking any workspace row opens the right-hand **Workspace Detail Drawer** without hiding the left navigation sidebar:
* **Header:** Displays the workspace name and its parent **Team**.
* **Description:** Functional scope and usage purpose of the workspace.
* **Members (read-only list):** Lists all collaborators granted access to this workspace. To add or remove members, click **Edit** in the footer.
* **Prompt Categories:** Lists every Prompt category defined inside this workspace, with a quick delete button (simple confirmation) for removing unused categories.

> **Note:** Every Prompt requires a valid **Team -> Workspace -> Category** hierarchy. Removing a category or moving prompts between workspaces requires reassigning prompts to an active destination category.

---

## 3. Creating and Editing a Workspace

To create or update a workspace:
1. Open **Operations > Organisation > Workspaces** and click **Create** (or click the pencil icon on an existing row).
2. Configure:
   * **Workspace Name:** Explicit business or linguistic title (for example *Legal Contracts (EN)* or *Support Desk (FR)*).
   * **Description:** Clear statement of intended assets and teams.
   * **Parent Team:** Governing team that owns the workspace and provides its default AI keys and team security policy.
3. Select the team members authorised to work in this workspace.
4. Click **Save**.

### Directory Group Mapping Safeguard
When a collaborator is granted access to a team and its active workspaces automatically through corporate **Directory Group Mapping**, Power Prompt locks that membership against manual removal inside the workspace modal so directory synchronisation remains authoritative.

---

## 4. Structuring Recommendations

* **Align with operational boundaries:** Partition workspaces by functional unit (HR, Finance, Legal, Sales, IT), by client/project perimeter, or by working language (`EN` vs `FR`).
* **Keep category trees concise:** Create 3 to 6 clear categories per workspace so collaborators find `/Prompts` rapidly in **Power Chat** and the browser extension.
* **Align with Value Model metrics:** Because [AI Strategy: Value Model](/manager-guide/ai-strategy/) supports custom hourly rates and time-saving overrides per workspace, separating business functions into dedicated workspaces produces accurate ROI reporting.
