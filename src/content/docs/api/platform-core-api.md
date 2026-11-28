---
title: "Platform Integration API"
description: "REST API endpoints for headless execution of governed assets, run status retrieval, telemetry ingestion, and health monitoring."
---

Power Prompt exposes HTTPS REST endpoints allowing enterprise applications, internal scripts, and workflow orchestrators (such as **n8n** or **Microsoft Power Automate**) to trigger published assets under full organisational governance, inspect execution results, and report external telemetry.

All integration calls require **HTTPS** and use **JSON** payloads.

---

## 1. Authentication and Key Scope

Headless runtime execution uses an **Organisation or Team Runtime API Key** created by an **Organisation Manager**, **Team Manager**, or **Platform Administrator** from **Operations > Organisation > API Keys** (or monitored under **Operations > Usage & Costs > API Keys**).

Supply the key in the HTTP request header:

```http
X-API-Key: pp_live_your_runtime_api_key
```

*(Alternatively, `Authorization: Bearer <key>` is accepted on the external runtime endpoints.)*

> [!IMPORTANT]
> **Security rules for integration keys:**
> * Never embed API keys in browser scripts, frontend bundles, or source repositories.
> * Store keys in a server-side secret manager or protected environment file.
> * Every key is strictly scoped to its parent organisation and, when configured, to a specific team and workspace.
> * **Delegated personal connectors (`HTTP 403`):** Connectors using personal OAuth 2.0/2.1 user accounts (such as personal SharePoint, Outlook, or Google Drive connections) are intentionally blocked on headless API runs to prevent unauthorised delegation (*Confused Deputy* protection).

---

## 2. Executing a Governed Asset (Headless Run)

Triggers a published governed asset (**Prompt**, **Skill**, **Agent**, or **Process**) with structured input parameters. The execution automatically enforces the organisation's effective security policy, DLP/PII rules, quotas, and model governance.

### Request

* **Method:** `POST`
* **Path:** `/api/v1/external/runs`
* **Headers:**
  * `Content-Type: application/json`
  * `X-API-Key: pp_live_...`

```json
{
  "assetId": "8f4d92a1-3b7c-4e8a-9f12-0a1b2c3d4e5f",
  "inputPayload": {
    "client_name": "Acme Corporation",
    "document_type": "Service Level Agreement",
    "notes": "Annual renewal review."
  },
  "modelId": "optional-authorised-model-id",
  "correlationId": "erp-order-2026-0412"
}
```

#### Request Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `assetId` | String (UUID) | Conditional | Unique identifier of the published asset to run (provide either `assetId` or `assetSlug`). |
| `assetSlug` | String | Conditional | Canonical slug of the published asset within the key's scope (alternative to `assetId`). |
| `inputPayload` | Object | No | Key-value input parameters passed to the asset (`inputs` is also accepted as an alias). |
| `modelId` | String (UUID) | No | Optional authorised model identifier; ignored if the asset has a locked model. |
| `correlationId` | String | No | Optional external correlation identifier propagated across the execution trace and audit certificate. |

### Response (`201 Created`)

```json
{
  "success": true,
  "data": {
    "runId": "run_5a6b7c8d-9e0f-1a2b-3c4d-5e6f7a8b9c0d",
    "status": "COMPLETED",
    "output": {
      "summary": "Governed execution output returned by the asset..."
    },
    "metrics": {
      "tokensIn": 640,
      "tokensOut": 280,
      "costEur": 0.0042,
      "durationMs": 1840
    }
  }
}
```

If an executed asset reaches a Human-in-the-Loop (HITL) approval gate, the run pauses in `WAITING_FOR_APPROVAL` and appears in **Operations > Executions > Approval Inbox** for authorised reviewers.

---

## 3. Retrieving Run Status and Trace

Fetches the current status, step timeline, and final output of a headless execution started within the API key's scope.

* **Method:** `GET`
* **Path:** `/api/v1/external/runs/:runId`
* **Headers:** `X-API-Key: pp_live_...`
* **Response (`200 OK`):** Returns the structured execution trace and status for the requested run. Access to private **Power Chat** sessions or runs belonging to another team is strictly denied (`HTTP 403` / `404`).

---

## 4. Reporting External Execution Telemetry (PPAEP)

Organisations running governed assets inside external orchestrators can submit standardised execution telemetry events so that costs, audit trails, and governance metrics remain consolidated in **Operations > Executions > Execution Ledger**:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/telemetry/events` | `POST` | Ingest a single canonical execution event envelope (supports `Idempotency-Key` header, returns `202 Accepted`). |
| `/api/v1/telemetry/events/batch` | `POST` | Ingest a batch of up to `100` canonical event envelopes in one request. |

Authentication accepts either a configured machine token (`X-Telemetry-Token`) or an authenticated Bearer session token.

---

## 5. Health Check Endpoint (Monitoring & Load Balancers)

For uptime probes, reverse proxies, and On-Premise container health checks:

* **Method:** `GET`
* **Path:** `/api/system/health`
* **Authentication:** Public (returns service readiness status without exposing secrets or tenant data).

---

## 6. HTTP Status Codes and Rate Limits

| Status Code | Meaning | Typical Cause |
|---|---|---|
| `400 Bad Request` | Validation error | Malformed JSON body or missing required input parameter. |
| `401 Unauthorized` | Authentication failed | Missing, revoked, expired, or invalid `X-API-Key`. |
| `403 Forbidden` | Access denied | API key outside target team scope, attempt to read private chat runs, or attempt to invoke a personal OAuth connector autonomously. |
| `404 Not Found` | Resource not found | Target asset or run identifier does not exist in the key's organisation. |
| `429 Too Many Requests` | Rate limit or quota exceeded | Per-minute runtime rate limit (`20` runs/minute by default) or monthly team/user FinOps budget hard block reached. |
| `502 / 504 Gateway Error` | Upstream AI provider failure | External model provider timeout or temporary unavailability. |

For transient `429` or `503` responses, implement exponential backoff with jitter and validate required input fields before dispatching requests.
