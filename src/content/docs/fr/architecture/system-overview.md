---
title: "Architecture système générale"
description: "Vue d'ensemble des composants de Power Prompt, de l'isolation multi-tenant, du traitement documentaire en mémoire vive, des pipelines de gouvernance et des modes de déploiement."
---

Ce document présente l'architecture générale de Power Prompt, ses composants d'exécution modulaires, ses garanties d'isolation multi-tenant et ses modèles de déploiement.

---

## 1. Socle technologique

Power Prompt sépare l'interface utilisateur, le moteur API/gouvernance et la persistance relationnelle et vectorielle en couches distinctes prêtes pour la conteneurisation :

| Couche | Technologie | Rôle |
|---|---|---|
| **Application Web (Frontend)** | **Next.js 16** (export statique), **React 19**, TypeScript | Interface web statique pré-compilée servie derrière Nginx avec en-têtes stricts de sécurité (CSP, HSTS) et zéro exposition de rendu serveur au runtime. |
| **Moteur API & exécution (Backend)** | **Node.js 24 LTS**, **Fastify 5**, TypeScript | API REST, passerelle multi-LLM, contrôle des politiques de sécurité et DLP/PII, moteur d'agents, moteur de processus BPMN 2.0, moteur de connecteurs OAuth 2.0/2.1 et journal d'audit immuable. |
| **Base de données & recherche vectorielle** | **PostgreSQL 17** avec **pgvector** | Stockage relationnel ACID, isolation logique par organisation, recherche hybride RAG (similarité vectorielle + recherche plein texte), coffre chiffré des livrables et partitions d'audit en ajout seul. |
| **Extraction documentaire** | Moteur intégré en mémoire vive (**Anydoc**) | Extrait le texte et les tableaux des fichiers PDF, Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), HTML, CSV et Markdown strictement en RAM, sans écriture temporaire sur disque et sans stockage objet externe (aucun serveur S3/MinIO requis). |
| **Bac à sable de calcul isolé** | Environnement d'exécution éphémère isolé | Exécute les calculs financiers et statistiques déterministes sans accès réseau, sans accès disque et sans mémoire partagée, avec plafonds stricts mémoire (`64 Mo`) et CPU (`1 000 ms`). |
| **Clients intégrés** | Extension navigateur (MV3) & complément Microsoft 365 | Accès direct aux prompts et actifs autorisés depuis les principaux navigateurs ainsi que Word, Excel, PowerPoint et Outlook. |

---

## 2. Flux de données conceptuel

Chaque requête interactive, boucle d'agent, étape BPMN ou appel API externe traverse la même chaîne d'authentification, de contrôle d'accès, de gouvernance et d'audit :

```mermaid
graph TD
    ClientWeb["Interface Web (SPA statique)"]
    ClientExt["Extension navigateur & complément M365"]
    ClientAPI["Intégrations externes (API REST / Déclencheurs)"]

    Proxy["Reverse Proxy durci (TLS 1.3 / CSP / HSTS)"]
    API["API & Contrôle d'accès (JWT / SSO / RBAC / Rate Limit)"]
    Policy["Passerelle de gouvernance & contrôle DLP/PII"]
    Runtime["Moteur d'exécution (Chat, Compétences, Agents, BPMN 2.0)"]
    Anydoc["Extraction documentaire en mémoire vive (RAM uniquement)"]

    DB[("PostgreSQL 17 + pgvector (Actifs, RAG, Coffre chiffré, Journal d'audit)")]
    LLM["Passerelles IA autorisées (Cloud UE / Ollama & vLLM locaux)"]
    Connectors["Connecteurs externes (OAuth 2.0/2.1 M365, Google Drive, MCP, Webhooks)"]

    ClientWeb --> Proxy
    ClientExt --> Proxy
    ClientAPI --> Proxy
    Proxy --> API
    API --> Policy
    Policy --> Runtime
    Runtime --> Anydoc
    Runtime <--> DB
    Runtime --> LLM
    Runtime --> Connectors
```

### Garanties de la chaîne d'exécution

1. **Inspection avant envoi :** les invites entrantes, extraits de pièces jointes et passages RAG sont évalués au regard de la politique de sécurité effective de l'organisation (combinant la politique par défaut et les politiques d'équipe selon le principe de la règle la plus restrictive) puis inspectés par le moteur DLP/PII avant toute transmission vers un modèle IA.
2. **Quarantaine des contenus externes :** les données extraites de documents importés, de bases de connaissances ou de connecteurs externes sont isolées dans des balises dédiées afin de limiter les risques d'injection de prompt indirecte.
3. **Points de contrôle humain (HITL) :** les opérations sensibles d'outils externes ou les tâches humaines BPMN suspendent l'exécution, sauvegardent l'état et attendent une validation humaine explicite avant de reprendre.
4. **Chiffrement des livrables générés :** les fichiers produits par les outils natifs (Word, Excel, PowerPoint, graphiques, jusqu'à `25 Mo`) sont chiffrés en `AES-256-GCM` par organisation dans PostgreSQL et délivrés uniquement aux utilisateurs autorisés.
5. **Audit immuable et comptabilité FinOps :** les traces d'exécution, empreintes de politiques, modèles résolus, volumes de tokens et coûts en euros sont consignés dans le journal d'exécution en ajout seul, en complément du journal d'audit de sécurité chaîné et signé cryptographiquement.

---

## 3. Modèle d'isolation multi-tenant

Power Prompt repose sur un cloisonnement logique strict entre organisations :

* **Invariant `1 Compte = 1 Organisation` :** chaque compte utilisateur actif appartient à une unique organisation, supprimant toute ambiguïté d'attribution de droits inter-organisations.
* **Chiffrement dérivé par organisation :** les secrets d'organisation (clés API fournisseurs IA, secrets MFA, jetons OAuth 2.0/2.1 et livrables générés) sont chiffrés en `AES-256-GCM` avec des clés dérivées via `HKDF-SHA256` par organisation (et par contexte utilisateur/connecteur pour les jetons OAuth délégués).
* **Cloisonnement hiérarchique :** l'accès aux espaces de travail, aux actifs, aux budgets et aux clés API suit strictement la hiérarchie `Organisation -> Équipe -> Espace de travail`, vérifiée côté serveur sur chaque requête.
* **Étanchéité OAuth délégué :** les jetons OAuth personnels sont liés à l'utilisateur initiateur et systématiquement refusés (`HTTP 403`) sur les exécutions autonomes en arrière-plan (déclencheurs planifiés ou appels API externes) afin de prévenir toute délégation non autorisée.

---

## 4. Modes de déploiement

Power Prompt propose deux topologies de production reposant sur le même code et les mêmes garanties de sécurité :

* **SaaS européen managé (`app.powerprompt.eu`) :** hébergé en centres de données européens avec réplication haute disponibilité PostgreSQL, sauvegardes chiffrées et segmentation réseau.
* **On-Premise / Cloud privé auto-hébergé :** déployé dans le datacenter ou le cloud privé souverain du client via Docker Compose ou serveurs Linux, compatible avec un reverse proxy HTTPS interne, le SSO/SCIM d'entreprise et les passerelles d'inférence locales (**Ollama**, **vLLM**, **Azure OpenAI** privé). Consultez le [Guide de déploiement On-Premise](/fr/installation/on-premise/) pour la procédure complète.
