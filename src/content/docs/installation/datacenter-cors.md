---
title: "Datacenter CORS & Network Configuration"
description: "Strict CORS allowlists, browser extension pinning, and internal SSRF egress rules for On-Premise deployments."
---

This guide explains how to configure Cross-Origin Resource Sharing (**CORS**), browser extension allowlists, and outbound private network controls when deploying **Power Prompt Enterprise v2** inside a customer datacenter or private cloud.

---

## 1. Overview

When Power Prompt runs on corporate domains (for example `https://powerprompt.internal.company.com`), the Fastify backend validates browser `Origin` headers against an explicit allowlist to prevent CSRF and unauthorised cross-origin access, while enforcing built-in outbound SSRF protection.

> **Corporate FQDN Requirement:** Use a real internal corporate subdomain resolved via your private DNS or VPN (e.g. `https://powerprompt.internal.company.com`). Avoid raw IP addresses (`http://10.x.x.x`), plain HTTP, and `.local` suffixes, which are incompatible with `Secure` session cookies and rejected as `redirect_uri` by enterprise OAuth/OIDC providers.

---

## 2. Configuration Location

All domain, CORS, and network allowlist settings reside in a single environment file:
* **Docker Compose:** `/opt/powerprompt/.env` (`chmod 600`, owned by `root:root`)
* **Native Linux (systemd):** `/etc/powerprompt/backend.env` (`chmod 600`, owned by `root:powerprompt`)

---

## 3. Network & CORS Variables

| Variable | Description | Example | Required |
|---|---|---|---|
| `DEPLOYMENT_TOPOLOGY` | Declares On-Premise network topology for outbound SSRF controls | `ON_PREMISE` | **Yes** |
| `FRONTEND_URL` | Primary HTTPS URL of the web application | `https://powerprompt.internal.company.com` | **Yes** |
| `API_PUBLIC_URL` / `BACKEND_URL` | HTTPS base URL used for API and OAuth/SSO callbacks | `https://powerprompt.internal.company.com` | **Yes** |
| `ALLOWED_ORIGINS` | Comma-separated list of additional allowed corporate HTTPS origins | `https://powerprompt.internal.company.com,https://ai.company.com` | Recommended if multi-domain |
| `COOKIE_SECURE` | Enforces `Secure` flag on `HttpOnly` refresh cookies | `true` | **Yes** |
| `ALLOWED_EXTENSION_IDS` | **Strict allowlist** of permitted browser extension IDs (`chrome-extension://<id>`) | `abcdef1234567890abcdef1234567890` | Required if the browser extension is deployed |
| `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS` | Private RFC 1918 CIDRs permitted for **outbound** backend calls (local vLLM/Ollama, internal MCP servers, n8n; requires `DEPLOYMENT_TOPOLOGY=ON_PREMISE`) | `10.0.0.0/8,172.16.0.0/12,192.168.0.0/16` | Recommended On-Premise |

---

## 4. Production Security Behaviour

1. **No Wildcard Browser Extension Origin:** In production, all browser extensions are blocked by default when `ALLOWED_EXTENSION_IDS` is empty. When populated, Chromium extensions (`Chrome`, `Edge`, `Brave`, `Vivaldi`) must match an exact store identifier listed in `ALLOWED_EXTENSION_IDS`, while Firefox (`moz-extension://<uuid>`) and Safari (`safari-web-extension://<uuid>`) per-profile random UUID origins are validated against strict RFC-4122 UUID syntax.
2. **Outbound SSRF Protection:** By default, outbound backend calls block private IPv4/IPv6 ranges and cloud metadata endpoints (`169.254.169.254`). In On-Premise deployments, list only the specific internal subnets hosting your local LLM inference servers (`vLLM`/`Ollama`), internal MCP servers, or automation tools (`n8n`) inside `CONNECTOR_ALLOWED_CIDRS` and `MCP_ALLOWED_INTERNAL_CIDRS` with `DEPLOYMENT_TOPOLOGY=ON_PREMISE`.
3. **Server-to-Server Requests (No `Origin` Header):** Health probes (`/api/system/health`), monitoring scripts, and backend API clients sending no `Origin` header bypass browser CORS checks while remaining strictly subject to API key or token authentication.

---

## 5. Applying Changes

After editing your environment file, restart the backend service:

```bash
# Docker Compose
cd /opt/powerprompt && sudo docker compose restart backend

# Native Linux systemd
sudo systemctl restart powerprompt-backend
sudo journalctl -u powerprompt-backend -n 25 --no-pager
```
