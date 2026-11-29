---
title: "Matrice des rôles et permissions RBAC"
description: "Matrice de référence complète des droits opérationnels, de gouvernance, d'exécution et d'administration plateforme sur les quatre rôles Power Prompt."
---

Power Prompt applique un contrôle d'accès basé sur les rôles (**RBAC**) structuré autour de **quatre rôles fixes** respectant le principe du moindre privilège par organisation, équipe et espace de travail. Tous les contrôles sont appliqués côté serveur sur chaque route API et reflétés dans l'interface.

---

## 1. Matrice complète des permissions par rôle

| Section / Module | Action ou capacité | Administrateur plateforme (`Super Admin`) | Gestionnaire d'organisation (`Org Manager`) | Gestionnaire d'équipe (`Team Manager`) | Utilisateur standard (`User`) |
|---|---|:---:|:---:|:---:|:---:|
| **Outils** | Utiliser **Power Chat** (`/Prompts`, `@Agents`, `#Connaissances`, pièces jointes RAM), **Builder** et **Convertisseur** | Oui | Oui | Oui | Oui |
| **Espace personnel** | Gérer son Profil, sa Sécurité (MFA, sessions), ses Préférences (Mémoire personnelle), ses Extensions et ses **Intégrations (OAuth)** | Oui | Oui | Oui | Oui |
| **Actifs : Prompts** | Créer, éditer, publier, déplacer et supprimer ses **propres** Prompts dans une catégorie autorisée | Oui | Oui | Oui | Oui |
| | Consulter les Prompts publiés des collègues dans ses espaces autorisés | Oui | Oui | Oui | Oui |
| | Modifier, déplacer ou supprimer les Prompts publiés d'un collègue | Oui | Oui | Oui (équipes gérées) | Non |
| | Auditer en lecture seule les brouillons privés (`Moi uniquement`) des collaborateurs | Oui | Oui (son org.) | Oui (équipes gérées) | Non |
| **Actifs : Compétences, Agents, Connaissances & Processus** | Créer, éditer, tester et publier des actifs privés (`Moi uniquement`) | Oui | Oui | Oui | Oui |
| | Promouvoir ou éditer des actifs partagés en visibilité **Équipe** | Oui | Oui (son org.) | Oui (équipes gérées) | Non |
| | Promouvoir ou éditer des actifs partagés en visibilité **Toute l'organisation** | Oui | Oui (son org.) | Non | Non |
| | Auditer en lecture seule les actifs privés (`Moi uniquement`) des membres | Oui | Oui (son org.) | Oui (équipes gérées) | Non |
| **Opérations : Exécutions** | Lancer les Processus publiés et traiter ses propres approbations HITL assignées | Oui | Oui | Oui | Oui |
| | Superviser **Processus**, **Boîte d'approbation**, **Journal d'exécution** et télécharger les Certificats d'audit | Oui (multi-tenants) | Oui (son org.) | Oui (équipes gérées) | Ses runs uniquement |
| | Consulter les runs ou artefacts d'une conversation privée **Power Chat** d'un tiers | Non | Non | Non | Non |
| | Configurer les déclencheurs planifiés (`Cron`) et clés API d'exécution autonomes | Oui | Oui (son org.) | Oui (équipes gérées) | Non |
| **Opérations : Utilisation & coûts** | Consulter **Utilisation IA**, **FinOps (`€ EUR`)**, **Quotas & budgets**, télémétrie **Clés API** et **Journaux d'activité** | Oui (multi-tenants) | Oui (son org.) | Oui (équipes gérées) | Non |
| | Définir les budgets et quotas mensuels d'équipe ou utilisateur (`Alert Only` / `Hard Block`) | Oui | Oui (son org.) | Oui (équipes gérées) | Non |
| **Opérations : Stratégie IA** | Consulter **Adoption & ROI** et **Gouvernance & risques** | Oui (multi-tenants) | Oui (son org.) | Oui (équipes gérées) | Non |
| | Modifier le **Modèle de valeur** (taux horaires et gains de temps par espace) | Oui | Oui (son org.) | Non | Non |
| **Opérations : Gouvernance** | Piloter **Politiques de sécurité**, règle des **4 yeux**, gouvernance **Outils & Connecteurs**, règles **DLP & PII** personnalisées, **Registre EU AI Act**, **Journal d'audit** et **RGPD & rétention** | Oui (multi-tenants) | Oui (son org., verrouillé) | Non (`403`) | Non (`403`) |
| | Modifier les politiques socles globales ou les détecteurs PII natifs | Oui | Non (lecture seule) | Non | Non |
| | Déclencher le coupe-circuit **Désactiver Enforce SSO** (uniquement en session d'urgence Break-Glass) | Oui | Break-Glass uniquement | Non | Non |
| **Opérations : Organisation** | Gérer l'onglet **Organisations** (annuaire multi-tenants et provisionnement d'abonnement) | Oui | Non (`403`) | Non (`403`) | Non (`403`) |
| | Gérer **Équipes**, **Utilisateurs**, **Espaces de travail** et **Clés API (BYOK)** | Oui (multi-tenants) | Oui (son org.) | Oui (équipes gérées) | Non (`403`) |
| | Déclarer et configurer les **Connecteurs** (M365, Google Drive, MCP, Webhooks) | Oui (multi-tenants) | Oui (son org.) | Non (`403`) | Non (`403`) |
| **Administration** | Accéder à **Administration**, **Modèles IA**, **Gestion des prompts**, **Paramétrage Builder**, **Theme Studio**, **Centre de traduction** et **Configuration** (dont **Identité & SSO**) | Oui | Non (`403`) | Non (`403`) | Non (`403`) |

---

## 2. Invariants de sécurité associés à la matrice

* **Verrous d'annuaire :** Lorsqu'une organisation utilise **SCIM v2.0** ou le **Group Mapping**, les champs d'identité synchronisés et les rôles/équipes issus de l'annuaire sont verrouillés contre toute édition locale pour l'ensemble des gestionnaires.
* **Zéro élévation Administrateur plateforme :** Le rôle **Administrateur plateforme** ne peut jamais être attribué par des claims SSO, des groupes SCIM, des règles de Group Mapping ou des actions groupées sur les utilisateurs.
* **Confidentialité des conversations privées :** Les fils privés **Power Chat**, les mémoires personnelles d'Agent et les artefacts issus de chats privés demeurent accessibles exclusivement à leur créateur.
* **Gouvernance non contournable :** Tous les rôles, y compris les gestionnaires et les Administrateurs plateforme, sont soumis aux politiques de sécurité effectives, au filtrage DLP/PII et à la journalisation inviolable lors des exécutions IA natives.
