---
title: "Intégrations personnelles (OAuth)"
description: "Connecter, inspecter les opérations autorisées, renouveler et révoquer vos comptes personnels OAuth 2.1 pour les connecteurs externes dans Espace personnel > Intégrations."
---

Lorsque votre organisation active des connecteurs métier fonctionnant avec une authentification déléguée par utilisateur (tels que **Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendar**, **Google Drive**, **Notion**, **Atlassian**, **Miro** ou des serveurs MCP authentifiés par utilisateur), vous reliez et gérez vos comptes individuels dans **Espace personnel > Intégrations**.

Power Prompt s'appuie sur le standard **OAuth 2.0 / OAuth 2.1 avec PKCE** :
* Vous vous authentifiez directement auprès de votre fournisseur externe (vous ne saisissez jamais votre mot de passe d'entreprise dans Power Prompt).
* Vos jetons OAuth personnels sont chiffrés au repos et strictement isolés sur votre compte utilisateur.
* Chaque action exécutée pour vous par un [Agent IA](/fr/user-guide/agents/), une [Compétence](/fr/user-guide/skills/) ou un [Processus](/fr/user-guide/processes/) interactif hérite uniquement des droits dont vous disposez déjà dans l'application externe.

---

## 1. Consulter les connecteurs disponibles et leurs statuts

![Écran Espace personnel > Intégrations dédié à la gestion des connexions OAuth 2.1 personnelles](/images/v2/fr/personal-integrations.png)

Ouvrez le menu de votre compte en bas à gauche de la barre latérale et cliquez sur **Espace personnel > Intégrations**.

L'écran affiche uniquement les connecteurs externes actifs autorisés pour votre organisation ou pour les équipes dont vous êtes membre. Utilisez la recherche et les filtres de statut pour repérer une intégration. Chaque carte affiche l'un des quatre statuts suivants :

| Statut | Signification | Actions disponibles |
|---|---|---|
| **Connecté** | Votre compte personnel OAuth est lié et valide. Affiche l'adresse ou l'identifiant du compte externe lié. | **Opérations autorisées**, **Déconnecter** |
| **Connexion requise** | Ce connecteur nécessite votre consentement OAuth individuel avant qu'un Agent ou une Compétence puisse l'utiliser pour vous. | **Connecter**, **Opérations autorisées** |
| **Session expirée** | Votre session OAuth précédente a expiré ou a été révoquée côté fournisseur et doit être renouvelée. | **Reconnecter**, **Déconnecter**, **Opérations autorisées** |
| **Géré par l'organisation** | L'authentification est gérée de manière centralisée par l'organisation ; aucune connexion personnelle n'est nécessaire. | **Opérations autorisées** |

---

## 2. Connecter ou reconnecter un compte personnel

1. Repérez la carte affichant **Connexion requise** ou **Session expirée**.
2. Cliquez sur **Connecter** (ou **Reconnecter**).
3. Vous êtes redirigé vers l'écran de connexion et de consentement du fournisseur externe (Microsoft Entra ID, Google Workspace, Notion, Atlassian, etc.).
4. Vérifiez les permissions demandées et validez l'autorisation.
5. Vous revenez automatiquement dans **Espace personnel > Intégrations** : la carte passe à **Connecté** et affiche votre compte externe lié.

### Parcours guidé pendant une exécution interactive
Il n'est pas nécessaire de relier toutes vos intégrations à l'avance. Si vous sollicitez un `@Agent` dans [Power Chat](/fr/user-guide/power-chat/), testez une Compétence dans **Tester la compétence** ou lancez manuellement un Processus qui appelle un connecteur OAuth personnel non lié ou expiré :
1. Power Prompt interrompt proprement l'appel externe sans échec silencieux.
2. Votre brouillon de message ou vos saisies de formulaire sont conservés.
3. Une carte guidée indique le nom du connecteur attendu et propose un lien ouvrant **Espace personnel > Intégrations** dans un nouvel onglet.
4. Une fois connecté, revenez sur votre onglet initial et relancez immédiatement.

---

## 3. Consulter les opérations autorisées

Cliquez sur **Opérations autorisées** sur n'importe quelle carte pour ouvrir un tiroir latéral en lecture seule présentant les opérations exactes approuvées par votre Gestionnaire d'organisation pour vos équipes.

Chaque opération porte des badges de gouvernance explicites :
* **Lecture seule :** Consulte ou recherche des informations sans modifier les données externes.
* **Écriture / Mutation :** Crée, met à jour, envoie ou modifie des données dans le service externe.
* **Validation humaine (HITL) requise :** Met l'exécution IA en pause et crée une demande d'approbation dans **Opérations > Exécutions > Boîte d'approbation** avant toute exécution réelle.

> **Note :** Les opérations désactivées par votre Gestionnaire d'organisation dans **Opérations > Gouvernance > Outils** ne sont jamais exposées aux Agents, aux Compétences ni aux utilisateurs. Chaque Compétence ou Agent peut également restreindre davantage l'accès à une sous-liste explicite d'opérations.

---

## 4. Déconnexion, révocation automatique et protection des données

### Déconnexion manuelle
Cliquez sur **Déconnecter** sur une carte **Connecté** ou **Session expirée** pour révoquer et supprimer immédiatement vos jetons OAuth stockés pour ce connecteur. Vous pouvez reconnecter votre compte à tout moment.

### Révocation automatique en cascade
Pour garantir la sécurité de l'organisation, Power Prompt révoque et supprime automatiquement vos jetons OAuth personnels stockés lorsque :
* Vous êtes retiré de l'équipe habilitée à utiliser le connecteur.
* Un Gestionnaire d'organisation désactive ou supprime le connecteur.
* Votre compte Power Prompt est suspendu ou désactivé.

### Conformité RGPD
Les métadonnées de vos connexions personnelles (fournisseur, statut, identifiant de compte externe lié, horodatages ; jamais les jetons secrets bruts) sont incluses dans les exports RGPD d'accès et de portabilité. Toutes vos connexions et jetons OAuth personnels sont supprimés définitivement lors d'une demande d'effacement RGPD.

---

## 5. Limites entre exécutions interactives et autonomes

Les connecteurs OAuth personnels sont strictement réservés aux **exécutions interactives** déclenchées par un utilisateur connecté (**Power Chat**, test manuel de Compétence ou lancement manuel dans l'**Exécuteur de processus**) :
* **Blocage des exécutions autonomes (`HTTP 403`) :** Les déclencheurs planifiés (Cron) et les appels API sans session utilisateur interactive (clé API autonome) ne peuvent pas appeler un connecteur OAuth personnel.
* **Aucune réutilisation de jeton lors d'une approbation :** Même lorsqu'un utilisateur valide une étape en pause dans la **Boîte d'approbation**, un traitement autonome n'emprunte jamais le jeton OAuth personnel de l'approbateur.
* **Automatisations sans utilisateur présent :** Si votre équipe doit exécuter un processus planifié ou un appel API autonome vers un service externe, demandez à votre Gestionnaire d'organisation de configurer un connecteur géré par l'organisation ou un compte technique dédié.
