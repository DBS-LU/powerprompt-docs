---
title: "Vue d'ensemble"
description: "Structure de navigation, types d'actifs IA gouvernés, hiérarchie organisationnelle et formules B2B de Power Prompt."
---

Power Prompt est une plateforme B2B de gouvernance de l'IA, de gestion du cycle de vie des actifs IA, d'exécution multi-modèles et d'orchestration de processus agentiques. Elle est disponible en mode SaaS hébergé en Europe et en déploiement On-Premise.

---

## 1. Structure de la navigation

La barre latérale gauche est organisée en quatre sections fonctionnelles, complétées en bas de menu par l'**Espace personnel**. Chaque section peut être ouverte ou repliée indépendamment.

| Section du menu | Modules disponibles | Public concerné |
|---|---|---|
| **Outils** | **Power Chat**, **Builder** (*Architecte de prompt*, *Optimisation de prompt*, *Architecte de compétence*), **Convertisseur** | Tous les utilisateurs authentifiés |
| **Actifs** | **Prompts** (*Prompts*, *Modèles*), **Compétences**, **Agents**, **Processus**, **Connaissances** | Tous les utilisateurs authentifiés (actions encadrées par rôle) |
| **Opérations** | **Exécutions** (*Processus*, *Boîte d'approbation*, *Journal d'exécution*), **Utilisation & coûts** (*Utilisation IA*, *FinOps*, *Quotas & budgets*, *Clés API*, *Journaux d'activité*), **Stratégie IA** (*Adoption & ROI*, *Gouvernance & risques*, *Modèle de valeur*), **Gouvernance** (*Politiques de sécurité*, *Outils*, *Règles DLP & PII*, *Registre EU AI Act*, *Journal d'audit*, *RGPD & rétention*), **Organisation** (*Organisations*, *Équipes*, *Utilisateurs*, *Espaces de travail*, *Clés API*, *Connecteurs*) | Gestionnaires d'équipe, Gestionnaires d'organisation, Administrateurs plateforme (accès limité pour les Utilisateurs standards à leurs propres validations et exécutions) |
| **Administration** | **Administration**, **Modèles IA**, **Gestion des prompts**, **Paramétrage Builder**, **Theme Studio**, **Centre de traduction**, **Configuration** | Administrateurs plateforme uniquement (masquée pour les autres rôles) |
| **Espace personnel** | **Profil**, **Sécurité**, **Préférences**, **Extensions**, **Intégrations** | Tous les utilisateurs authentifiés |

---

## 2. Les six types d'actifs IA gouvernés

Power Prompt gère six catégories d'actifs au sein d'un cycle de vie et d'un système d'audit unifiés :

| Type d'actif | Rôle | Emplacement dans l'interface |
|---|---|---|
| **Prompt** | Modèle d'instruction réutilisable intégrant des `{{variables}}` dynamiques et jusqu'à 4 tags. | **Actifs > Prompts** |
| **Compétence (Skill)** | Méthode opératoire réutilisable (procédure Markdown, données et livrables structurés optionnels, connaissances associées et outils gouvernés). | **Actifs > Compétences** |
| **Agent** | Assistant spécialisé réunissant des instructions système (posture), des compétences optionnelles, des bases de connaissances, des outils et une mémoire personnelle activable. | **Actifs > Agents** |
| **Processus** | Workflow BPMN 2.0 multi-étapes combinant tâches humaines (formulaires d'approbation), tâches de compétence, tâches d'agent, tâches systèmes et passerelles conditionnelles ou parallèles. | **Actifs > Processus** |
| **Connaissances** | Base de connaissances RAG gouvernée (notes Markdown structurées ou documents importés, extraits en mémoire vive et indexés pour la recherche hybride). | **Actifs > Connaissances** |
| **Politique de sécurité** | Politique organisationnelle fixant les règles obligatoires, le filtrage DLP & PII, la rétention du chat et les seuils de validation humaine (HITL). | **Opérations > Gouvernance > Politiques de sécurité** |

---

## 3. Hiérarchie organisationnelle et classification

Chaque actif est rattaché à une hiérarchie multi-tenant stricte qui détermine les droits d'accès, l'héritage des clés API fournisseurs, la disponibilité des connecteurs et l'imputation des coûts :

```mermaid
graph TD
    Org["Organisation (Tenant, Politiques, Connecteurs, Quota de sièges)"]
    Team["Équipe (Unité opérationnelle, Centre de coût, Clés IA)"]
    WS["Espace de travail (Conteneur collaboratif)"]
    Cat["Catégorie (Prompts uniquement)"]
    Asset["Actif gouverné (Prompt, Compétence, Agent, Processus, Connaissances)"]

    Org --> Team
    Team --> WS
    WS --> Cat
    Cat --> Asset
    WS --> Asset
```

* **Un compte, une organisation :** chaque compte utilisateur appartient à une seule organisation active à un instant donné, ce qui garantit un cloisonnement strict entre organisations.
* **Classification et visibilité :** le bouton **Classification** présent dans chaque éditeur d'actif permet de choisir l'emplacement (**Équipe**, **Espace de travail**, et **Catégorie** pour les Prompts). Pour les Compétences, Agents, Processus et Connaissances, il permet également de régler la visibilité après publication (**Moi uniquement**, **Équipe** ou **Toute l'organisation**).
* **Gouvernance des Prompts :** un Prompt en brouillon initial est visible uniquement par son auteur (et en lecture seule par les managers à des fins d'audit). Une fois publié, il est accessible aux membres autorisés de son espace de travail et de sa catégorie.

---

## 4. Formules d'abonnement (100 % B2B)

Power Prompt fonctionne exclusivement selon des formules B2B. Toutes les formules reposent sur un modèle **BYOK (*Bring Your Own Key*)** pour l'exécution des modèles IA : aucune clé de fournisseur IA externe n'est pré-injectée dans une organisation cliente.

| Formule | Sièges inclus | Usage cible | Caractéristiques principales |
|---|---|---|---|
| **PRO** | 1 siège (conteneur individuel isolé) | Consultants indépendants, experts métier et professionnels en solo | Accès complet aux sections **Outils**, **Actifs** et à l'**Espace personnel** dans une organisation dédiée à un utilisateur. |
| **TEAM** | 20 sièges par défaut (ajustables) | Directions métier, PME et organisations multi-équipes en SaaS européen | Gestion multi-équipes, espaces de travail partagés, budgets et quotas FinOps, connecteurs OAuth 2.0/2.1, politiques de sécurité, DLP/PII et registre EU AI Act. |
| **ENTERPRISE** | Capacité sur mesure | Organisations régulées et grands comptes (SaaS ou On-Premise) | Ensemble des fonctions TEAM, complété par le SSO d'entreprise (**OIDC** / **SAML 2.0**), le provisioning annuaire **SCIM v2.0**, le Group Mapping et l'option de déploiement On-Premise avec passerelles IA locales (**Ollama**, **vLLM**). |

---

## 5. Principes de cycle de vie et d'exécution

* **Édition directe et brouillon automatique :** les actifs suivent une numérotation à deux chiffres (`1.0`, `1.1`, `2.0`). Modifier une version publiée crée automatiquement un brouillon de travail sans perturber la version active en production. La publication promeut le brouillon en version mineure (`+0.1`) ou majeure (`+1.0`) immuable.
* **Routage de modèles flexible :** chaque Prompt, Compétence ou Agent peut rester agnostique du modèle, proposer un modèle recommandé ou verrouiller un modèle autorisé lorsqu'une reproductibilité stricte est attendue.
* **Traçabilité et contrôle unifiés :** chaque exécution lancée depuis **Power Chat**, **Builder**, **Processus**, l'extension navigateur ou l'API d'intégration est évaluée au regard des politiques de sécurité actives puis consignée dans **Opérations > Exécutions > Journal d'exécution** et **Opérations > Utilisation & coûts**.
