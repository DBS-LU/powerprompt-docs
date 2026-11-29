---
title: "Organisation and Team Hierarchy"
description: "Managing teams, members, workspaces, AI keys, and connectors from Operations > Organisation using unified tables and the side detail drawer."
---

**Operations > Organisation** is the central administration hub for Team Managers, Organisation Managers, and Platform Administrators. It consolidates team structures, user directories, collaborative workspaces, AI provider API keys, and external business connectors inside one unified interface.

---

## 1. Unified Navigation and Role Access

**Operations > Organisation** displays up to **six tabs** with live item counters. Visible tabs depend on your assigned role (see [Roles & Access Rights](/getting-started/roles/)):

| Tab | Operational Purpose | Accessible Roles |
|---|---|---|
| **Organisations** | Multi-tenant organisation overview, seat allocations, and subscription provisioning. | Platform Administrator only |
| **Teams** | Team creation, manager assignments, member rosters, and team resource overview. | Team Manager, Organisation Manager, Platform Administrator |
| **Users** | Member directory, identity sources, bulk actions, invitations, and account lifecycle. | Team Manager, Organisation Manager, Platform Administrator |
| **Workspaces** | Collaborative workspace provisioning, member assignments, and prompt categories. | Team Manager, Organisation Manager, Platform Administrator |
| **API Keys** | Encrypted organisation and team AI provider keys (BYOK) with usage telemetry. | Team Manager, Organisation Manager, Platform Administrator |
| **Connectors** | Technical registration of Microsoft 365, Google Drive, MCP, and Webhook connectors. | Organisation Manager, Platform Administrator |

### Standardised Screen Layout
Every tab in **Operations > Organisation** follows the same layout:
* **Top toolbar:** Search input, contextual filter dropdowns (**Status**, **Team**, **Role**, **Provider**, **Scope**, or **Type**), and primary actions (**Create**, **Export**). Platform Administrators also see an organisation scope selector next to the search field.
* **Full-width paginated table:** Single-line rows (10 rows per page by default, adjustable via the footer selector) with monochrome quick actions in the **Actions** column on the right.
* **Right-hand Detail Drawer:** Clicking any row opens a structured side inspection drawer while keeping the left navigation sidebar fully visible and clickable. Creation and main edits use centered dialogs, and deleting shared entities requires typing `DELETE` in the confirmation dialog.

---

## 2. Managing Teams (`Operations > Organisation > Teams`)

The **Teams** tab lists all teams within your management scope. Team Managers see only their assigned teams; Organisation Managers see all teams in their organisation.

### Table Columns and Actions
Each row displays **Name**, **Managers**, **Members**, **Workspaces**, **AI Keys**, **Created**, **Status**, and **Actions**:
* **Inspect (eye icon):** Opens the Team Detail Drawer on the right.
* **Invite Member:** Opens the member invitation dialog pre-scoped to this team. This button is automatically hidden if manual invitations are disabled by your organisation's identity settings (for example in SCIM-only mode).
* **Edit (pencil icon):** Updates the team name, description, or assigned managers.
* **Delete (trash icon):** Removes the team after typing `DELETE` to confirm.

### Team Detail Drawer
Clicking a team row opens the right-hand drawer displaying:
1. **Key resource indicators:** Active **Members**, **Workspaces**, **Active AI Providers**, and **Created Date**, along with the team description.
2. **Active member list:** Lists every active member belonging to the team.
3. **Footer actions:** **Edit** and **Delete**.

### Directory Mapping and RBAC Safeguards
* **Directory-managed memberships:** Members assigned to a team automatically through corporate **Directory Group Mapping** (SSO / SCIM) display a lock icon and cannot be removed manually from the team. Update their group membership in your Identity Provider instead.
* **Externally managed accounts:** Accounts synchronised via SCIM cannot have their status toggled locally inside Power Prompt.
* **Anti-escalation boundary:** A Team Manager can manage standard members within their assigned teams only and cannot suspend or alter Organisation Managers, peer Team Managers, or Platform Administrators.

---

## 3. Seat Allocation and Subscription Model

Power Prompt uses a per-seat B2B licensing model enforced consistently across invitations, SSO Just-in-Time (JIT) provisioning, SCIM v2.0, and account reactivations:

| Plan | Container | Default Seat Capacity | Enterprise SSO / SCIM |
|---|---|---|---|
| **Power Prompt Pro** | Isolated individual container | `1` seat | Not included |
| **Power Prompt Team** | Dedicated organisation | `20` seats (scalable via subscription) | Eligible |
| **Power Prompt Enterprise (On-Premise)** | Dedicated customer instance | `20` seats (adjustable by Platform Administrator) | Eligible |

* **Seat counting rule:** Only **Active** and **Pending** (invited) accounts consume a seat. **Suspended** accounts do not consume a seat, allowing immediate seat reallocation when a collaborator leaves.
* **Quota enforcement:** If all allocated seats are occupied, new invitations, JIT logins, SCIM creations, and account reactivations are blocked cleanly until seats are freed or added.
* **In-place upgrade (`Pro` to `Team`):** Upgrading a solo Pro subscription to a Team organisation preserves all existing prompts, skills, agents, knowledge bases, and processes in place while elevating the owner to Organisation Manager.

---

## 4. Offboarding and Operational Continuity

When reorganising teams or offboarding collaborators:
* **Suspend rather than delete first:** Suspending an account in [User Directory & Permissions](/manager-guide/users-management/) immediately invalidates active sessions, revokes personal OAuth connector tokens, pauses scheduled triggers owned by that user, and frees their licence seat without deleting authored team assets or execution history.
* **Reassign stewardship:** Verify that every active team retains an active manager and that shared workspaces and scheduled processes have an assigned owner.
* **GDPR erasure:** When permanent personal data erasure is required after offboarding, an Organisation Manager executes the certified erasure workflow in [AI Governance, Policies & DLP](/manager-guide/governance-and-policies/).
