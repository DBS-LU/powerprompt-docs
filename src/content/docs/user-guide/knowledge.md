---
title: "Knowledge Bases and RAG Query Lab"
description: "Creating governed document collections, internal notes, and federated connector knowledge bases, and testing hybrid RAG retrieval in Test & Query Lab."
---

**Assets > Knowledge** manages governed Retrieval-Augmented Generation (RAG) bases used to ground AI answers in verified internal documentation. Knowledge Bases can be attached directly in [Power Chat](/user-guide/power-chat/) using `#Knowledge`, bound to [Skills](/user-guide/skills/) and [AI Agents](/user-guide/agents/), and audited in the built-in **Test & Query Lab**.

---

## 1. Navigating Knowledge (`Assets > Knowledge`)

![Knowledge catalogue listing indexed document collections with visibility scope, version, and publication status](/images/v2/en/knowledge-catalog.png)

The top pill bar provides two workspaces:
1. **Knowledge:** Unified catalogue of all Knowledge Bases accessible within your scope.
2. **Test & Query Lab:** Interactive retrieval diagnostics, prompt injection preview, and grounded AI answer simulator.

### Catalogue Toolbar and Actions
* **Toolbar:** Search bar, **Team** and **Workspace** selectors, compact **Filters** popover (**Visibility**: `Only Me`, `Team`, `Entire Organisation`; **Status**: `Published`, `Draft`, `Archived`; **Type**: `Document Collection`, `Internal Note & Rule`), and **Create**.
* **Table columns:** **Name**, **Type**, **Visibility**, **Version**, **Status**, **Updated**, and **Actions**:
  * **Test (`▶`):** Opens **Test & Query Lab** with this Knowledge Base pre-selected.
  * **Edit:** Opens the full-screen Knowledge Base editor.
  * **Duplicate:** Clones the base configuration into a chosen workspace.
  * **Delete:** Opens the confirmation dialog (typing `DELETE` is required for shared published bases).

---

## 2. Source Types and Document Ingestion

Click **Create** to build a new Knowledge Base. After setting **Classification** (`Team`, `Workspace`, and visibility `Only Me`, `Team`, or `Entire Organisation`) and entering **Title** and **Description**, choose one of three source types (locked after creation):

### 2.1 Document Collection
Upload business files extracted strictly in server memory (RAM-only) with zero disk storage of original binaries.
* **Supported formats:** `.pdf` (digital text layer), `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.csv`, `.html`. File headers are validated automatically; scanned PDFs without an extractable text layer are rejected cleanly.
* **Heading- and table-aware chunking presets:**

| Preset | Chunk Size | Overlap | Recommended Content |
|---|---|---|---|
| **Compact** | `256` tokens | `32` tokens | FAQs, glossaries, short reference sheets. |
| **Standard (default)** | `512` tokens | `64` tokens | SOPs, internal policies, contracts, user manuals. |
| **Large Context** | `1024` tokens | `128` tokens | Long technical documentation and multi-page analyses. |
| **Custom** | User-defined | User-defined | Specialised corpora requiring custom chunk boundaries. |

* **Indexed documents table:** Lists each uploaded file with **Name**, **Size**, **Chunks**, **Tokens**, **Status**, and two actions:
  * **Document & Chunk Inspector (eye icon):** Inspect the extracted Markdown structure and browse every numbered chunk with its exact token and character count.
  * **Remove (trash icon):** Removes the document from the active draft without altering the currently published version until you publish.

### 2.2 Internal Note & Rule (Governed Snippet)
Write concise internal rules, glossaries, standard clauses, or reference procedures directly in the built-in Markdown editor (up to `60,000` characters, with **Write** and **Preview** tabs and quick structural insertion helpers).

### 2.3 External Connector (Federated Search)
Query an external corporate repository in real time without duplicating documents into Power Prompt storage:
* Select an active, ready external connector (such as Microsoft SharePoint, Google Drive, Confluence, or Notion) registered in **Operations > Organisation > Connectors** and approved in **Operations > Governance > Tools**.
* Choose a **read-only** search operation exposed by that connector.
* Optionally specify a JSON scope filter (for example a specific site, folder, or space) and a **Default Top-K** value. Authors never handle raw API keys or credentials.

---

## 3. Hybrid Search, Visibility, and Security Controls

### Hybrid Retrieval (Vector + Keyword RRF)
For **Document Collections** and **Internal Notes**, Power Prompt combines two retrieval methods natively:
* **Semantic vector search:** Matches conceptual meaning even when wording differs from the source document.
* **Exact keyword search:** Matches literal identifiers, article numbers (`Art. 14`), procedure codes (`SOP-HR-04`), and product references.
* **Reciprocal Rank Fusion (RRF):** Merges both rankings to surface the most accurate chunks for both natural-language questions and exact lookups.

### Visibility Enforcement and Runtime Protection
* **3 visibility levels:** **Only Me**, **Team** (owning team and explicitly shared teams), and **Entire Organisation** are enforced identically during authoring and at runtime execution.
* **Mandatory security pipeline:** Every retrieved chunk passes through anti-prompt-injection untrusted-content framing and the caller's effective DLP/PII policy (`Redact` or `Block`) before reaching an AI model. Each retrieved chunk (base version, document title, chunk index, relevance score) is recorded in the Execution Ledger and displayed as source citations in **Power Chat**.

---

## 4. Versioning, Direct-Edit & Auto-Draft, and Safe Deletion

Knowledge Bases follow the **Direct-Edit & Auto-Draft** model (see [Versioning & Auto-Draft](/user-guide/versioning-and-history/)):
* **Zero vector duplication on drafts:** Editing a published Knowledge Base (or uploading/removing documents) creates a single active draft (`1.1`) storing an updated document manifest. Existing vectors for `1.0` are never duplicated, and live Agents, Skills, and Power Chat sessions continue querying `1.0` undisturbed until `1.1` (or `2.0`) is published.
* **Automatic propagation:** As soon as a new version is published, all linked Agents and Skills automatically consume the updated version on their next run (`Latest Published` resolution), and vectors belonging to removed documents are purged automatically.
* **Compare & Comments:** Use **Compare** in the right-hand card to inspect `Side-by-side` or `Visual diff` changes between versions (document lists, snippets, description, release notes, author, and date), and use **Comments** for version-scoped review discussions.

> **Note:** There is no **Run** button inside the Knowledge Base editor. To test retrieval quality or simulate answers, open the **Test & Query Lab** tab (or click the `▶` action icon on the Knowledge Base row in the catalogue).

### Pre-Publication Checks and Smart Delete
* **Publication requirements:** Title, Description, Team, Workspace, and valid content (at least one indexed document for a Document Collection, non-empty Markdown for an Internal Note, or a configured read-only operation for an External Connector).
* **Dependency guard & GDPR vector cleanup:** Deletion is blocked if any active Agent or Skill still links to the Knowledge Base. When a Knowledge Base with prior execution history is deleted, Power Prompt archives it logically to preserve ledger references while physically deleting all stored document vectors.

---

## 5. Testing Retrieval in `Test & Query Lab`

![Knowledge Test & Query Lab displaying Hybrid search settings, vector and keyword scores, and DLP clean status](/images/v2/en/knowledge-query-lab.png)

Open **Assets > Knowledge > Test & Query Lab** to verify retrieval quality before rolling out a Knowledge Base to Agents or teams.

### Left Panel: Query Configuration
1. **Knowledge Base selector:** Select one or multiple accessible Knowledge Bases (displays visibility and source type badges).
2. **Query box:** Type a natural-language question or exact reference code, or pick a quick sample query.
3. **Search strategy parameters:**
   * **Search mode:** **Hybrid Search (Vector + Keyword RRF)** (default), **Semantic Vector Search**, or **Exact Keyword Match**.
   * **Top-K:** Number of chunks to retrieve (`3`, `5` default, `10`, or `15`).
   * **Minimum score threshold:** Slider from `0.00` to `0.95` (default `0.35`).
   * **Draft preview (optional):** Test unpublished draft edits before publishing them to production.
   * **Active DLP / PII inspection:** Enabled by default to preview real team redaction or blocking behaviour.
4. Click **Run Retrieval Test**.

### Right Panel: Diagnostics and Grounded Answer Simulation
A telemetry bar summarises **Matched chunks**, **Search latency**, **Estimated context tokens**, **DLP/PII status**, and **Strategy**, above three diagnostic tabs:

| Tab | Purpose |
|---|---|
| **Retrieved Chunks & Scores** | Displays ranked cards (`#1`, `#2`, `#3`...) with relevance score (semantic and keyword breakdown on hover), full lineage (Knowledge Base, visibility, document/source, chunk index and token count), highlighted matches, and visible DLP redactions (`[REDACTED_EMAIL]`, `[REDACTED_IBAN]`). |
| **LLM Injection Preview** | Displays the exact framed `<untrusted_document_content>` payload transmitted to the AI model at runtime. |
| **Grounded AI Answer** | Choose any authorised AI model and click **Generate Grounded Answer** to run a live LLM test grounded strictly on the retrieved chunks, with clickable inline `[Source #1]`, `[Source #2]` citations. |
