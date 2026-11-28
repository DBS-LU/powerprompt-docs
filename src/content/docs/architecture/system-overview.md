---
title: "System Architecture Overview"
description: "High-level overview of Power Prompt components, multi-tenant isolation, memory-only document processing, governance pipelines, and deployment models."
---

This document describes the high-level architecture of Power Prompt, its modular runtime components, its multi-tenant isolation guarantees, and its supported deployment topologies.

---

## 1. Core Technology Stack

Power Prompt separates its user interface, API and governance engine, and relational/vector persistence into distinct, container-ready layers:

| Layer | Technology | Role |
|---|---|---|
| **Web Application (Frontend)** | **Next.js 16** (static export), **React 19**, TypeScript | Pre-compiled static web interface served behind Nginx with strict Content Security Policy (CSP) headers and zero runtime server-side rendering exposure. |
| **API & Runtime Engine (Backend)** | **Node.js 24 LTS**, **Fastify 5**, TypeScript | REST API, multi-LLM gateway, policy enforcement and DLP/PII inspection, agentic runtime, BPMN 2.0 workflow engine, OAuth 2.0/2.1 connector runtime, and immutable audit trail. |
| **Database & Vector Search** | **PostgreSQL 17** with **pgvector** | ACID relational storage, logical tenant isolation, hybrid RAG search (vector similarity + full-text keyword ranking), encrypted artifact vault, and append-only audit partitions. |
| **Document Extraction Engine** | Built-in memory-only document parser (**Anydoc**) | Extracts text and tables from PDF, Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), HTML, CSV, and Markdown strictly in RAM with zero temporary disk storage and no external object storage (no S3/MinIO required). |
| **Isolated Computation Sandbox** | Ephemeral isolated worker runtime | Executes deterministic financial and statistical calculations without network access, filesystem access, or shared memory, enforced by strict memory (`64 MB`) and CPU (`1,000 ms`) ceilings. |
| **Client Extensions** | Browser Extension (MV3) & Microsoft 365 Add-in | In-workflow access to authorised prompts and assets across major browsers and Word, Excel, PowerPoint, and Outlook. |

---

## 2. Conceptual Data Flow

Every interactive request, agent loop, BPMN step, or external API call passes through the same authentication, access-control, policy-enforcement, and audit pipeline:

```mermaid
graph TD
    ClientWeb["Web Interface (Static SPA)"]
    ClientExt["Browser Extension & M365 Add-in"]
    ClientAPI["External Integrations (REST API / Triggers)"]

    Proxy["Hardened Reverse Proxy (TLS 1.3 / CSP / HSTS)"]
    API["API & Access Control (JWT / SSO / RBAC / Rate Limit)"]
    Policy["Governance & DLP/PII Enforcement Gateway"]
    Runtime["Execution Runtime (Chat, Skills, Agents, BPMN 2.0)"]
    Anydoc["In-Memory Document Extraction (RAM Only)"]

    DB[("PostgreSQL 17 + pgvector (Assets, RAG, Encrypted Vault, Audit Trail)")]
    LLM["Authorised AI Gateways (Cloud EU / Local Ollama & vLLM)"]
    Connectors["External Connectors (OAuth 2.0/2.1 M365, Google Drive, MCP, Webhooks)"]

    ClientWeb --> Proxy
    ClientExt --> Proxy
    ClientAPI --> Proxy
    Proxy --> API
    API --> Policy
    Policy --> Runtime
    Runtime --> Anydoc
    Runtime <--> DB
    Runtime --> LLM
    Runtime --> Connectors
```

### Execution Pipeline Guarantees

1. **Pre-execution inspection:** Incoming prompts, uploaded document excerpts, and RAG passages are evaluated against the organisation's effective security policy (combining organisation defaults and team rules using a *Most Restrictive Wins* model) and inspected by the DLP/PII engine before any data leaves the platform.
2. **Untrusted content isolation:** Content retrieved from uploaded documents, RAG knowledge bases, or external connectors is isolated in dedicated untrusted-data boundaries to mitigate indirect prompt injection.
3. **Human-in-the-Loop (HITL) checkpoints:** Sensitive tool actions or BPMN Human Tasks suspend execution safely, persist state, and wait for explicit human approval before resuming.
4. **Encrypted generated deliverables:** Files produced by native tools (Word, Excel, PowerPoint, charts, up to `25 MB`) are encrypted with tenant-scoped `AES-256-GCM` keys inside PostgreSQL and served exclusively to authorised callers.
5. **Immutable audit and FinOps accounting:** Execution traces, policy hashes, model provenance, token usage, and EUR costs are recorded in an append-only ledger alongside a cryptographically chained and signed security audit log.

---

## 3. Multi-Tenant Isolation Model

Power Prompt enforces strict logical isolation across organisations:

* **Strict `1 Account = 1 Organisation` invariant:** Every active user account belongs to exactly one organisation, eliminating cross-tenant permission ambiguity.
* **Tenant-derived encryption:** Organisation secrets (AI provider keys, MFA secrets, OAuth 2.0/2.1 tokens, and generated artefacts) are encrypted using `AES-256-GCM` with keys derived via `HKDF-SHA256` per tenant (and per user/connector context for delegated OAuth tokens).
* **Hierarchical access containment:** Access to workspaces, assets, budgets, and API keys is scoped strictly through the `Organisation -> Team -> Workspace` hierarchy and verified server-side on every request.
* **Delegated OAuth isolation:** Personal OAuth tokens are bound to the individual initiating user and are strictly blocked (`HTTP 403`) on autonomous background executions (scheduled triggers or headless API calls) to prevent unauthorised privilege delegation.

---

## 4. Deployment Models

Power Prompt supports two production deployment architectures sharing the same codebase and security controls:

* **Managed European SaaS (`app.powerprompt.eu`):** Hosted in European data centres with high-availability PostgreSQL replication, encrypted backups, and strict network segmentation.
* **Self-Hosted On-Premise / Private Cloud:** Deployed inside the customer's datacentre or sovereign private cloud via Docker Compose or Linux hosts, supporting private HTTPS reverse proxies, corporate SSO/SCIM, and local AI inference gateways (**Ollama**, **vLLM**, private **Azure OpenAI**). See the [On-Premise Deployment Guide](/installation/on-premise/) for complete installation procedures.
