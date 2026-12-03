---
title: "Connectors: Microsoft 365, Google Drive, MCP and Webhooks"
description: "Registering and configuring native Microsoft Graph and Google Drive BYOA connectors, remote MCP servers, and Action Webhooks in Operations > Organisation > Connectors."
---

**Operations > Organisation > Connectors** lets Organisation Managers and Platform Administrators connect Power Prompt to external business systems: native **Microsoft 365** (SharePoint, OneDrive, Outlook, Calendar) and **Google Drive** APIs, remote **MCP** servers, and **Action Webhooks** (`n8n`, Microsoft Power Automate, or custom HTTP endpoints).

> **Important:** Access to **Operations > Organisation > Connectors** is restricted to Organisation Managers (scoped to their own organisation) and Platform Administrators. Team Managers and Standard Users cannot view or modify connector credentials.

---

## 1. Separation of Duties Across Three Screens

Power Prompt separates technical connector plumbing, risk governance, and individual user authentication into three distinct workspaces:

```mermaid
flowchart LR
    ORG["Organisation > Connectors\n(Endpoints, BYOA & Secrets)"] --> GOV["Governance > Tools\n(Team Scope, Ops & HITL)"]
    GOV --> HUB["Personal Space > Integrations\n(User OAuth 2.1 Consent)"]
    HUB --> RUN["Agents, Skills & Processes\n(Governed Execution)"]
```

1. **Technical Connectivity (`Operations > Organisation > Connectors`):** Select a template from the gallery, register endpoint URLs, BYOA OAuth credentials, or encrypted secrets (`AES-256-GCM`), run connectivity tests, and synchronise available operations.
2. **Usage and Risk Governance (`Operations > Governance > Tools`):** Enable or disable specific operations, assign authorised teams, set Human-in-the-Loop (`HITL`) approval per operation, and review schema drifts without exposing secrets (see [AI Governance, Policies & DLP](/manager-guide/governance-and-policies/)).
3. **Personal User Link (`Personal Space > Integrations`):** For user-delegated OAuth connectors, each authorised collaborator connects, refreshes, or disconnects their own account individually (see [Personal Integrations (OAuth)](/user-guide/personal-integrations/)).

---

## 2. The 16 Preconfigured Connector Templates

![Operations > Organisation > Connectors gallery displaying Microsoft SharePoint, Outlook, Google Drive, Notion, Slack, and MCP connectors](/images/v2/en/organisation-connectors.png)

Click **Create** in **Operations > Organisation > Connectors** to open the two-step setup modal. Step 1 displays **16 verified templates** grouped into six categories:

| Category | Templates | Protocol & Auth | Identity Scope |
|---|---|---|---|
| **Productivity & Cloud** | Microsoft SharePoint & OneDrive, Microsoft Outlook & Calendar, Google Drive | Native API (`Microsoft Graph` / `Google Drive`), OAuth 2.0 PKCE (BYOA) | Personal account |
| **Design & Creation** | Canva, Figma, Miro | Remote MCP (`Streamable HTTP`), OAuth 2.1 PKCE | Personal account |
| **Knowledge & Projects** | Notion, Atlassian (Jira & Confluence), monday.com, Asana | Remote MCP (`Streamable HTTP`), OAuth 2.1 PKCE | Personal account |
| **CRM & Communication** | HubSpot, Slack | Remote MCP (`Streamable HTTP`), OAuth 2.1 PKCE | Personal account |
| **Automation** | n8n, Microsoft Power Automate | n8n (`MCP Streamable HTTP`), Power Automate (`Webhook POST`) | Organisation |
| **Advanced** | Custom MCP Server, Custom Action Webhook | `MCP Streamable HTTP` / `MCP SSE` or `Webhook POST` | Configurable / Organisation |

---

## 3. Native Microsoft 365 Connectors (BYOA with Microsoft Entra ID)

**Microsoft SharePoint & OneDrive** and **Microsoft Outlook & Calendar** connect directly to Microsoft Graph (`https://graph.microsoft.com/v1.0`) under your organisation's own Entra ID application (**Bring Your Own App / BYOA**). They require **no Microsoft 365 Copilot licence** and **no intermediate MCP server**.

### Redirect URI (Callback) to Register
Register the exact OAuth callback URI displayed in the configuration modal:
* **Power Prompt SaaS:** `https://app.powerprompt.eu/api/v1/integrations/oauth/callback`
* **On-Premise:** `https://<your-powerprompt-domain>/api/v1/integrations/oauth/callback`

### Step-by-Step Setup in Microsoft Entra ID
1. Open the **Microsoft Entra admin center** and navigate to **App registrations > New registration**.
2. Enter a clear application name (for example *Power Prompt M365 Connector*), select **Accounts in this organizational directory only (Single tenant)**, choose platform **Web**, and paste the Redirect URI above. Under **Authentication**, keep **Access tokens** and **ID tokens** unchecked (Power Prompt uses Authorization Code Flow with PKCE).
3. From the application **Overview** page, copy:
   * **Directory (tenant) ID** (must be a strict UUID; generic aliases `common`, `consumers`, and `organizations` are rejected by Power Prompt).
   * **Application (client) ID**.
4. Open **Certificates & secrets > Client secrets**, create a new secret, and copy the **Value** column (visible only once immediately after creation; never copy the **Secret ID** UUID column).
5. Open **API permissions > Add a permission > Microsoft Graph > Delegated permissions** and add only the required permissions:

| Connector | Required Delegated Permissions | Built-in Operations (Initial State) |
|---|---|---|
| **Microsoft SharePoint & OneDrive** | `User.Read`, `offline_access`, `Files.Read.All`, `Sites.Read.All` | `search_files`, `list_sites`, `list_folder_items`, `read_document` (all read-only, active by default) |
| **Microsoft Outlook & Calendar** | Default read-only: `User.Read`, `offline_access`, `Mail.Read`, `Calendars.Read` *(optional writes: add `Mail.ReadWrite` and/or `Calendars.ReadWrite`)* | Read-only (active by default): `search_emails`, `read_email`, `read_email_attachment`, `list_calendar_events`. Optional writes (disabled by default, locked to `HITL Required`): `create_draft_email`, `create_calendar_event` |

6. Grant admin consent in Entra ID if required by your organisation's consent policy.
7. In Power Prompt (**Operations > Organisation > Connectors**), click **Create**, choose **Microsoft SharePoint & OneDrive** or **Microsoft Outlook & Calendar**, paste your **Microsoft Entra Tenant ID**, **Client ID**, and **Client Secret**, and click **Save & connect my account** to complete the initial verification probe.

### Built-in Microsoft 365 Safeguards
* **Forbidden high-privilege scopes:** SharePoint write scopes (`Files.ReadWrite*`, `Sites.ReadWrite*`, `Sites.Manage*`, `Sites.FullControl*`) and email sending scopes (`Mail.Send`, `Mail.Send.Shared`) are rejected automatically at save time.
* **No direct outbound email or meeting invites:** `create_draft_email` creates a draft in the user's mailbox (never sends mail directly), and `create_calendar_event` omits any `attendees` field so no external SMTP/calendar invitations are dispatched.
* **Enabling optional Outlook write operations:** Add `Mail.ReadWrite` and/or `Calendars.ReadWrite` in the connector's **Advanced settings > OAuth Scopes** (which revokes active sessions so users re-consent explicitly), then enable `create_draft_email` or `create_calendar_event` in **Operations > Governance > Tools**.
* **RAM-only file extraction:** SharePoint files and Outlook attachments (up to `25 MB`) are downloaded over validated Microsoft storage URLs and converted strictly in server memory with zero disk storage.

### Troubleshooting Microsoft Entra ID OAuth
* **`OAuth token exchange failed. Check Client ID, secret and Redirect URI.`:** If Microsoft sign-in succeeds and redirects back to Power Prompt before failing with this message, the **Tenant ID**, **Client ID**, and **Redirect URI** are already valid and the failure occurs on the server-to-server token exchange. The most common causes are pasting the **Secret ID** (UUID) instead of the **Value** column, or an expired client secret. Generate a new client secret in **Certificates & secrets**, copy its **Value**, paste it into **Client Secret** in **Operations > Organisation > Connectors**, click **Save**, and retry **Connect** from **Personal Space > Integrations**.

---

## 4. Native Google Drive Connector (BYOA with Google Cloud)

**Google Drive** connects directly to the Google Drive v3 API (`https://www.googleapis.com/drive/v3`) using your organisation's own Google Cloud OAuth Web client.

### Step-by-Step Setup in Google Cloud Console
1. Open **Google Cloud Console**, select or create a dedicated project, and enable the **Google Drive API**.
2. Configure **Google Auth Platform > Audience** (formerly **OAuth consent screen**):
   * **Google Workspace organisations (recommended):** Select **User Type: Internal**. Tokens persist without the 7-day expiry of *Testing* mode, and no external Google CASA Tier 2 verification is required. Note that `Internal` only allows Google accounts belonging to your Google Workspace domain.
   * **Organisations without Google Workspace or with external Google accounts:** Keep **User Type: External** in **Testing** mode (**never click *Publish App***, as `drive.readonly` is a Google Restricted Scope that triggers an annual CASA Tier 2 audit). Under **Audience > Test users**, click **Add users** and list every authorised Google email address (up to 100 accounts). In *Testing* mode, Google expires refresh tokens after **7 days**; users simply click **Reconnect** in **Personal Space > Integrations** when prompted.
3. Open **Credentials > Create Credentials > OAuth client ID**, select **Web application**, leave **Authorized JavaScript origins** empty, and add the exact **Authorized redirect URI** (`https://app.powerprompt.eu/api/v1/integrations/oauth/callback` for SaaS, or your On-Premise callback URL).
4. Under **Google Auth Platform > Data Access (Scopes)**, configure only the read-only scope `https://www.googleapis.com/auth/drive.readonly` (broad write scopes `drive`, `drive.file`, and `drive.appdata` are forbidden and rejected).
5. Copy the **Client ID** and **Client Secret**.
6. In Power Prompt (**Operations > Organisation > Connectors**), click **Create**, select **Google Drive**, paste your **Client ID** and **Client Secret**, and click **Save & connect my account** to verify the probe.

### Included Google Drive Operations
* **`search_files`**, **`list_folder_items`**, and **`read_document`** (all read-only, active immediately upon creation without manual tool sync).
* Google Docs, Sheets, and Slides are exported in memory to Office formats (subject to Google's `10 MB` native export limit); binary documents (`.pdf`, `.docx`, `.xlsx`, `.pptx`, `.txt`, `.md`, `.csv`) are extracted in memory up to `25 MB`.

### Troubleshooting Google Drive OAuth
* **`Error 403: access_denied` (project in dev/test stage):** Your Google Cloud OAuth app is in **External / Testing** mode and the Google account signing in is missing from **Google Auth Platform > Audience > Test users**. Add that exact email address under **Test users** (or switch the app to **Internal** if all users belong to the same Google Workspace domain), save, and retry **Connect**.
* **`Error 403: org_internal`:** Your OAuth app is set to **Internal** in Google Workspace, but the user signed in with a Google account outside that Workspace domain. Use a Workspace domain account, or use a dedicated **External / Testing** project with **Test users**.

---

## 5. Remote MCP Servers (`Streamable HTTP` and `SSE`)

Power Prompt supports remote **Model Context Protocol (MCP)** servers over **MCP Streamable HTTP** (recommended default) and **MCP via SSE**. Local command execution (`stdio://`) is strictly forbidden for security.

### Tool Discovery and Schema Drift Protection
1. After registering an MCP server, click **Test & Synchronise** (or **Connect my account & synchronise** for OAuth 2.1 MCP servers) to discover exposed tools via `tools/list`.
2. On initial synchronisation, operations marked read-only start active while write/mutating operations start **disabled by default** until reviewed in **Operations > Governance > Tools**.
3. Every operation stores a cryptographic `SHA-256` fingerprint of its input schema. If an upstream MCP server later alters an operation's schema or adds a new operation, Power Prompt flags **Schema drift** and blocks runtime execution of that operation until an Organisation Manager revalidates it in **Operations > Governance > Tools**.

### Dynamic Client Registration (DCR) and Vendor Notes
* **Open DCR providers (`Notion`, `Atlassian`, `Miro`, `monday.com`):** Support OAuth 2.1 Dynamic Client Registration automatically; no manual Client ID is needed unless you prefer a custom corporate OAuth app.
* **Manual OAuth app providers (`Asana`, `HubSpot`, `Slack`):** Marked with a **Client ID required** badge; register a corporate OAuth application with the provider using Power Prompt's Redirect URI and enter the **Client ID** (and **Client Secret** if required) in **Advanced settings**.
* **Canva and Figma MCP note:** Both Canva (`https://mcp.canva.com/mcp`) and Figma (`https://mcp.figma.com/mcp`) currently enforce closed vendor allowlists on public OAuth redirect URIs or DCR client registration (returning `Invalid redirect URI` or `HTTP 403 Forbidden` for non-partner domains in both SaaS and On-Premise deployments). Activation requires vendor partner onboarding or a vendor-authorised corporate OAuth `Client ID` / `Client Secret`.

---

## 6. Automation Connectors and Action Webhooks (`n8n`, `Power Automate`, Custom)

* **n8n (`MCP Streamable HTTP`):** Connect your organisation's n8n MCP server endpoint using `Bearer token`, `API Key Header`, or `No auth` (for confined private networks).
* **Microsoft Power Automate & Custom Action Webhooks (`Webhook POST`):** Trigger external HTTP `POST` JSON workflows from Agents, Skills, or BPMN System Tasks.

### Organisational Authentication Options
* **No auth:** Suitable for confined internal networks or signed SAS trigger URLs (query-string secrets such as `sig=...` are automatically masked in Governance views and error logs).
* **Bearer token:** Sends `Authorization: Bearer <secret>`.
* **API Key Header:** Sends a custom HTTP header (default `X-API-Key`).
* **HMAC-SHA256 Signature (`Webhook POST`):** Signs the UTF-8 request payload `{ connector, operation, arguments, context: { tenantId, workspaceId, runId } }` using `X-PowerPrompt-Timestamp` and `X-PowerPrompt-Signature: sha256=<hex>`.

### Visual Operation Builder and Safe Testing
* Define each webhook action with an **Operation Identifier**, description, read-only flag, and either **Visual Parameters** (`string`, `number`, `boolean`, `string[]`) or a **Raw JSON Schema**.
* Click **Test Reachability (`OPTIONS`)** for a side-effect-free connectivity check, or click **Send Test Payload (Dry-Run)** to send a test `POST` containing `{ "event": "powerprompt.ping", "dryRun": true }`.

---

## 7. Runtime Security and Autonomous Execution Rules

* **Anti-SSRF protection:** Outbound requests block loopback, private RFC 1918 ranges, cloud metadata endpoints, and open redirects.
* **DLP screening and untrusted output quarantine:** Every tool response is screened by active DLP/PII policies and wrapped as untrusted content before reaching the AI model or Execution Ledger.
* **Autonomous runs vs personal OAuth connectors:** Personal OAuth 2.1 connectors (`Microsoft 365`, `Google Drive`, user-authenticated MCP) work exclusively during interactive user sessions. Scheduled Cron processes and headless API keys are blocked (`HTTP 403`) on personal OAuth connectors so unattended jobs can never borrow a user's or approver's personal credentials. Use organisation-managed connectors (`n8n`, Action Webhooks, or organisational Bearer/API Key/HMAC servers) for unattended automation.
