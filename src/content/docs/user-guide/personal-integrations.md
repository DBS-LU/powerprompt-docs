---
title: "Personal Integrations (OAuth)"
description: "Connecting, inspecting authorised operations, refreshing, and revoking your personal OAuth 2.1 accounts for external connectors in Personal Space > Integrations."
---

When your organisation enables external business connectors that operate under delegated user permissions (such as **Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendar**, **Google Drive**, **Notion**, **Atlassian**, **Miro**, or user-authenticated MCP servers), you link and manage your personal accounts in **Personal Space > Integrations**.

Power Prompt uses standard **OAuth 2.0 / OAuth 2.1 with PKCE** user consent:
* You authenticate directly with your external provider (never by sharing your corporate password with Power Prompt).
* Your personal OAuth tokens are encrypted at rest and isolated strictly to your user account.
* Every action executed by an [AI Agent](/user-guide/agents/), [Skill](/user-guide/skills/), or interactive [Process](/user-guide/processes/) on your behalf inherits only the permissions you already hold in that external service.

---

## 1. Viewing Available Connectors and Statuses

![Personal Space > Integrations screen for managing personal OAuth 2.1 external connector accounts](/images/v2/en/personal-integrations.png)

Open the account menu at the bottom-left of the sidebar and select **Personal Space > Integrations**.

The page lists only active external connectors explicitly authorised for your organisation or the teams you belong to. Use the search field and status filter buttons to find a specific integration. Each connector card displays one of four statuses:

| Status | Meaning | Available Actions |
|---|---|---|
| **Connected** | Your personal OAuth account is linked and valid. Displays the connected external email or account label. | **Authorised operations**, **Disconnect** |
| **Connection required** | This connector requires your individual OAuth consent before an Agent or Skill can use it for you. | **Connect**, **Authorised operations** |
| **Session expired** | Your previous OAuth session expired or was revoked in the external service and must be re-authenticated. | **Reconnect**, **Disconnect**, **Authorised operations** |
| **Managed by organisation** | Authentication is managed centrally by your organisation; no personal login is needed. | **Authorised operations** |

---

## 2. Connecting or Reconnecting a Personal Account

1. Locate the connector card showing **Connection required** or **Session expired**.
2. Click **Connect** (or **Reconnect**).
3. You are redirected to the external provider's sign-in and consent screen (for example Microsoft Entra ID, Google Workspace, Notion, or Atlassian).
4. Review the requested permissions and approve access.
5. You return automatically to **Personal Space > Integrations**: the card updates to **Connected** and displays your linked account identifier.

### Guided Prompt During Interactive Runs
You do not need to pre-connect every integration before using Power Prompt. If you invoke an `@Agent` in [Power Chat](/user-guide/power-chat/), test a Skill in the **Test Skill** drawer, or launch a manual Process that requires a personal OAuth connector you have not connected yet (or whose token expired):
1. Power Prompt stops the external call cleanly without failing your session silently.
2. Your message draft or entered test form inputs remain preserved.
3. A guidance card displays the name of the required connector and a direct button opening **Personal Space > Integrations** in a new tab.
4. Once connected, return to your original tab and re-run immediately.

---

## 3. Inspecting Authorised Operations

Click **Authorised operations** on any connector card to open a read-only side drawer detailing the exact capabilities approved by your Organisation Manager for your teams.

Each listed operation shows clear governance badges:
* **Read-only:** Reads or searches information without modifying external records.
* **Write / Mutation:** Creates, updates, sends, or modifies data in the external application.
* **HITL approval required:** Pauses the AI run and creates a human approval request in **Operations > Executions > Approval Inbox** before the action is executed.

> **Note:** Operations disabled by your Organisation Manager in **Operations > Governance > Tools** are never exposed to Agents, Skills, or users. Individual Skills and Agents may restrict access further to a specific allowlist of operations.

---

## 4. Disconnecting, Automatic Revocation, and Privacy

### Disconnecting Manually
Click **Disconnect** on any **Connected** or **Session expired** card to immediately revoke and delete your stored OAuth tokens for that connector. You can reconnect at any time.

### Automatic Cascade Revocation
For enterprise security, Power Prompt automatically revokes and deletes your stored personal connector tokens whenever:
* You are removed from the team authorised to use that connector.
* An Organisation Manager disables or deletes the connector.
* Your Power Prompt account is suspended or deactivated.

### GDPR Compliance
Metadata describing your active personal connector links (provider name, connection status, linked external identifier, timestamps; never raw secret tokens) is included in GDPR data access and portability exports. All personal OAuth records and tokens are permanently deleted during a GDPR right-to-erasure request.

---

## 5. Interactive vs Autonomous Execution Rules

Personal OAuth connectors are strictly reserved for **interactive runs** initiated by a signed-in user (**Power Chat**, manual **Test Skill**, or manual **Process Runner**):
* **Autonomous runs are blocked (`HTTP 403`):** Scheduled triggers (Cron) and headless API executions using autonomous API keys without an interactive user session cannot invoke personal OAuth connectors.
* **No token borrowing across approvals:** Even when a user approves a paused step in **Approval Inbox**, an autonomous run never borrows the approver's personal OAuth credentials.
* **Unattended automation:** If your team needs an unattended scheduled Process or external API workflow to interact with an external service, ask your Organisation Manager to configure an organisation-managed connector or dedicated service credential.
