---
title: "Enterprise Identity, SSO and SCIM"
description: "Configuring per-organisation OIDC and SAML 2.0 Single Sign-On, JIT and SCIM v2.0 directory provisioning, Group Mapping, Enforce SSO, and Break-Glass emergency access in Administration > System Setup > Identity & SSO."
---

**Administration > System Setup > Identity & SSO** enables Platform Administrators to connect any eligible **Team** or **Enterprise** organisation (SaaS or On-Premise) to a corporate Identity Provider (**Microsoft Entra ID**, **Okta**, **Keycloak**, **Ping Identity**, or **ADFS**).

---

## 1. Architecture and Separation of Three IAM Pillars

Select a single target organisation from the top dropdown before configuring identity settings. Global *All* scope, the platform system organisation, demo sandboxes, and solo **Pro** accounts are excluded by design so each organisation's federation keys, verified domains, and SCIM bearer tokens remain strictly isolated (`HKDF-SHA256` + `AES-256-GCM` per tenant).

The screen separates identity governance into **three independent cards**:

| Card | IAM Pillar | Configuration Scope |
|---|---|---|
| **1. Enterprise Authentication (SSO & Break-Glass)** | **Authentication** | Local login vs **OIDC** or **SAML 2.0** federation, verified email domains, sandbox SSO test, **Break-Glass Administrator** designation, and **Enforce SSO**. |
| **2. Account Lifecycle Provisioning** | **Provisioning** | Three combinable entry modes: **Manual email invitations**, **Just-in-Time (JIT)** on SSO login, and **SCIM v2.0 Push Provisioning**. |
| **3. Group Mapping** | **Authorization** | Mapping corporate directory groups to Power Prompt roles (`Org Manager`, `Team Manager`, `User`) and target teams/workspaces. |

### Four Standard Deployment Scenarios

| Scenario | Card 1 (Authentication) | Card 2 (Provisioning) | Card 3 (Group Mapping) |
|---|---|---|---|
| **A. Autonomous Team (Default)** | Local authentication (`Enforce SSO = OFF`) | Manual invitations `ON`, JIT `OFF`, SCIM `OFF` | None (manual assignments) |
| **B. Gradual Hybrid Transition** | SSO (`OIDC` or `SAML 2.0`), `Enforce SSO = OFF` | Manual invitations `ON`, JIT `ON`, SCIM `OFF` | Optional via SSO `groups` claim |
| **C. Enterprise SSO + Strict JIT** | SSO (`OIDC` or `SAML 2.0`), Break-Glass set, `Enforce SSO = ON` | Manual invitations `OFF` (or `ON` for B2B guests), JIT `ON`, SCIM `OFF` | Active via IdP `groups` claim |
| **D. Regulated Enterprise (NIS2 / DORA)** | SSO (`OIDC` or `SAML 2.0`), Break-Glass set, `Enforce SSO = ON` | Manual invitations `OFF`, **SCIM v2.0 `ON`** | Active via `SCIM /Groups` (real-time joiner/mover/leaver sync) |

---

## 2. Card 1: Enterprise Authentication (`OIDC` and `SAML 2.0`)

![Administration > System Setup > Identity & SSO configuration screen showing authentication protocols, verified domains, and Break-Glass controls](/images/v2/en/admin-identity-sso.png)

Switch authentication mode to **Single Sign-On Federation** and choose your protocol:

### Option A: OpenID Connect (`OIDC`, Recommended)
Power Prompt enforces **Authorization Code + PKCE (`S256`) + `nonce`**, local JWKS signature verification, anti-SSRF metadata fetching, and verified email checks:
* **Redirect URI (Web callback) to register in your IdP:**
  ```text
  https://<your-powerprompt-domain>/api/v1/auth/sso/oidc/callback
  ```
* **Fields to configure in Power Prompt:**
  * **Issuer URL:** IdP issuer root without `/.well-known/openid-configuration` (for example `https://login.microsoftonline.com/<ENTRA_TENANT_ID>/v2.0`, `https://<domain>.okta.com`, or `https://<sso-host>/realms/<realm>`).
  * **Client ID** and **Client Secret** (encrypted at rest; never displayed again once saved; leave blank on subsequent edits to keep the existing secret).
  * **Scopes:** Default `openid profile email` (append `groups` if required by your IdP).
  * **Groups Claim:** Token claim carrying group IDs (default `groups`).
  * **Default Team & Default Role:** Fallback team and role (`User`) applied during JIT creation when no Group Mapping rule matches.

### Option B: `SAML 2.0` (`SP-Initiated` Only)
Power Prompt acts as Service Provider (`SP`), requires **XML-DSig signed assertions**, defends against XSW and XXE attacks, enforces atomic assertion replay protection, and strictly rejects unsolicited `IdP-initiated` logins to prevent Login CSRF:
* **Copy these two read-only SP values into your IdP:**
  * **SP Entity ID (Audience URI):** `urn:powerprompt:sp:<TENANT_ID>`
  * **ACS URL (Reply URL):** `https://<your-powerprompt-domain>/api/v1/auth/sso/saml/acs`
* **Enter these IdP values in Power Prompt:** **IdP Entity ID / Issuer**, **IdP SSO Login URL**, **X.509 Signing Certificate (PEM)**, and **SAML Groups Attribute** (on Entra ID: `http://schemas.microsoft.com/ws/2008/06/identity/claims/groups`; on Okta/Keycloak: `groups`).

### Verified Email Domains and Sandbox Test (`Test SSO Configuration`)
* **Verified Email Domains:** Register corporate domains (for example `corp-example.eu`) so users entering their email on the login page are routed straight to their organisation's IdP. Each domain can belong to only one organisation, and public consumer webmail domains (`gmail.com`, `outlook.com`, `yahoo.com`, `icloud.com`, `proton.me`, etc.) are rejected.
* **Sandbox Test (`Test SSO Configuration`):** Save Card 1 with `Enforce SSO` still **OFF**, then click **Test SSO Configuration**. Power Prompt runs the full OIDC or SAML handshake using an isolated 5-minute test ticket, validates cryptographic signatures, and displays decoded `sub`/`NameID`, email, name, and raw `groups` identifiers directly in the admin console without creating or altering any user account or affecting your administrator session.

---

## 3. `Enforce SSO` and Break-Glass Emergency Access (NIS2 / DORA)

Enabling **Enforce SSO** blocks all local passwords, social sign-in buttons, password resets, and unmatched Office add-in logins for the organisation and immediately invalidates existing user tokens.

### Mandatory Break-Glass Prerequisite
To prevent complete administrative lockout during an IdP outage or expired SAML certificate, Power Prompt blocks enabling **Enforce SSO** until at least **one active Organisation Manager** in the organisation meets all three conditions:
1. Active account with the **Organisation Manager** role in that organisation.
2. Local password configured.
3. **TOTP Multi-Factor Authentication (MFA)** enabled in **Personal Space > Security**.

While `Enforce SSO` is active, the last active **Break-Glass Administrator** cannot be deleted, demoted, suspended, or have MFA disabled.

### Emergency Recovery Protocol
* Break-Glass sign-in uses the dedicated emergency access procedure documented in your enterprise onboarding package.
* Requires local password plus a strict 6-digit **TOTP MFA** code (backup codes are disabled; anti-replay protection and per-IP/organisation rate limiting of 5 attempts per 15 minutes apply).
* Issues a **30-minute non-renewable session** (no refresh cookie) and logs a fail-closed **`CRITICAL`** event in **Operations > Governance > Security Audit Log**.
* Inside that emergency session, the Break-Glass Organisation Manager sees a dedicated emergency banner in **Operations > Governance** allowing them to temporarily **Disable Enforce SSO** for their organisation during an IdP outage. Re-enabling `Enforce SSO` remains reserved for Platform Administrators.

---

## 4. Card 2: Account Lifecycle Provisioning (`Manual`, `JIT`, `SCIM v2.0`)

Combine three switches to match your IT operating model:
* **Manual email invitations:** Allows managers to invite users from **Operations > Organisation > Users**. Disabling it hides invitation buttons across the organisation. Under `Enforce SSO`, invited users (including B2B guests in Entra ID) sign in via SSO without setting a local password.
* **Just-in-Time (JIT) Provisioning:** Automatically provisions new accounts on first successful SSO login (subject to available seat quota) and seamlessly links existing accounts matching the same email within the organisation without losing private assets. If `SCIM v2.0` is also enabled, SCIM remains authoritative: an account suspended by SCIM is never reactivated by JIT.
* **SCIM v2.0 Push Provisioning (RFC 7643 / 7644):** Real-time joiner, mover, and leaver synchronisation from Entra ID, Okta, or compatible directories:
  1. Enable **SCIM v2.0** and copy the tenant-specific **SCIM Base URL**:
     ```text
     https://<your-powerprompt-domain>/api/v1/scim/v2/<TENANT_ID>
     ```
  2. Click **Generate SCIM Token** (or **Rotate Token**): copy the one-time `pp_scim_...` Bearer token immediately into your IdP provisioning settings (Power Prompt stores only its irreversible `SHA-256` hash).
  3. Enable both **Users** and **Groups** synchronisation in your IdP.

### Instant 4-Step Atomic Offboarding on SCIM Deactivation
Accounts managed by SCIM display a **SCIM v2.0** badge and read-only identity fields in Power Prompt. When your directory deactivates or unassigns a user, Power Prompt executes four steps atomically in one transaction:
1. Marks the user **Suspended**, immediately releasing their licence seat.
2. Cryptographically invalidates all active access tokens.
3. Revokes persisted refresh tokens, closes active sessions, and revokes personal OAuth connector tokens.
4. Automatically pauses all scheduled autonomous triggers (`Cron`) owned by that user (EU AI Act Art. 14), while preserving historical execution and security audit logs intact.

---

## 5. Card 3: `Group Mapping` and Privilege Safeguards

Click **Add Rule** in Card 3 to map an external directory group identifier (such as an Entra ID Group Object ID or an Okta/Keycloak group name) to:
* **Organisation scope (`Org Manager`)**, or
* **Specific Team (`Team Manager` or `User`)**, which automatically cascades access to that team's active workspaces.

### Deterministic Arbitration Rules
* **Highest Privilege Wins + Team Union:** A user belonging to multiple mapped groups receives the highest mapped role (`Org Manager > Team Manager > User`) and membership in the union of all mapped teams.
* **Coexistence with manual assignments:** Directory-mapped roles and teams display a lock icon and cannot be overridden locally. Manually assigned teams are preserved intact across directory syncs.
* **Zero Platform Administrator escalation:** Platform Administrator rights can never be granted by SSO claims, SCIM groups, or Group Mapping rules (enforced across API schema, service logic, database constraints, and reconciliation).
* **Last Organisation Manager protection:** Directory updates or rule deletions can never automatically demote the last active Organisation Manager.

---

## 6. Troubleshooting Reference

| Error / Symptom | Root Cause | Resolution |
|---|---|---|
| **Break-Glass required (`409`)** | Attempting to enable `Enforce SSO` without an eligible Break-Glass Organisation Manager. | Ensure at least one active Organisation Manager has a local password and TOTP MFA enabled, designate them as Break-Glass in Card 1, then enable `Enforce SSO`. |
| **Seat quota exceeded (`409`)** | All allocated organisation seats are occupied by Active or Pending accounts. | Suspend inactive accounts (immediately freeing seats) or increase the organisation seat allocation. |
| **Email bound to another organisation (`409`)** | The email address is already active in another organisation (such as an older solo Pro account). | Follow the `1 Active Account = 1 Organisation` rule: close or release the prior account before provisioning in the Enterprise organisation. |
| **GDPR erased subject blocked (`409`)** | The user previously underwent certified GDPR Article 17 erasure in this organisation. | Remove the user from the SCIM provisioning group in your corporate directory. |
| **Unsolicited SAML response forbidden (`400`)** | User launched Power Prompt via an `IdP-initiated` portal tile without an active SP request. | Configure your IdP tile sign-on URL to open `https://<your-powerprompt-domain>/login` (`SP-initiated` flow). |
| **Externally managed / Directory group locked (`403`)** | Attempting local profile, status, or locked group edits on a SCIM or Group Mapping managed user. | Perform the update directly in your corporate Identity Provider. |
