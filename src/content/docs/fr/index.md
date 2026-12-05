---
title: Documentation Power Prompt
description: Manuel officiel utilisateur, manager, administrateur et IT de la plateforme Power Prompt de gouvernance IA et d'orchestration agentique.
template: splash
hero:
  tagline: Manuel d'utilisation, d'exploitation, d'administration et de déploiement pour gérer vos prompts, compétences, agents, bases de connaissances, processus BPMN et règles de gouvernance IA.
  actions:
    - text: Démarrage rapide
      link: /fr/getting-started/overview/
      icon: right-arrow
      variant: primary
    - text: Guide de déploiement On-Premise
      link: /fr/installation/on-premise/
      icon: external
      variant: secondary
    - text: Ouvrir l'application
      link: https://app.powerprompt.eu
      icon: external
      variant: minimal
    - text: Site officiel
      link: https://powerprompt.eu/fr
      icon: external
      variant: minimal
---

## Par où commencer par objectif

| Objectif | Point d'entrée |
|---|---|
| Choisir entre Prompt, Compétence, Agent, Processus ou base de Connaissances | [Quel composant choisir ?](/fr/getting-started/choosing-the-right-component/) |
| Lancer une discussion multi-modèles gouvernée ou analyser un document | [Power Chat & Convertisseur](/fr/user-guide/power-chat/) |
| Mettre en service une organisation, ses équipes, espaces et clés API BYOK | [Embarquement Team & Enterprise](/fr/getting-started/onboarding-team/) |
| Connecter Microsoft 365 (SharePoint, Outlook), Google Drive ou MCP | [Connecteurs : M365, Google Drive & MCP](/fr/manager-guide/connectors/) |
| Configurer les politiques de sécurité, règles DLP et conformité EU AI Act | [Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/) |
| Résoudre un blocage, un connecteur manquant, un quota ou un message d'erreur | [Dépannage et messages fréquents](/fr/references/troubleshooting/) |

## Documentation par profil

Sélectionnez la section correspondant à votre rôle dans Power Prompt :

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">

:::note[1. Guide Utilisateur]
Pour les collaborateurs créant et exécutant des actifs IA gouvernés au quotidien (**Outils**, **Actifs** et **Espace personnel**).
* **[Power Chat & Convertisseur](/fr/user-guide/power-chat/)** : chat multi-modèles gouverné (`/Prompts`, `@Agents`, `#Connaissances`, pièces jointes en RAM) et conversion documentaire en Markdown.
* **[Builder : Prompt & Skill Architect](/fr/user-guide/prompt-lab/)** : Architecte de prompt, Optimisation de prompt et Architecte de compétence (conversion SOP et `SKILL.md`).
* **[Prompts](/fr/user-guide/creating-prompts/)**, **[Bibliothèque & tags](/fr/user-guide/categories-and-library/)**, **[Variables](/fr/user-guide/templates-and-variables/)** et **[Modèles](/fr/user-guide/template-catalog/)** : rédaction complète, catégories, variables `{{...}}`, onglet Modèles et import CSV.
* **[Compétences (Skills) & packages](/fr/user-guide/skills/)** : procédures SOP sans état, outils gouvernés, livrables structurés, import `.zip` et tiroir de test.
* **[Agents IA & mémoire personnelle](/fr/user-guide/agents/)** : instructions système en ligne, compétences liées, connaissances et outils hérités, modèles et mémoire utilisateur.
* **[Bases de connaissances & RAG](/fr/user-guide/knowledge/)** : ingestion documentaire en RAM, notes internes, connecteurs fédérés, recherche hybride et Laboratoire de test.
* **[Processus BPMN 2.0 & exécutions](/fr/user-guide/processes/)** : studio visuel BPMN, import SOP par IA, tâches humaines, branches parallèles et Exécuteur de processus.
* **[Versionnement](/fr/user-guide/versioning-and-history/)**, **[Tests](/fr/user-guide/testing-and-evaluation/)**, **[Collaboration](/fr/user-guide/collaboration-and-comments/)**, **[Intégrations OAuth](/fr/user-guide/personal-integrations/)** et **[Extensions](/fr/user-guide/browser-extension/)** : brouillon auto, liens OAuth 2.1, extension navigateur et complément Microsoft 365.
:::

:::note[2. Guide Manager]
Pour les Gestionnaires d'organisation et Gestionnaires d'équipe pilotant **Opérations** (organisation, connecteurs, gouvernance, exécutions, FinOps et stratégie IA).
* **[Organisation & équipes](/fr/manager-guide/organization-and-teams/)**, **[Utilisateurs](/fr/manager-guide/users-management/)** et **[Espaces de travail](/fr/manager-guide/workspaces-management/)** : équipes, verrous annuaire, quotas de sièges et cloisonnement des espaces.
* **[Clés IA & fournisseurs (BYOK)](/fr/manager-guide/team-api-keys/)** : clés chiffrées d'organisation et d'équipe, héritage et passerelles souveraines.
* **[Connecteurs : M365, Google Drive & MCP](/fr/manager-guide/connectors/)** : guides pas à pas Entra ID et Google Workspace BYOA, serveurs MCP distants et Webhooks d'action.
* **[Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/)** : politiques Most Restrictive Wins, outils, règles DLP/PII, registre EU AI Act, journal d'audit et RGPD.
* **[Centre d'exécution & HITL](/fr/manager-guide/executions-and-approvals/)** : suivi BPMN en direct, Boîte d'approbation, traces détaillées et certificats d'audit EU AI Act.
* **[Utilisation, FinOps & quotas](/fr/manager-guide/cost-tracking/)** et **[Stratégie IA & ROI](/fr/manager-guide/ai-strategy/)** : imputation EUR, budgets mensuels, télémétrie clés API, adoption et Modèle de valeur.
:::

:::note[3. Guide Administrateur]
Pour les Administrateurs plateforme exploitant **Administration** en déploiement On-Premise ou dédié.
* **[Administration de la plateforme](/fr/admin-guide/platform-governance/)** : console globale, Paramétrage Builder, Gestion des prompts, Centre de traduction, Theme Studio, Emails et Tags de Prompts.
* **[Identité d'entreprise, SSO & SCIM](/fr/admin-guide/identity-and-sso/)** : fédération OIDC et SAML 2.0, provisionnement JIT et SCIM v2.0, Group Mapping, Enforce SSO et secours Break-Glass.
* **[Clés système, modèles & passerelles](/fr/admin-guide/system-api-keys/)** : configuration des passerelles fournisseurs, clés API système chiffrées et modèles système avec modèles de repli isolés.
* **[Modèles IA autorisés](/fr/admin-guide/authorized-ai-models/)** : liste blanche, synchronisation catalogue multi-fournisseurs, tarifs EUR résilients et bascule à deux niveaux.
* **[Matrice des rôles & permissions RBAC](/fr/admin-guide/rbac-matrix/)** : tableau complet des droits sur les quatre rôles et l'ensemble des modules v2.
* **[Sécurité, audit & conformité](/fr/admin-guide/security-compliance/)** : chiffrement, journal d'audit inviolable, politiques DLP & PII, EU AI Act et RGPD.
:::

:::note[4. Guide IT & Infrastructure]
Pour les équipes IT, administrateurs systèmes et intégrateurs déployant ou connectant Power Prompt.
* **[Architecture système générale](/fr/architecture/system-overview/)** : pile applicative, isolation multi-tenant, extraction documentaire en mémoire vive et flux de données.
* **[Guide de déploiement On-Premise](/fr/installation/on-premise/)** : déploiement conteneurisé, reverse proxy Nginx TLS, passerelles IA locales et prérequis connecteurs.
* **[Clés et secrets On-Premise](/fr/installation/secrets-management/)** : génération des clés cryptographiques et durcissement du fichier d'environnement.
* **[Réseau et CORS Datacenter](/fr/installation/datacenter-cors/)** : validation des origines, en-têtes reverse proxy et configuration réseau.
* **[API d'intégration & automatisation](/fr/api/platform-core-api/)** : exécution externe d'actifs gouvernés, suivi d'exécution et ingestion de télémétrie.
:::

</div>

## Références et démarrage

* **[Rôles & droits d'accès](/fr/getting-started/roles/)** : périmètre des rôles Utilisateur, Gestionnaire d'équipe, Gestionnaire d'organisation et Administrateur plateforme.
* **[Embarquement Team & Enterprise](/fr/getting-started/onboarding-team/)** : étapes de mise en service d'une organisation.
* **[Offre PRO & Espace personnel](/fr/getting-started/personal-account/)** : fonctionnement d'un compte individuel PRO et réglages de l'Espace personnel.
* **[Connexion & sécurité du compte](/fr/getting-started/account-security/)** : authentification locale, SSO d'entreprise, double authentification MFA et gestion des sessions.
* **[Bonnes pratiques](/fr/references/best-practices/)**, **[Dépannage](/fr/references/troubleshooting/)** et **[Glossaire](/fr/references/glossary-and-checklist/)** : repères méthodologiques, résolution des blocages courants et définitions.
