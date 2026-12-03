---
title: "Connecteurs : Microsoft 365, Google Drive, MCP et Webhooks"
description: "Déclarer et configurer les connecteurs natifs BYOA Microsoft Graph et Google Drive, les serveurs MCP distants et les Webhooks d'action dans Opérations > Organisation > Connecteurs."
---

L'onglet **Opérations > Organisation > Connecteurs** permet aux Gestionnaires d'organisation et Administrateurs plateforme de raccorder Power Prompt aux outils métier externes : API natives **Microsoft 365** (SharePoint, OneDrive, Outlook, Calendrier) et **Google Drive**, serveurs **MCP** distants et **Webhooks d'action** (`n8n`, Microsoft Power Automate ou points de terminaison HTTP personnalisés).

> **Important :** L'accès à **Opérations > Organisation > Connecteurs** est réservé aux Gestionnaires d'organisation (verrouillés sur leur organisation) et aux Administrateurs plateforme. Les Gestionnaires d'équipe et Utilisateurs standard ne peuvent ni consulter ni modifier ces configurations.

---

## 1. Séparation des responsabilités sur trois écrans

Power Prompt sépare strictement la connectivité technique, la gouvernance des risques et le consentement individuel :

```mermaid
flowchart LR
    ORG["Organisation > Connecteurs\n(URLs, BYOA et secrets)"] --> GOV["Gouvernance > Outils\n(Équipes, opérations et HITL)"]
    GOV --> HUB["Espace personnel > Intégrations\n(Consentement OAuth 2.1)"]
    HUB --> RUN["Agents, Compétences et Processus\n(Exécution gouvernée)"]
```

1. **Connectivité technique (`Opérations > Organisation > Connecteurs`) :** Sélection d'un modèle dans la galerie, déclaration des URLs, identifiants OAuth BYOA ou secrets chiffrés (`AES-256-GCM`), test réseau et synchronisation des opérations.
2. **Gouvernance d'usage et de risque (`Opérations > Gouvernance > Outils`) :** Activation par opération, affectation aux équipes, politique d'approbation humaine (`HITL`) et revalidation des dérives de schéma sans jamais exposer les secrets (voir [Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/)).
3. **Liaison de compte personnel (`Espace personnel > Intégrations`) :** Pour les connecteurs OAuth délégués, chaque collaborateur autorisé connecte, renouvelle ou révoque son propre compte individuellement (voir [Intégrations personnelles (OAuth)](/fr/user-guide/personal-integrations/)).

---

## 2. Galerie des 16 modèles préconfigurés

![Galerie Opérations > Organisation > Connecteurs présentant Microsoft SharePoint, Outlook, Google Drive, Notion, Slack et les serveurs MCP](/images/v2/fr/organisation-connectors.png)

Cliquez sur **Créer** dans **Opérations > Organisation > Connecteurs** pour ouvrir l'assistant en deux étapes. L'étape 1 propose **16 modèles vérifiés** répartis en six catégories :

| Catégorie | Modèles | Protocole et authentification | Portée d'identité |
|---|---|---|---|
| **Bureautique et cloud** | Microsoft SharePoint & OneDrive, Microsoft Outlook & Calendrier, Google Drive | API native (`Microsoft Graph` / `Google Drive`), OAuth 2.0 PKCE (BYOA) | Compte personnel |
| **Design et création** | Canva, Figma, Miro | MCP distant (`Streamable HTTP`), OAuth 2.1 PKCE | Compte personnel |
| **Connaissance et projets** | Notion, Atlassian (Jira & Confluence), monday.com, Asana | MCP distant (`Streamable HTTP`), OAuth 2.1 PKCE | Compte personnel |
| **CRM et communication** | HubSpot, Slack | MCP distant (`Streamable HTTP`), OAuth 2.1 PKCE | Compte personnel |
| **Automatisation** | n8n, Microsoft Power Automate | n8n (`MCP Streamable HTTP`), Power Automate (`Webhook POST`) | Organisation |
| **Avancé** | Serveur MCP personnalisé, Webhook d'action personnalisé | `MCP Streamable HTTP` / `MCP SSE` ou `Webhook POST` | Configurable / Organisation |

---

## 3. Connecteurs natifs Microsoft 365 (BYOA sur Microsoft Entra ID)

**Microsoft SharePoint & OneDrive** et **Microsoft Outlook & Calendrier** dialoguent directement avec Microsoft Graph (`https://graph.microsoft.com/v1.0`) via l'application Entra ID propre à votre organisation (**BYOA**, *Bring Your Own App*). Ils fonctionnent **sans licence Microsoft 365 Copilot** et **sans serveur MCP intermédiaire**.

### URI de redirection (Callback) à déclarer
Enregistrez l'URI exacte affichée avec le bouton de copie dans la modale de configuration :
* **Power Prompt SaaS :** `https://app.powerprompt.eu/api/v1/integrations/oauth/callback`
* **On-Premise :** `https://<votre-domaine-powerprompt>/api/v1/integrations/oauth/callback`

### Procédure pas à pas dans Microsoft Entra ID
1. Ouvrez le **centre d'administration Microsoft Entra** et accédez à **Inscriptions d'applications > Nouvelle inscription**.
2. Saisissez un nom explicite (par exemple *Power Prompt M365 Connector*), choisissez **Comptes dans cet annuaire organisationnel uniquement (Locataire unique)**, sélectionnez la plateforme **Web** et collez l'URI de redirection ci-dessus. Dans **Authentification**, laissez les cases **Jetons d'accès** et **Jetons d'ID** décochées (Power Prompt utilise le flux Authorization Code avec PKCE).
3. Depuis la vue **Vue d'ensemble** de l'application, copiez :
   * **ID de l'annuaire (locataire)** (format UUID strict obligatoire ; les alias génériques `common`, `consumers` et `organizations` sont rejetés par Power Prompt).
   * **ID d'application (client)**.
4. Dans **Certificats & secrets > Secrets client**, générez un nouveau secret et copiez impérativement la colonne **Valeur** (*Value*, visible une seule fois immédiatement après création ; ne copiez jamais la colonne **ID du secret** au format UUID).
5. Dans **Autorisations d'API > Ajouter une autorisation > Microsoft Graph > Autorisations déléguées**, ajoutez uniquement les permissions nécessaires :

| Connecteur | Autorisations déléguées requises | Opérations intégrées (état initial) |
|---|---|---|
| **Microsoft SharePoint & OneDrive** | `User.Read`, `offline_access`, `Files.Read.All`, `Sites.Read.All` | `search_files`, `list_sites`, `list_folder_items`, `read_document` (toutes lecture seule, actives par défaut) |
| **Microsoft Outlook & Calendrier** | Lecture seule par défaut : `User.Read`, `offline_access`, `Mail.Read`, `Calendars.Read` *(écritures optionnelles : ajouter `Mail.ReadWrite` et/ou `Calendars.ReadWrite`)* | Lecture seule (actives par défaut) : `search_emails`, `read_email`, `read_email_attachment`, `list_calendar_events`. Écritures optionnelles (désactivées par défaut, verrouillées en `HITL requis`) : `create_draft_email`, `create_calendar_event` |

6. Accordez le consentement administrateur dans Entra ID si la politique de votre locataire l'impose.
7. Dans Power Prompt (**Opérations > Organisation > Connecteurs**), cliquez sur **Créer**, choisissez **Microsoft SharePoint & OneDrive** ou **Microsoft Outlook & Calendrier**, renseignez l'**ID du tenant Microsoft Entra**, le **Client ID** et le **Client Secret**, puis cliquez sur **Enregistrer et connecter mon compte** pour exécuter la sonde initiale.

### Garde-fous Microsoft 365 intégrés
* **Scopes à privilèges élevés interdits :** Les permissions d'écriture SharePoint (`Files.ReadWrite*`, `Sites.ReadWrite*`, `Sites.Manage*`, `Sites.FullControl*`) ainsi que l'envoi direct d'e-mails (`Mail.Send`, `Mail.Send.Shared`) sont automatiquement rejetés à l'enregistrement.
* **Zéro envoi d'e-mail ou d'invitation vers des tiers :** `create_draft_email` crée uniquement un brouillon dans la boîte de l'utilisateur (sans envoi), et `create_calendar_event` n'expose aucun champ `attendees` (aucune invitation calendrier envoyée à des tiers).
* **Activer les écritures Outlook optionnelles :** Ajoutez `Mail.ReadWrite` et/ou `Calendars.ReadWrite` dans **Paramètres avancés > Scopes OAuth** du connecteur (ce qui révoque les sessions actives afin d'imposer un consentement explicite), puis activez `create_draft_email` ou `create_calendar_event` dans **Opérations > Gouvernance > Outils**.
* **Extraction documentaire en mémoire vive :** Les documents SharePoint et pièces jointes Outlook (jusqu'à `25 Mo`) sont téléchargés depuis des domaines de stockage Microsoft validés et convertis exclusivement en RAM sans écriture disque.

### Dépannage Microsoft Entra ID
* **`OAuth token exchange failed. Check Client ID, secret and Redirect URI.` :** Si la connexion Microsoft réussit puis revient sur Power Prompt avec ce message, l'**ID du tenant**, le **Client ID** et l'**URI de redirection** sont déjà valides et l'échec porte sur l'échange serveur-à-serveur du jeton. Les causes les plus fréquentes sont la saisie de l'**ID du secret** (UUID) au lieu de la colonne **Valeur** (*Value*), ou un secret client expiré. Créez un nouveau secret dans **Certificats & secrets**, copiez sa colonne **Valeur**, collez-la dans **Client Secret** dans **Opérations > Organisation > Connecteurs**, cliquez sur **Enregistrer**, puis relancez **Connecter** depuis **Espace personnel > Intégrations**.

---

## 4. Connecteur natif Google Drive (BYOA sur Google Cloud)

**Google Drive** dialogue directement avec l'API Google Drive v3 (`https://www.googleapis.com/drive/v3`) via le client OAuth Web propre à votre organisation Google Cloud.

### Procédure pas à pas dans Google Cloud Console
1. Ouvrez **Google Cloud Console**, sélectionnez ou créez un projet dédié et activez l'**API Google Drive**.
2. Configurez **Google Auth Platform > Audience** (anciennement **Écran de consentement OAuth**) :
   * **Organisations Google Workspace (recommandé) :** Choisissez le type d'utilisateur **Interne (`Internal`)**. Les jetons restent persistants sans expiration à 7 jours et aucune vérification externe Google CASA Tier 2 n'est requise. Ce mode autorise uniquement les comptes Google appartenant au domaine Google Workspace de l'organisation.
   * **Organisations sans Google Workspace ou utilisant des comptes Google externes :** Conservez le type **Externe (`External`)** en mode **Test (`Testing`)** (**ne cliquez jamais sur *Publier l'application***, le scope `drive.readonly` étant classé *Restricted Scope* et soumis à un audit annuel Google CASA Tier 2). Dans **Audience > Utilisateurs tests (`Test users`)**, ajoutez chaque adresse Google autorisée (jusqu'à 100 comptes). En mode *Test*, Google expire le jeton de rafraîchissement au bout de **7 jours** : il suffit de cliquer sur **Reconnecter** dans **Espace personnel > Intégrations**.
3. Ouvrez **Identifiants > Créer des identifiants > ID client OAuth**, choisissez **Application Web**, laissez **Origines JavaScript autorisées** vide et déclarez uniquement l'**URI de redirection autorisée** (`https://app.powerprompt.eu/api/v1/integrations/oauth/callback` en SaaS ou votre URL On-Premise).
4. Dans **Google Auth Platform > Accès aux données (Scopes)**, déclarez uniquement le scope en lecture seule `https://www.googleapis.com/auth/drive.readonly` (les scopes d'écriture `drive`, `drive.file` et `drive.appdata` sont interdits et rejetés).
5. Copiez le **Client ID** et le **Client Secret**.
6. Dans Power Prompt (**Opérations > Organisation > Connecteurs**), cliquez sur **Créer**, sélectionnez **Google Drive**, collez vos identifiants puis cliquez sur **Enregistrer et connecter mon compte** pour valider la sonde.

### Opérations Google Drive incluses
* **`search_files`**, **`list_folder_items`** et **`read_document`** (toutes en lecture seule et immédiatement actives à la création, sans synchronisation manuelle).
* Les fichiers Google Docs, Sheets et Slides sont exportés en mémoire vive au format Office (dans la limite d'export Google de `10 Mo`) ; les fichiers binaires (`.pdf`, `.docx`, `.xlsx`, `.pptx`, `.txt`, `.md`, `.csv`) sont extraits en mémoire vive jusqu'à `25 Mo`.

### Dépannage Google Drive
* **`Error 403: access_denied` (application en mode test) :** Votre application Google Cloud est en mode **Externe / Test** et l'adresse Google utilisée au login ne figure pas dans **Google Auth Platform > Audience > Test users**. Ajoutez cette adresse exacte dans **Test users** (ou passez l'application en mode **Interne** si tous les comptes appartiennent au même Google Workspace), enregistrez puis relancez **Connecter**.
* **`Error 403: org_internal` :** Votre application est configurée en mode **Interne** dans Google Workspace, mais l'utilisateur s'est connecté avec un compte Google externe à ce domaine. Utilisez un compte du domaine Workspace, ou un projet dédié en mode **Externe / Test** avec **Test users**.

---

## 5. Serveurs MCP distants (`Streamable HTTP` et `SSE`)

Power Prompt prend en charge les serveurs **Model Context Protocol (MCP)** distants en mode **MCP Streamable HTTP** (recommandé par défaut) et **MCP via SSE**. L'exécution locale de commandes (`stdio://`) est strictement interdite par sécurité.

### Découverte des outils et protection contre la dérive de schéma
1. Après enregistrement d'un serveur MCP, cliquez sur **Tester et synchroniser** (ou **Connecter mon compte et synchroniser** sur un serveur MCP OAuth 2.1) pour découvrir les outils via `tools/list`.
2. À la synchronisation initiale, les opérations marquées en lecture seule démarrent actives, tandis que les opérations d'écriture démarrent **désactivées par défaut** jusqu'à activation explicite dans **Opérations > Gouvernance > Outils**.
3. Chaque opération conserve une empreinte cryptographique `SHA-256` de son schéma d'entrée. Si le serveur distant modifie ultérieurement un schéma ou ajoute une nouvelle opération, Power Prompt marque l'opération en **Dérive de schéma** et bloque son exécution jusqu'à revalidation dans **Opérations > Gouvernance > Outils**.

### Enregistrement dynamique (DCR) et remarques éditeurs
* **Serveurs MCP à DCR ouverte (`Notion`, `Atlassian`, `Miro`, `monday.com`) :** Prennent en charge l'enregistrement dynamique OAuth 2.1 automatiquement, sans saisie manuelle de Client ID.
* **Fournisseurs à application OAuth manuelle (`Asana`, `HubSpot`, `Slack`) :** Identifiés par le badge **Client ID requis** ; créez une application OAuth chez le fournisseur avec l'URI de redirection de Power Prompt et saisissez le **Client ID** (et le **Client Secret** si requis) dans **Paramètres avancés**.
* **Remarque transparente sur `Canva` et `Figma` :** Les points de terminaison MCP OAuth publics de Canva (`https://mcp.canva.com/mcp`) et de Figma (`https://mcp.figma.com/mcp`) appliquent actuellement des listes blanches fermées sur les URI de redirection ou l'enregistrement dynamique (`Invalid redirect URI` ou `HTTP 403 Forbidden` pour tout domaine non partenaire, en SaaS comme en On-Premise). Leur activation complète requiert soit un agrément partenaire auprès de l'éditeur, soit la saisie d'un `Client ID` / `Client Secret` issu d'une application OAuth autorisée par l'éditeur.

---

## 6. Connecteurs d'automatisation et Webhooks d'action (`n8n`, `Power Automate`, personnalisés)

* **n8n (`MCP Streamable HTTP`) :** Raccordez le serveur MCP de votre instance n8n avec authentification par `Jeton Bearer`, `Clé API` en en-tête ou `Sans auth` (réseau privé confiné).
* **Microsoft Power Automate et Webhooks personnalisés (`Webhook POST`) :** Déclenchent des flux HTTP `POST` JSON depuis vos Agents, Compétences ou Tâches Système BPMN.

### Modes d'authentification organisationnels
* **Sans auth :** Adapté aux réseaux privés confinés ou aux URLs signées SAS (les paramètres secrets de query string tels que `sig=...` sont automatiquement masqués en Gouvernance et dans les erreurs).
* **Jeton Bearer :** Transmet `Authorization: Bearer <secret>`.
* **Clé API (en-tête HTTP) :** Transmet un en-tête personnalisé (`X-API-Key` par défaut).
* **Signature HMAC-SHA256 (`Webhook POST`) :** Signe le corps UTF-8 `{ connector, operation, arguments, context: { tenantId, workspaceId, runId } }` avec les en-têtes `X-PowerPrompt-Timestamp` et `X-PowerPrompt-Signature: sha256=<hex>`.

### Constructeur visuel d'opérations et test sans effet de bord
* Déclarez chaque action webhook avec son **Identifiant d'opération**, sa description, son caractère lecture seule, et ses paramètres en mode **Paramètres visuels** (`string`, `number`, `boolean`, `string[]`) ou **Schéma JSON brut**.
* Utilisez **Tester la joignabilité (`OPTIONS`)** pour vérifier le réseau sans déclencher de traitement, ou **Envoyer un payload de test (Dry-Run)** pour envoyer un `POST` d'essai `{ "event": "powerprompt.ping", "dryRun": true }`.

---

## 7. Garde-fous à l'exécution et exécutions autonomes

* **Protection anti-SSRF :** Toutes les requêtes sortantes bloquent les adresses locales, privées RFC 1918, métadonnées cloud et redirections non contrôlées.
* **Inspection DLP et mise en quarantaine :** Chaque sortie d'outil est filtrée par la politique DLP/PII active et isolée comme contenu non fiable avant d'être transmise au modèle IA ou au journal d'exécution.
* **Exécutions autonomes et connecteurs OAuth personnels :** Les connecteurs OAuth 2.1 personnels (`Microsoft 365`, `Google Drive`, MCP authentifiés par utilisateur) s'exécutent uniquement lors de sessions interactives utilisateur. Les déclencheurs planifiés (Cron) et clés API autonomes sont bloqués (`HTTP 403`) sur ces connecteurs afin qu'une tâche sans utilisateur ne puisse jamais emprunter les jetons personnels d'un collaborateur ou d'un approbateur. Utilisez des connecteurs gérés par l'organisation (`n8n`, Webhooks d'action ou authentification Bearer/Clé API/HMAC) pour vos automatisations autonomes.
