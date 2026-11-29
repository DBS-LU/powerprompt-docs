---
title: "Power Chat and Document Converter"
description: "Using Tools > Power Chat for governed multi-model conversations, @Agents, /Prompts, #Knowledge, memory-only attachments, and Tools > Converter."
---

The **Tools** section of the left sidebar provides daily workspaces for interacting with authorised AI models and processing documents under organisational governance. This guide covers **Tools > Power Chat** and **Tools > Converter** (for **Tools > Builder**, see [Builder: Prompt & Skill Architect](/user-guide/prompt-lab/)).

---

## 1. Power Chat Overview

![Power Chat interface showing the active Team and Workspace context card, governance policy pill, and model selector](/images/v2/en/power-chat.png)

Open **Tools > Power Chat** to run governed conversations against the AI models authorised for your active team and workspace.

### Scope and Governance Panel
* **Active Team & Workspace context:** The unified **Context & Governance** card at the top of the right-hand column (above **New chat**) anchors the conversation to your active Team and Workspace. When your account has access to multiple teams or workspaces, click the top row (`Team · Workspace`) to switch context in one click; switching during an ongoing conversation starts a clean new chat in the target workspace to keep FinOps attribution and GDPR isolation airtight. Single-workspace accounts operate automatically in their assigned workspace without extra switcher controls. The active context determines which `/Prompts`, `@Agents`, `#Knowledge` bases, and AI provider keys are available by default. If you open a saved conversation belonging to a workspace you no longer have access to, the thread opens in read-only mode with a prompt to start a new chat in your active workspace.
* **Effective security policy:** Immediately below the context row (or as the sole line for single-workspace accounts), the read-only policy status displays the effective security policy currently governing the conversation (for example, *Standard*, *Strict*, or *Critical*). Switching context or attaching an `@Agent` automatically re-evaluates the effective policy by combining the organisation default policy, your team policies, and the agent's owner team policy (most restrictive rule wins per criterion).
* **Fail-closed protection:** If no active security policy is published for the organisation, sending messages is disabled until an Organisation Manager publishes one.

### Saved vs Ephemeral Conversation History
The right-hand column manages your conversation history (**New conversation**, search bar, **Pinned** threads, **Recent** threads, rename/delete icons, and **Clear my history**):
* **Strict separation:** A conversation is either saved in your history or completely ephemeral in browser memory. Switching the **Chat history** toggle on an active thread starts a fresh conversation in the selected mode.
* **Ephemeral enforcement:** If your effective security policy mandates ephemeral conversations, the history toggle is locked **OFF** and messages are never stored on the server.

---

## 2. Adding Context: `/Prompts`, `@Agents`, `#Knowledge`, and Attachments

Use the **`+`** menu in the composer or type trigger characters directly in the message box. When you have access to multiple workspaces, each picker includes an **Active context** / **All accessible** toggle (defaulting to **Active context**) so you can stay focused on the current workspace or browse across all authorised spaces:

| Trigger | Purpose | Ordering and Access Rules |
|---|---|---|
| **`/` (Prompts)** | Insert a published Prompt into the conversation. | Grouped into three deduplicated sections: **My Favourites**, **My Private Creations**, and **Team Catalogue**. If the prompt defines `{{variables}}`, inline fields appear above the composer. You remain free to choose any authorised model in the chat selector. |
| **`@` (Agents)** | Delegate the request to a published specialised Agent. | Grouped into **My Favourites**, **My Private Creations**, and **Team Catalogue**. Agents automatically apply their instructions, skills, tools, knowledge bases, and model lock (if locked). Skills are not invoked directly with `@`; they run through Agents, Processes, or the Skill editor test drawer. |
| **`#` (Knowledge)** | Attach one or more RAG knowledge bases to ground the answer. | Access checks enforce each knowledge base's classification level (restricted and confidential bases remain confined to members of their owning team). Sources used are displayed as citations below the assistant reply. |
| **`+ > Attach document`** | Extract text from up to `3` files per message (`15 MB` max per file, `100,000` extracted characters max per turn) via the memory-only document engine. | Accepted formats: `.pdf` (digital text), `.docx`, `.xlsx`, `.pptx`, `.odt`, `.rtf`, `.csv`, `.txt`, `.md`. Files are processed exclusively in RAM with zero server disk persistence. Scanned PDFs without a text layer are rejected cleanly. Extracted content stays available across follow-up turns in the same thread. |

---

## 3. Running Models, Actions, and Deliverables

### Model Selector and Cancellation
* Select an authorised model from the dropdown next to the **`+`** button. Only models covered by an active organisation or team API key appear.
* While a response is generating, click the **Stop** button to cancel the request immediately.

### Icon Actions on Messages
* **On your messages:** **Copy** the message text, or click **Save as Prompt** to create a draft Prompt directly in a selected workspace and category.
* **On assistant replies:**
  * **Copy Markdown:** Copies the raw Markdown response.
  * **Copy for Word / Outlook:** Copies formatted rich HTML preserving styled tables for direct pasting into Microsoft Word or Outlook.
  * **Open Deliverables Drawer:** Opens the side deliverables panel when structured outputs or generated files are attached, with direct download for `.md` or encrypted generated artefacts (`.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`, up to `25 MB`).
  * **Report an AI Issue:** Logs a compliance or quality concern for governance review.
* **Memory transparency:** When an invoked `@Agent` has personal memory enabled, a memory indicator under the reply lets you click **Inspect** to view, edit, pin, or delete stored personal memories.

---

## 4. Handling Security, HITL Approvals, and Connector Prompts

* **DLP & PII filtering:** Depending on your effective security policy, sensitive data (emails, phone numbers, IBANs, credit card numbers, social security numbers, or custom rules) is either automatically redacted before reaching the AI model or blocked. When a message is blocked, your typed text remains intact in the composer so you can edit and resend it.
* **Human-in-the-Loop (HITL) pause:** If an `@Agent` calls a write or external tool that requires human approval, **Power Chat** displays a suspension card with a direct link to **Operations > Executions > Approval Inbox**.
* **Personal connector authorisation prompt:** If an `@Agent` needs a delegated OAuth connector (such as SharePoint, Outlook, Google Drive, or an MCP server) that you have not connected yet or whose token has expired, your draft message is restored in the composer and a guidance card opens **Personal Space > Integrations** in a new tab so you can authenticate and re-run immediately.

---

## 5. Document Converter (`Tools > Converter`)

![Document Converter workspace converting office and PDF documents to clean Markdown in memory](/images/v2/en/converter.png)

Open **Tools > Converter** to convert office documents into clean GitHub-Flavored Markdown strictly in memory, without uploading files to external third-party converters.

### Supported Formats
`.docx` (Word), `.xlsx` (Excel sheets rendered as Markdown tables), `.pptx` (PowerPoint slide by slide), `.odt` (OpenDocument), `.rtf`, `.csv`, `.pdf` (digital text layer), `.md`, and `.txt`.

### How to Use Converter
1. Open **Tools > Converter**.
2. Drag and drop a supported file into the conversion area (or browse your device).
3. Review the extracted Markdown preview along with detected format, character count, file size, and extraction duration.
4. Use the action buttons to **Copy Markdown**, **Copy for Word / Outlook**, or **Download .md** directly in your browser.

> **Limits:** Maximum `15 MB` per file and `20` conversions per minute. Scanned PDF files without an embedded text layer cannot be converted without prior OCR and return a clear message indicating that no extractable text layer was detected.
