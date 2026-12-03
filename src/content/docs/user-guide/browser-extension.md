---
title: "Browser Extension and Microsoft 365 Add-in"
description: "Installing and using the Power Prompt browser extension and the Microsoft 365 Add-in from Personal Space > Extensions."
---

Power Prompt extends your governed prompt library outside the web application through two companion clients accessible from **Personal Space > Extensions**: the **Browser Extension** and the **Microsoft 365 Add-in**.

---

## 1. Installing Extensions

1. Sign in to your Power Prompt instance.
2. Open **Personal Space** from the bottom-left corner of the sidebar and select the **Extensions** tab.
3. Select the installation card for your browser or Microsoft 365 suite and follow the installation instructions.
4. Pin the Power Prompt icon to your browser toolbar for one-click access.

---

## 2. Browser Extension

### Supported Browsers
* **Google Chrome**
* **Microsoft Edge**
* **Mozilla Firefox**
* **Apple Safari** *(coming soon)*
* **Brave** and **Vivaldi** *(via the Chrome Web Store)*

### Core Capabilities
* **Flexible sign-in:** Sign in with email and password (with MFA/TOTP and recovery codes), Google, Microsoft, or **Enterprise SSO**, or sync automatically from your active Power Prompt web session.
* **Workspace selector:** Switch between authorised workspaces directly from the extension panel.
* **Search and filters:** Filter prompts by keyword, **All**, **Favourites**, **Drafts**, or **Category**.
* **Dynamic variables:** When a selected prompt contains `{{variables}}`, fill in the parameter values directly inside the extension before inserting or copying.
* **One-click insertion, copy, or share:** Insert the resolved prompt into the active input field of supported web AI tools (such as ChatGPT, Claude, Gemini, Copilot, Mistral, or Perplexity), copy it to your clipboard, or copy its direct Power Prompt link.
* **Quick draft creation:** Create and save a new draft prompt without leaving your current tab, or jump directly to the full web editor.

### Security Behaviour
* The extension authenticates against your Power Prompt instance using your session credentials and respects your organisation's RBAC boundaries.
* It accesses only published prompts and your own drafts within your authorised workspaces; it does not scrape or log third-party chat histories.
* In On-Premise deployments, administrators authorise allowed extension identifiers via deployment configuration (see the [On-Premise Deployment Guide](/installation/on-premise/)).

---

## 3. Microsoft 365 Add-in

The **Microsoft 365 Add-in** brings your authorised prompts directly into desktop and web Office applications:
* **Microsoft Word:** Drafting, rewriting, and analysing clauses or documents directly from the Word ribbon.
* **Microsoft Excel:** Formula assistance, tabular interpretation, and structured data analysis.
* **Microsoft PowerPoint:** Slide outline generation and narrative refinement.
* **Microsoft Outlook:** Drafting and refining professional replies and client correspondence.

Like the browser extension, every execution triggered through the Microsoft 365 Add-in is governed by your organisation's active security policies and accounted for in **Operations > Usage & Costs**.
