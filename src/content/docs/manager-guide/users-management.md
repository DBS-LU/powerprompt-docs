---
title: "User Directory and Access Permissions"
description: "Managing organisation members, identity sources, directory locks, bulk actions, seat quotas, and account lifecycle in Operations > Organisation > Users."
---

**Operations > Organisation > Users** provides managers with a centralised directory of all collaborators within their scope. From this screen, you can invite new members, inspect identity provenance, reassign roles, perform bulk status updates, export CSV rosters, and suspend accounts during offboarding.

---

## 1. Directory Toolbar and Bulk Actions

The top toolbar includes:
* **Search:** Filter users dynamically by full name or email address.
* **Role Filter:** Filter by `Org Manager`, `Team Manager`, or `User`.
* **Status Filter:** Filter by `Active`, `Pending` (invitation not yet accepted), or `Suspended`.
* **Export:** Download the filtered user roster (or only checked rows) in CSV format for HR or compliance reviews.
* **Create (Invite Member):** Open the invitation dialog to onboard a collaborator by email. This button is hidden automatically when manual invitations are disabled by your organisation's SSO/SCIM configuration.

### Floating Bulk Action Bar
Check one or more rows in the table to open the floating bulk action bar at the bottom of the screen:
* **Reactivate:** Re-enables selected suspended accounts (subject to available seat capacity).
* **Suspend:** Suspends selected active accounts immediately and invalidates their sessions.
* **Export:** Downloads CSV details for the selected rows only.
* **Clear selection:** Resets checkboxes.

> **Note:** Accounts managed externally by a corporate directory (`SCIM v2.0`) display a lock icon in place of a checkbox and are excluded from local bulk status mutations.

---

## 2. Members Table and Identity Source Badges

Each row displays eight columns: **Selection / Lock**, **Name**, **Email**, **Role**, **Source**, **Last Login**, **Status**, and **Actions**.

### Identity Source Badges
The **Source** column shows how each account was provisioned:

| Source Badge | Provisioning Origin |
|---|---|
| **Local Account** | Created with a local password and optional MFA. |
| **Invited** | Onboarded manually by a manager via email invitation. |
| **Subscription Sync** | Provisioned automatically from a B2B subscription. |
| **SSO / JIT** | Created automatically on first corporate SSO login (Just-in-Time). |
| **SCIM v2.0** / **Directory** | Provisioned and lifecycle-managed by your corporate Identity Provider (Entra ID, Okta, etc.). |

Accounts designated as emergency administrators under `Enforce SSO` additionally display a **Break-Glass** badge next to their name.

### Row Actions
Depending on account state and identity locks, the **Actions** column provides:
* **Inspect (eye icon):** Opens the User Detail Drawer on the right.
* **Send Password Reset / Resend Invitation:** Dispatches a password reset email (active local/invited accounts) or resends the onboarding invite (`Pending` accounts). Disabled for externally managed (`SCIM`) and `SSO / JIT` accounts.
* **Suspend / Reactivate:** Suspends an active user (with confirmation and a brief **Undo** banner) or reactivates a suspended user.
* **Delete:** Permanently deletes the account after confirmation (`DELETE`).

---

## 3. User Detail Drawer

Clicking any row opens the right-hand **User Detail Drawer**:
* **External identity notice:** When an account is managed by your corporate directory (`SCIM v2.0`), an informational notice explains that lifecycle changes (suspension or removal) must be executed in your Identity Provider.
* **Account metadata:** Shows **Created Date**, **Last Login**, and **Account Source**.
* **Organisation Role selector:** Allows authorised managers to reassign a user between `User`, `Team Manager`, and `Org Manager`. Every role change immediately invalidates existing session tokens so new permissions take effect cleanly.
* **Assigned Teams:** Lists all teams the user belongs to, marking memberships governed by **Directory Group Mapping** with a lock indicator.
* **Access actions & footer:** Full-width buttons for **Send Password Reset** / **Resend Invitation**, **Suspend / Reactivate**, and **Delete**.

---

## 4. Governance Locks and Anti-Lockout Protections

Power Prompt enforces strict backend safeguards to keep directory synchronisation and administrative access consistent:

| Safeguard | Enforced Behaviour |
|---|---|
| **1 Active Account = 1 Organisation** | An active email address can belong to only one active organisation across the platform. Attempting to invite or link an email already active in another organisation is rejected cleanly. |
| **Directory Group Mapping locks** | Roles or team memberships granted by corporate Directory Group Mapping are locked against manual downgrade or removal inside Power Prompt. |
| **Self-protection** | Managers cannot suspend or delete their own account, and demoting your own role requires explicit confirmation. |
| **Last Org Manager protection** | The last active **Organisation Manager** cannot be suspended, deleted, or demoted until another Organisation Manager is active. |
| **Break-Glass protection** | When `Enforce SSO` is enabled, the last active **Break-Glass** administrator cannot be deleted so emergency access remains intact. |
| **Immediate session & token revocation** | Suspending a user or changing their role immediately invalidates active JWT and refresh tokens, closes active sessions, revokes personal OAuth connector tokens, and pauses scheduled triggers owned by that user. |

---

## 5. Inviting a New Member

When manual invitations are enabled for your organisation:
1. Click **Create** in **Operations > Organisation > Users** (or **Invite Member** on a team row).
2. Enter the collaborator's corporate email address.
3. Choose their initial role (`User`, `Team Manager`, or `Org Manager` depending on your own privileges).
4. Assign target teams and workspaces.
5. Submit: Power Prompt verifies seat capacity and sends an activation email. Under `Enforce SSO`, the invitation pre-assigns the account and teams so the collaborator signs in directly via corporate SSO.
