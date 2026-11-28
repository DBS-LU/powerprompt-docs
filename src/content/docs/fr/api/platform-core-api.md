---
title: "API d'intégration et automatisation"
description: "Points d'entrée REST pour l'exécution externe d'actifs gouvernés, le suivi des exécutions, l'ingestion de télémétrie et la supervision de disponibilité."
---

Power Prompt expose des points d'entrée REST HTTPS permettant aux applications d'entreprise, scripts internes et orchestrateurs (tels que **n8n** ou **Microsoft Power Automate**) de déclencher des actifs publiés sous gouvernance complète, de suivre leur résultat et de remonter la télémétrie d'exécution.

Tous les échanges s'effectuent en **HTTPS** au format **JSON**.

---

## 1. Authentification et périmètre des clés

L'exécution externe repose sur une **clé API d'exécution d'organisation ou d'équipe**, générée par un **Gestionnaire d'organisation**, un **Gestionnaire d'équipe** ou un **Administrateur plateforme** depuis **Opérations > Organisation > Clés API** (et suivie dans **Opérations > Utilisation & coûts > Clés API**).

Transmettez la clé dans l'en-tête HTTP de chaque requête :

```http
X-API-Key: pp_live_votre_cle_api_execution
```

*(L'en-tête `Authorization: Bearer <cle>` est également accepté sur les points d'entrée d'exécution externe.)*

> [!IMPORTANT]
> **Règles de sécurité pour les clés d'intégration :**
> * Ne placez jamais une clé API dans du code navigateur, un bundle frontend ou un dépôt de code source.
> * Stockez les clés exclusivement dans un coffre-fort de secrets côté serveur ou un fichier d'environnement protégé.
> * Chaque clé est strictement bornée à son organisation et, le cas échéant, à son équipe et son espace de travail.
> * **Connecteurs OAuth personnels (`HTTP 403`) :** les connecteurs reposant sur un compte OAuth 2.0/2.1 individuel (SharePoint, Outlook, Google Drive ou MCP personnel) sont volontairement bloqués lors d'une exécution autonome par API afin de prévenir toute délégation non autorisée.

---

## 2. Exécuter un actif gouverné (exécution externe)

Déclenche un actif publié (**Prompt**, **Compétence**, **Agent** ou **Processus**) avec ses paramètres d'entrée structurés. L'exécution applique automatiquement la politique de sécurité effective de l'organisation, le filtrage DLP/PII, les quotas budgétaires et le routage de modèle configuré.

### Requête

* **Méthode :** `POST`
* **Chemin :** `/api/v1/external/runs`
* **En-têtes :**
  * `Content-Type: application/json`
  * `X-API-Key: pp_live_...`

```json
{
  "assetId": "8f4d92a1-3b7c-4e8a-9f12-0a1b2c3d4e5f",
  "inputPayload": {
    "client_name": "Acme Corporation",
    "document_type": "Contrat de niveau de service",
    "notes": "Revue annuelle de renouvellement."
  },
  "modelId": "identifiant-modele-autorise-optionnel",
  "correlationId": "erp-commande-2026-0412"
}
```

#### Paramètres du corps de requête

| Champ | Type | Obligatoire | Description |
|---|---|---|---|
| `assetId` | Chaîne (UUID) | Conditionnel | Identifiant unique de l'actif publié à exécuter (renseignez `assetId` ou `assetSlug`). |
| `assetSlug` | Chaîne | Conditionnel | Identifiant textuel canonique de l'actif publié dans le périmètre de la clé (alternative à `assetId`). |
| `inputPayload` | Objet | Non | Paramètres d'entrée transmis à l'actif (`inputs` est également accepté comme alias). |
| `modelId` | Chaîne (UUID) | Non | Identifiant optionnel d'un modèle autorisé ; ignoré si l'actif verrouille son modèle d'exécution. |
| `correlationId` | Chaîne | Non | Identifiant externe optionnel propagé dans la trace d'exécution et le certificat d'audit. |

### Réponse (`201 Created`)

```json
{
  "success": true,
  "data": {
    "runId": "run_5a6b7c8d-9e0f-1a2b-3c4d-5e6f7a8b9c0d",
    "status": "COMPLETED",
    "output": {
      "summary": "Résultat gouverné retourné par l'actif..."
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

Si l'actif exécuté atteint une porte de validation humaine (HITL), l'exécution passe en statut `WAITING_FOR_APPROVAL` et apparaît dans **Opérations > Exécutions > Boîte d'approbation** pour les valideurs habilités.

---

## 3. Consulter le statut et la trace d'une exécution

Permet de récupérer l'état courant, la chronologie des étapes et la sortie finale d'une exécution lancée dans le périmètre de la clé API.

* **Méthode :** `GET`
* **Chemin :** `/api/v1/external/runs/:runId`
* **En-têtes :** `X-API-Key: pp_live_...`
* **Réponse (`200 OK`) :** retourne la trace structurée et le statut de l'exécution demandée. L'accès aux conversations privées **Power Chat** ou aux exécutions d'une autre équipe est strictement refusé (`HTTP 403` / `404`).

---

## 4. Remonter la télémétrie d'exécutions externes (PPAEP)

Les organisations exécutant des actifs gouvernés au sein d'orchestrateurs tiers peuvent transmettre des événements normalisés afin de consolider coûts, traces et métriques dans **Opérations > Exécutions > Journal d'exécution** :

| Point d'entrée | Méthode | Usage |
|---|---|---|
| `/api/v1/telemetry/events` | `POST` | Enregistre un événement canonique d'exécution (supporte l'en-tête `Idempotency-Key`, retourne `202 Accepted`). |
| `/api/v1/telemetry/events/batch` | `POST` | Enregistre un lot pouvant contenir jusqu'à `100` événements canoniques en une requête. |

L'authentification s'effectue via un jeton technique configuré (`X-Telemetry-Token`) ou un jeton de session Bearer authentifié.

---

## 5. Sonde de santé (supervision et répartiteurs de charge)

Pour le contrôle de disponibilité, les sondes reverse proxy et les vérifications de conteneurs On-Premise :

* **Méthode :** `GET`
* **Chemin :** `/api/system/health`
* **Authentification :** publique (retourne l'état opérationnel du service sans exposer de secret ni de donnée client).

---

## 6. Codes HTTP et limites de fréquence

| Code HTTP | Signification | Cause habituelle |
|---|---|---|
| `400 Bad Request` | Erreur de validation | Corps JSON mal formé ou paramètre d'entrée obligatoire manquant. |
| `401 Unauthorized` | Échec d'authentification | En-tête `X-API-Key` absent, révoqué, expiré ou invalide. |
| `403 Forbidden` | Accès refusé | Clé API hors périmètre d'équipe, tentative de lecture d'un chat privé ou invocation autonome d'un connecteur OAuth personnel. |
| `404 Not Found` | Ressource introuvable | Identifiant d'actif ou d'exécution absent dans l'organisation de la clé. |
| `429 Too Many Requests` | Limite ou quota dépassé | Seuil de fréquence d'exécution atteint (`20` appels/minute par défaut) ou plafond budgétaire FinOps en mode blocage strict atteint. |
| `502 / 504 Gateway Error` | Incident fournisseur IA | Délai dépassé ou indisponibilité temporaire du fournisseur de modèle externe. |

Face aux erreurs temporaires `429` ou `503`, mettez en place une reprise exponentielle avec temporisation aléatoire (*jitter*) et validez les champs d'entrée requis avant chaque envoi.
