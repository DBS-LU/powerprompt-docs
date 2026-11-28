---
title: "PRO Plan and Personal Space"
description: "Operating a single-seat PRO account and configuring your Personal Space settings, security, integrations, and extensions."
---

Every Power Prompt user has access to **Personal Space** from the bottom of the left navigation sidebar. Independent professionals subscribed to the **PRO** plan also operate inside a dedicated single-seat organisation container.

---

## 1. The PRO Plan (Single-Seat B2B Account)

The **PRO** plan is designed for independent consultants, specialists, and single-user professionals who need a dedicated, isolated environment.

* **Dedicated container:** Upon subscription activation, Power Prompt automatically provisions an isolated single-seat organisation (`1` seat) with an initial workspace, default security policies, and the seven built-in governed capabilities.
* **BYOK AI execution:** Before running prompts, skills, agents, or chats, add at least one AI provider API key in **Operations > Organisation > API Keys**.
* **Full Tools and Assets access:** You can use **Power Chat**, **Builder**, **Converter**, **Prompts**, **Skills**, **Agents**, **Processes**, and **Knowledge** within your private container.
* **Upgrading to Team or Enterprise:** To collaborate with colleagues across multiple teams and shared workspaces, upgrade your subscription to a **TEAM** or **ENTERPRISE** plan.

---

## 2. Navigating Personal Space

Click your name or profile icon at the bottom of the left sidebar to open **Personal Space**, which contains five tabs:

| Tab | What You Can Configure |
|---|---|
| **Profile** | Personal details (first name, last name, email address, display preferences). On organisations using **SCIM v2.0** directory synchronisation, identity attributes are managed by your corporate directory and shown in read-only mode. |
| **Security** | Local password change (when local sign-in is enabled), **Two-Factor Authentication (MFA TOTP)** setup and recovery backup codes, and active session review (**Revoke All Other Sessions**). |
| **Preferences** | Interface language (**English (UK)** or **Français**), regional formatting, and light/dark appearance (unless your organisation enforces a corporate theme). |
| **Extensions** | Installation links and status for the **Browser Extension** (**Chrome**, **Microsoft Edge**, **Firefox**, **Safari**, **Brave**, **Vivaldi**) and the **Microsoft 365 Add-in** (**Word**, **Excel**, **PowerPoint**, **Outlook**). |
| **Integrations** | Individual OAuth 2.0 / 2.1 connections for external connectors enabled by your organisation (such as **Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendar**, **Google Drive**, **Notion**, **Atlassian**, or **Miro**). |

---

## 3. Managing Personal Integrations

When your Organisation Manager enables an external connector that uses delegated user authentication:

1. Open **Personal Space > Integrations**.
2. Locate the connector in the list and click **Connect**.
3. Complete the authentication consent flow on the external provider's sign-in page.
4. Once redirected back to Power Prompt, the connector displays a **Connected** status.
5. Click a connector row to open the detail drawer and inspect the exact list of **Authorised operations** allowed for your organisation.
6. To revoke access at any time, click **Disconnect** in the drawer or row actions; your stored token is immediately revoked and deleted.
