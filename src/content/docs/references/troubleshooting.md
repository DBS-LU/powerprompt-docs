---
title: "Troubleshooting and Common Messages"
description: "Practical resolution matrix for frequent Power Prompt messages, governance blocks, connector states, file limits, and permission boundaries."
---

Use this reference matrix to diagnose common blocks, connector prompts, governance notices, and file limits, and to identify which role can resolve each situation.

---

## 1. Quick Resolution Matrix

| What You See | Probable Cause | Who Can Act | Resolution |
|---|---|---|---|
| **Personal connector connection required** (in Power Chat or Skill test drawer) | The `@Agent` or Skill invokes a delegated OAuth connector (Microsoft 365, Google Drive, or MCP) that is not linked to your account or whose token expired. | **User** | Click the card link (or open **Personal Space > Integrations**), connect or reconnect the account, then resubmit your preserved message. |
| Connector badge shows **Sync required** or **No enabled operations** | The connector was created in **Organisation > Connectors** but has not been synced yet, or no operation is enabled for your team. | **Organisation Manager** | Synchronise the connector in **Operations > Organisation > Connectors**, then enable the required operations and teams in **Operations > Governance > Tools**. |
| Connector badge shows **Revalidation required** | The remote connector's tool schema changed since the last governance approval. | **Organisation Manager** | Inspect the schema changes and revalidate the operations in **Operations > Governance > Tools**. |
| **Waiting for human approval** (execution paused) | An Agent, Skill, or BPMN Process called an action flagged as requiring Human-in-the-Loop (HITL) sign-off. | **Assigned Approver / Manager** | Open **Operations > Executions > Approval Inbox**, review the pending parameters, and click **Approve** or **Reject**. |
| **Message blocked by GDPR policy** (PII detected) | The active security policy runs in `BLOCK` mode and detected sensitive personal data or a custom DLP pattern. | **User** (edit) or **Organisation Manager** (policy review) | Edit the sensitive data directly in the composer (your draft text is preserved) and resend, or ask an Organisation Manager to review the rule in **Operations > Governance > DLP & PII Rules**. |
| **Chat unavailable (Governance policy not loaded)** | No published active security policy is available for the organisation (fail-closed safety protection). | **Organisation Manager** | Publish an active security policy in **Operations > Governance > Enterprise Policies**. |
| **No model available** in the model selector | No AI provider API key is active for your organisation/team, or no authorised model matches your active keys. | **Team / Organisation Manager** or **Platform Admin** | Register and test a BYOK key in **Operations > Organisation > API Keys**, and confirm matching models are enabled in **Administration > AI Models**. |
| **Quota or monthly budget exceeded** | The user, team, or system daily/monthly spend, token, or run limit was reached in **Hard Block** mode. | **Team / Organisation Manager** or **Platform Admin** | Review usage and adjust caps in **Operations > Usage & Costs > Quotas & Budgets** (or **Administration > Prompt Studio > Quota** for Builder limits). |
| **Scanned document contains no usable text layer** or **File too large** | The PDF is an image-only scan without embedded text (no built-in OCR), or the file exceeds the upload limit (`15 MB` in Power Chat and Converter). | **User** | Run OCR on the PDF before uploading, or split files to stay within `15 MB` per file (and up to `3` files per Power Chat turn). |
| **Cannot edit or delete a colleague's Prompt or shared asset** | Standard Users can manage their own Prompts and `Only Me` assets; editing or deleting teammates' published Prompts or shared Team assets requires a Manager role. | **Team / Organisation Manager** | Duplicate or copy the asset to create your own draft, or ask your Team Manager to update the shared asset. |
| **Direct `@Skill` invocation is not available in Power Chat** | Skills are stateless procedures executed through an `@Agent`, a BPMN Process, or the Skill editor test drawer. | **User** | Open the Skill in **Assets > Skills** and use **Test Skill**, or attach the Skill to an **AI Agent** and invoke `@Agent` in **Power Chat**. |
| **Headless API or scheduled Process run rejected on a personal OAuth connector** | Connectors bound to individual user OAuth accounts (Microsoft 365, Google Drive, personal MCP) are intentionally blocked on autonomous runs to prevent unauthorised delegation. | **Organisation Manager** | Run the Agent/Process interactively under a signed-in user, or switch the autonomous step to an organisation-level connector (Webhook or organisation-key MCP). |
| **Administrators locked out after enabling Enforce SSO** | The corporate Identity Provider is unreachable or misconfigured while **Enforce SSO** is active. | **Break-Glass Organisation Manager** or **Platform Admin** | Sign in via the designated **Break-Glass** account (with mandatory TOTP MFA) and trigger the emergency **Disable Enforce SSO** circuit breaker in **Operations > Governance** (see [Enterprise Identity, SSO & SCIM](/admin-guide/identity-and-sso/)). |

---

## 2. Operational Limits Reference

Keeping these platform limits in mind avoids unexpected rejections:

| Area | Limit / Expected Behaviour |
|---|---|
| **Power Chat attachments** | Up to `3` files per message, `15 MB` max per file, `100,000` extracted characters max per turn, processed strictly in RAM (digital text PDFs only; no built-in OCR). |
| **Document Converter (`Tools > Converter`)** | `15 MB` max per file, `20` conversions per minute, processed strictly in RAM (`.docx`, `.xlsx`, `.pptx`, `.odt`, `.rtf`, `.csv`, `.pdf` with text layer, `.md`, `.txt`). |
| **Generated Deliverables** | Encrypted download of generated files (`.docx`, `.xlsx`, `.pptx`, `.png`, `.svg`) up to `25 MB`. |
| **Knowledge Base text snippets** | Up to `60,000` characters per Markdown note or rule snippet. |
| **Prompt tags** | Up to `4` distinct standardised tags per Prompt. |
| **External Connector boundaries** | Microsoft 365 Outlook creates drafts and events without external attendees (no direct email sending); SharePoint and Google Drive connectors are read-only (no file upload); remote MCP over HTTPS only (no local `stdio://`). |

---

## 3. Who to Contact Inside Your Organisation

* **Team Manager:** Workspace access, team membership, team API keys, team budgets, and shared team assets.
* **Organisation Manager:** Security policies, DLP rules, connectors (Microsoft 365, Google Drive, MCP, Webhooks), HITL approvals, seat quotas, and GDPR requests.
* **Platform Administrator:** Authorised AI model allowlist, provider gateways, System Models, SSO/SCIM identity configuration, and On-Premise infrastructure.
