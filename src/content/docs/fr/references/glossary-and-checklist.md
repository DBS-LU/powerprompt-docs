---
title: "Glossaire et checklists de démarrage"
description: "Définitions de référence des concepts Power Prompt v2 et checklists opérationnelles de mise en service par rôle."
---

Utilisez ce glossaire et ces checklists par rôle comme repère opérationnel lors du déploiement et de la prise en main de Power Prompt.

---

## 1. Glossaire terminologique

| Terme | Définition opérationnelle |
|---|---|
| **Prompt** | Instruction gouvernée en langage naturel rangée dans une hiérarchie obligatoire **Équipe > Espace de travail > Catégorie**, paramétrable avec des `{{variables}}` et jusqu'à `4` tags. |
| **Modèle de prompt (Template)** | Gabarit réutilisable consultable dans **Actifs > Prompts > Modèles** et importable par CSV pour démarrer rapidement dans un espace de travail. |
| **Variable dynamique (`{{...}}`)** | Champ variable inséré dans un Prompt générant automatiquement un formulaire structuré dans **Power Chat**, la modale de test, l'extension navigateur et le complément Microsoft 365. |
| **Compétence (Skill)** | Procédure opératoire réutilisable et sans état (SOP Markdown) sans persona, associant bases de connaissances, outils gouvernés, règles de modèle et format de livrable (`Markdown libre`, `JSON structuré`, `Hybride`). |
| **Agent IA** | Assistant spécialisé multi-tours réunissant Instructions système et persona en ligne, Compétences optionnelles, bases de connaissances directes et héritées, outils gouvernés, routage de modèle et mémoire personnelle optionnelle. |
| **Mémoire personnelle utilisateur** | Mémoire long terme d'Agent activable en option (`OFF` par défaut), strictement isolée par utilisateur (préférences `Sémantiques` et résumés `Épisodiques`), filtrée par DLP avant stockage, expirant après 90 jours sauf épinglage et entièrement contrôlée par l'utilisateur. |
| **Base de connaissances (RAG)** | Référentiel documentaire gouverné (**Collection de documents** extraits en RAM, **Note & règle interne** ou connecteur fédéré en lecture seule) indexé en recherche hybride (vecteur + mots-clés RRF) et testable dans le **Laboratoire de test & requêtes**. |
| **Processus BPMN 2.0** | Flux métier visuel multi-étapes orchestrant **Tâches Compétence**, **Tâches Agent**, **Tâches Humaines** (formulaires de décision), **Tâches Système** et passerelles `XOR` / `AND` / `Inclusives`, compatible XML BPMN 2.0 et import SOP par IA. |
| **Supervision humaine (HITL)** | Pause d'approbation humaine déclenchée par une Politique de sécurité ou une **Tâche Humaine** BPMN, traitée dans **Opérations > Exécutions > Boîte d'approbation** avec verrou atomique d'exécution unique. |
| **Power Chat** | Espace conversationnel multi-modèles gouverné (**Outils > Power Chat**) prenant en charge `/Prompts`, `@Agents`, `#Connaissances`, pièces jointes en RAM, historique sauvegardé ou éphémère et livrables chiffrés. |
| **Builder** | Atelier de conception assistée (**Outils > Builder**) réunissant **Architecte de prompt**, **Optimisation de prompt** et **Architecte de compétence** (dont conversion SOP / `SKILL.md`). |
| **Édition directe et brouillon automatique** | Cycle de versionnement unifié (Prompts, Compétences, Agents, Connaissances, Politiques) : éditer une version publiée `1.0` crée automatiquement un unique brouillon isolé (`1.1`) sans perturber la production jusqu'à publication (`+0.1` ou `+1.0`). |
| **Résolution sur la dernière version publiée** | Règle d'exécution dynamique garantissant que les Agents, Compétences et Processus exécutent toujours la dernière version publiée des sous-actifs liés sans jamais exposer de brouillons en production. |
| **Politique de sécurité et `Most Restrictive Wins`** | Modèle de sécurité côté serveur (`Standard`, `Strict`, `Critique`) fusionné de manière déterministe entre socle plateforme, défaut d'organisation, équipes de l'utilisateur et équipe propriétaire de l'actif en retenant la règle la plus stricte sur chaque dimension. |
| **Garde-fous DLP & PII** | Moteur déterministe sur 5 points de contrôle combinant 5 détecteurs PII algorithmiques natifs (`IBAN`, `Carte bancaire`, `SSN`, `Téléphone`, `E-mail`), listes de mots clés et expressions régulières **Google RE2** en temps linéaire. |
| **Clés BYOK vs Clés API système** | Les clés **BYOK** (**Opérations > Organisation > Clés API**) alimentent toutes les exécutions IA métier ; les **Clés API système** (**Administration > Configuration**) alimentent les services internes comme Builder sans consommer les quotas clients. |
| **Connecteurs BYOA et Intégrations personnelles** | Applications Microsoft 365 / Google Drive propres à l'entreprise (**Bring Your Own App**), serveurs MCP distants et Webhooks gouvernés dans **Opérations > Gouvernance > Outils** ; chaque utilisateur lie son compte OAuth 2.1 dans **Espace personnel > Intégrations**. |
| **Journal d'exécution et Certificat d'audit** | Registre en ajout seul de toutes les exécutions natives et externes (**Opérations > Exécutions > Journal d'exécution**) avec trace en cascade et certificat JSON exportable aligné EU AI Act Article 12. |
| **Administrateur Break-Glass** | **Gestionnaire d'organisation** actif désigné avec mot de passe local et MFA TOTP stricte, obligatoire avant l'activation d'**Enforce SSO**, ouvrant une session de secours auditée de 30 minutes en cas de panne d'IdP. |

---

## 2. Checklists opérationnelles de mise en service

### 2.1 Administrateur plateforme / IT (Dédié et On-Premise)

| Étape de mise en service | Statut |
|---|:---:|
| Reverse proxy TLS, origines CORS et secrets cryptographiques configurés selon les guides On-Premise | [ ] |
| **Administration > Configuration > Passerelles fournisseurs** paramétrées (cloud et/ou `Ollama`/`vLLM` local) | [ ] |
| **Clés API système** et **Modèles système** (avec **Modèles de repli** isolés) enregistrés et testés | [ ] |
| Liste blanche **Administration > Modèles IA** activée et catalogue synchronisé avec les tarifs EUR | [ ] |
| Configuration SMTP vérifiée dans **Configuration > Emails** (invitations, MFA, notifications HITL) | [ ] |
| Si SSO d'entreprise activé : OIDC/SAML testé en bac à sable (`Tester la configuration SSO`), compte Break-Glass désigné avec MFA TOTP, SCIM v2.0 et Group Mapping vérifiés avant d'activer `Enforce SSO` | [ ] |

---

### 2.2 Gestionnaire d'organisation et Gestionnaire d'équipe

| Étape de mise en service | Statut |
|---|:---:|
| Équipes et Espaces de travail créés dans **Opérations > Organisation** | [ ] |
| Collaborateurs invités (ou synchronisés via SSO/SCIM) dans la limite du quota de sièges | [ ] |
| **Clés API fournisseurs IA (BYOK)** d'organisation et/ou d'équipe enregistrées et testées | [ ] |
| **Politiques de sécurité** par défaut et d'équipes (`Standard`, `Strict`, `Critique`) vérifiées dans **Opérations > Gouvernance** | [ ] |
| **Règles DLP & PII** personnalisées testées dans le simulateur ; option **4 yeux** activée si 2+ Gestionnaires d'organisation actifs | [ ] |
| **Connecteurs** externes (M365 Entra BYOA, Google Drive Internal BYOA, MCP, Webhooks) déclarés et habilités par équipe/opération dans **Gouvernance > Outils** | [ ] |
| **Quotas & budgets** mensuels définis dans **Opérations > Utilisation & coûts** | [ ] |
| Taux horaires du **Modèle de valeur** calibrés dans **Opérations > Stratégie IA > Modèle de valeur** | [ ] |
| Agents et Processus publiés qualifiés dans **Opérations > Gouvernance > Registre EU AI Act** | [ ] |

---

### 2.3 Utilisateur standard

| Premiers pas | Statut |
|---|:---:|
| Compte activé (par invitation ou SSO d'entreprise) et **MFA TOTP** activée dans **Espace personnel > Sécurité** | [ ] |
| Équipe et Espace de travail actifs vérifiés dans la carte **Contexte & Gouvernance** de **Power Chat** (pour les comptes multi-espaces) | [ ] |
| Comptes OAuth personnels autorisés (Microsoft 365, Google Drive, MCP) reliés dans **Espace personnel > Intégrations** si nécessaire | [ ] |
| Prise en main de **Outils > Power Chat** (`/Prompts`, `@Agents`, `#Connaissances`, pièces jointes en RAM) et **Outils > Convertisseur** | [ ] |
| Premier Prompt, Compétence ou Agent créé ou testé (via **Outils > Builder** en cas de démarrage depuis une SOP) | [ ] |
| **Extension navigateur** et/ou **Complément Microsoft 365** installés depuis **Espace personnel > Extensions** | [ ] |
