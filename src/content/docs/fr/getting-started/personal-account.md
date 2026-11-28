---
title: "Offre PRO et Espace personnel"
description: "Fonctionnement d'un compte individuel PRO et paramétrage de l'Espace personnel (profil, sécurité, préférences, extensions et intégrations)."
---

Chaque utilisateur de Power Prompt dispose d'un **Espace personnel** accessible depuis le bas de la barre latérale gauche. Les professionnels indépendants abonnés à l'offre **PRO** bénéficient en outre d'une organisation individuelle isolée.

---

## 1. L'offre PRO (compte B2B individuel)

La formule **PRO** s'adresse aux consultants indépendants, experts métier et professionnels travaillant seuls dans un environnement isolé.

* **Conteneur dédié :** lors de l'activation de l'abonnement, Power Prompt provisionne automatiquement une organisation individuelle (`1` siège) dotée d'un espace de travail initial, des politiques de sécurité de base et des sept capacités natives gouvernées.
* **Exécution IA en mode BYOK :** avant de lancer vos premiers prompts, compétences, agents ou échanges dans le chat, renseignez au moins une clé API fournisseur dans **Opérations > Organisation > Clés API**.
* **Accès complet aux Outils et Actifs :** vous disposez de **Power Chat**, **Builder**, **Convertisseur**, **Prompts**, **Compétences**, **Agents**, **Processus** et **Connaissances** au sein de votre environnement privé.
* **Passage vers Team ou Enterprise :** pour collaborer avec plusieurs utilisateurs, équipes et espaces de travail partagés, il suffit de basculer l'abonnement vers une formule **TEAM** ou **ENTERPRISE**.

---

## 2. Les cinq onglets de l'Espace personnel

Cliquez sur votre nom ou votre icône de profil en bas de la barre latérale gauche pour ouvrir l'**Espace personnel** :

| Onglet | Paramètres disponibles |
|---|---|
| **Profil** | Informations personnelles (prénom, nom, adresse e-mail). Dans les organisations synchronisées par annuaire **SCIM v2.0**, les champs d'identité sont pilotés par l'annuaire d'entreprise et affichés en lecture seule. |
| **Sécurité** | Modification du mot de passe local (si la connexion locale est autorisée), activation de la **double authentification (MFA TOTP)** avec codes de secours, et gestion des sessions ouvertes (**Révoquer toutes les autres sessions**). |
| **Préférences** | Langue de l'interface (**Français** ou **English (UK)**), préférences d'affichage et mode clair/sombre (sauf si un thème d'organisation est imposé). |
| **Extensions** | Accès aux installations de l'**Extension navigateur** (**Chrome**, **Microsoft Edge**, **Firefox**, **Safari**, **Brave**, **Vivaldi**) et du **complément Microsoft 365** (**Word**, **Excel**, **PowerPoint**, **Outlook**). |
| **Intégrations** | Liaison de vos comptes individuels OAuth 2.0 / 2.1 pour les connecteurs activés par votre organisation (**Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendrier**, **Google Drive**, **Notion**, **Atlassian**, **Miro**, etc.). |

---

## 3. Gérer ses intégrations personnelles

Lorsqu'un Gestionnaire d'organisation active un connecteur externe fonctionnant par authentification déléguée individuelle :

1. Ouvrez **Espace personnel > Intégrations**.
2. Repérez le connecteur dans la liste et cliquez sur **Connecter**.
3. Validez l'autorisation sur la page d'authentification du fournisseur externe.
4. Au retour dans Power Prompt, le statut du connecteur passe à **Connecté**.
5. Cliquez sur la ligne du connecteur pour ouvrir le tiroir latéral et consulter la liste exacte des **Opérations autorisées** pour votre organisation.
6. Pour révoquer l'accès à tout moment, cliquez sur **Déconnecter** : votre jeton personnel est immédiatement révoqué et supprimé.
