---
title: "Rôles et droits d'accès"
description: "Périmètres opérationnels, responsabilités et cloisonnement des accès des quatre rôles de Power Prompt."
---

Power Prompt applique un contrôle d'accès basé sur les rôles (RBAC) sur l'ensemble des espaces de travail, des actifs, des exécutions et des consoles d'administration. Chaque compte dispose d'un rôle au sein de son organisation, complété par ses affectations aux équipes et aux espaces de travail.

---

## 1. Synthèse des quatre rôles

| Rôle | Périmètre opérationnel | Accès à **Opérations** | Accès à **Administration** |
|---|---|---|---|
| **Utilisateur standard** (`User`) | Équipes et espaces de travail attribués | Ses propres validations dans **Exécutions** uniquement | Masquée |
| **Gestionnaire d'équipe** (`Team Manager`) | Équipes gérées et leurs espaces de travail | **Exécutions**, **Utilisation & coûts**, **Stratégie IA**, **Organisation** (scopé à ses équipes) | Masquée |
| **Gestionnaire d'organisation** (`Org Manager`) | Ensemble de l'organisation (tenant unique) | Section **Opérations** complète, incluant **Gouvernance** et **Organisation** (toutes les équipes) | Masquée |
| **Administrateur plateforme** (`Platform Admin`) | Plateforme globale (toutes les organisations) | Section **Opérations** multi-organisations | Section **Administration** complète |

---

## 2. Utilisateur standard (`User`)

L'Utilisateur standard crée, organise et exécute des actifs IA gouvernés au sein de ses espaces de travail autorisés.

Actions autorisées :
* Utiliser **Outils > Power Chat**, **Outils > Builder** et **Outils > Convertisseur**.
* Créer, modifier, tester et publier ses propres **Prompts**, **Compétences**, **Agents**, bases de **Connaissances** et **Processus** dans les espaces de travail autorisés.
* Utiliser les actifs publiés partagés avec son **Équipe** ou **Toute l'organisation**.
* Modifier ou supprimer ses propres Prompts publiés ; les Prompts publiés par un autre collaborateur sont consultables en lecture seule.
* Connecter ses comptes individuels OAuth 2.0/2.1 dans **Espace personnel > Intégrations** et gérer sa double authentification MFA ainsi que ses sessions dans **Espace personnel > Sécurité**.
* Traiter les demandes d'approbation qui lui sont assignées dans **Opérations > Exécutions > Boîte d'approbation**.

Restrictions :
* Ne peut pas inviter d'utilisateurs, gérer les équipes, configurer les clés API fournisseurs ou les connecteurs d'organisation, modifier les politiques de sécurité, consulter les quotas globaux ni accéder à **Administration**.

---

## 3. Gestionnaire d'équipe (`Team Manager`)

Le Gestionnaire d'équipe supervise une ou plusieurs équipes métier, leurs espaces de travail, leurs budgets opérationnels et la qualité des actifs publiés.

Actions supplémentaires par rapport à l'Utilisateur standard :
* Gérer les membres, les espaces de travail et les catégories de ses équipes dans **Opérations > Organisation**.
* Enregistrer et renouveler les clés API fournisseurs d'IA dédiées à ses équipes dans **Opérations > Organisation > Clés API**.
* Créer des clés API d'exécution externe et des déclencheurs planifiés pour ses équipes gérées.
* Publier des actifs avec la visibilité **Toute l'organisation** lorsque cela est requis, et modifier, déplacer ou archiver les actifs publiés de son équipe.
* Consulter les actifs privés (**Moi uniquement**) des membres de son équipe en **mode audit lecture seule** (signalé par une icône dédiée, sans modification silencieuse des brouillons personnels).
* Suivre les exécutions de l'équipe, valider les étapes d'approbation humaine (HITL), contrôler les consommations et quotas dans **Opérations > Utilisation & coûts** et suivre l'adoption dans **Opérations > Stratégie IA**.

---

## 4. Gestionnaire d'organisation (`Org Manager`)

Le Gestionnaire d'organisation est l'administrateur fonctionnel et le responsable de gouvernance de l'organisation.

Actions supplémentaires par rapport au Gestionnaire d'équipe :
* Structurer l'ensemble des équipes, des espaces de travail et des utilisateurs dans **Opérations > Organisation** (lorsque le provisioning annuaire SCIM est actif, les attributs d'identité et affectations issus de l'annuaire s'affichent en lecture seule).
* Configurer les clés API fournisseurs au niveau organisation et déclarer les connecteurs externes (**Microsoft 365**, **Google Drive**, **MCP**, **Webhooks**) dans **Opérations > Organisation > Connecteurs**.
* Administrer les six onglets de **Opérations > Gouvernance** pour son organisation :
  * **Politiques de sécurité** (politique par défaut de l'organisation et politiques spécifiques par équipe).
  * **Outils** (activation et règles d'approbation humaine HITL pour les capacités natives et les connecteurs externes).
  * **Règles DLP & PII** (détecteurs natifs et règles personnalisées).
  * **Registre EU AI Act** (évaluation réglementaire et export du dossier de conformité).
  * **Journal d'audit** (consultation en lecture seule des événements de sécurité de l'organisation).
  * **RGPD & rétention** (durées de rétention, exports d'accès et certificats d'effacement Article 17).
* Paramétrer les budgets, quotas et alertes de toute l'organisation dans **Opérations > Utilisation & coûts** et ajuster les hypothèses économiques dans **Opérations > Stratégie IA > Modèle de valeur**.
* S'il est désigné comme administrateur de secours (*Break-Glass*), désactiver temporairement l'obligation SSO en cas d'indisponibilité du fournisseur d'identité.

---

## 5. Administrateur plateforme (`Platform Admin`)

L'Administrateur plateforme exploite l'infrastructure globale Power Prompt. En SaaS européen, ce rôle est réservé aux équipes d'exploitation ; en déploiement On-Premise, il est attribué à l'équipe IT du client.

Responsabilités principales :
* Provisionner et administrer les organisations ainsi que l'annuaire global dans **Administration > Administration**.
* Configurer les passerelles fournisseurs, les clés API système, les modèles système, le serveur d'e-mails, les tags de prompts et la fédération **Identité & SSO** (**OIDC**, **SAML 2.0**, **SCIM v2.0**, **Group Mapping**) dans **Administration > Configuration**.
* Gérer la liste centrale des modèles IA cloud et locaux autorisés et suivre leur disponibilité dans **Administration > Modèles IA**.
* Administrer les instructions système dans **Administration > Paramétrage Builder**, les thèmes visuels dans **Administration > Theme Studio** et les libellés multilingues dans **Administration > Centre de traduction**.

Pour le détail action par action, consultez la [Matrice des rôles & permissions RBAC](/fr/admin-guide/rbac-matrix/).
