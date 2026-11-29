---
title: "Centre d'exécution et approbations HITL"
description: "Superviser les processus BPMN en cours, traiter les validations humaines dans la Boîte d'approbation, analyser les traces chronologiques et exporter les certificats d'audit dans Opérations > Exécutions."
---

La section **Opérations > Exécutions** constitue le poste de supervision temps réel pour suivre les processus BPMN 2.0 en production, traiter les demandes de validation humaine (**HITL**, *Human-in-the-Loop*) et auditer l'ensemble des exécutions enregistrées depuis le moteur natif Power Prompt comme depuis les orchestrateurs externes.

---

## 1. Périmètre d'accès et confidentialité

**Opérations > Exécutions** s'organise autour de **trois onglets** : **Processus**, **Boîte d'approbation** et **Journal d'exécution**. La visibilité suit strictement votre rôle :
* **Utilisateur standard :** Consulte ses propres exécutions et traite les approbations HITL qui lui sont assignées.
* **Gestionnaire d'équipe :** Supervise les exécutions, processus et approbations de ses équipes gérées, et administre les déclencheurs planifiés et clés API d'exécution de ses équipes.
* **Gestionnaire d'organisation :** Supervise l'ensemble des équipes et espaces de son organisation et télécharge les certificats d'audit.
* **Administrateur plateforme :** Dispose d'une vue d'audit multi-organisations.

> **Important :** **Confidentialité des conversations privées :** Les exécutions et artefacts générés dans une conversation privée **Power Chat** d'un collaborateur restent strictement privés à leur créateur et ne sont jamais exposés aux Gestionnaires d'équipe ni aux Gestionnaires d'organisation.

---

## 2. Onglet 1 : `Processus` (vue Master-Detail temps réel)

![Centre d'exécutions regroupant les onglets Processus, Boîte d'approbation et Journal d'exécution avec suivi des coûts en EUR](/images/v2/fr/executions-center.png)

L'onglet **Processus** offre un écran de suivi en deux colonnes (`35 %` gauche / `65 %` droite) pour vos processus BPMN 2.0 publiés :
* **Colonne gauche :** Liste filtrable des processus publiés et de leurs exécutions actives ou récentes (`En cours`, `En attente d'approbation`, `Terminé`, `Échoué`, `Annulé`), avec lancement direct ou bascule vers l'[Exécuteur de processus](/fr/user-guide/processes/).
* **Colonne droite :** Chronologie en direct étape par étape, sorties intermédiaires dépliables, formulaires de **Tâche Humaine** traitables directement dans la vue, livrable final mis en forme et téléchargement sécurisé des artefacts chiffrés (`.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`, jusqu'à `25 Mo`).

### Déclencheurs planifiés (Cron)
Les Gestionnaires d'équipe (sur leurs équipes gérées), Gestionnaires d'organisation et Administrateurs plateforme peuvent planifier l'exécution récurrente de processus publiés partagés :
* Les exécutions planifiées tournent sous un **principal autonome** associé à un utilisateur responsable désigné et à une équipe propriétaire pour l'imputation FinOps et la conformité EU AI Act Art. 14.
* Si l'utilisateur responsable est suspendu ou désactivé, ses déclencheurs planifiés sont mis en pause automatiquement.
* Les exécutions planifiées autonomes ne peuvent pas appeler de connecteurs OAuth 2.1 personnels (voir [Connecteurs : M365, Google Drive & MCP](/fr/manager-guide/connectors/)).

---

## 3. Onglet 2 : `Boîte d'approbation` (supervision humaine HITL)

La **Boîte d'approbation** regroupe toutes les exécutions en pause (`En attente d'approbation`) nécessitant une décision humaine avant de poursuivre.

### Deux origines de demandes HITL
1. **Porte HITL de politique de sécurité :** Déclenchée automatiquement lorsque la politique effective impose une validation humaine avant l'appel d'un outil d'écriture ou externe, ou avant la restitution d'une sortie finale. Affiche l'outil ou la sortie visée, ses arguments structurés et l'empreinte de la politique active.
2. **Tâche Humaine de processus BPMN :** Déclenchée par un nœud **Tâche Humaine** dans un processus BPMN 2.0. Affiche le **Contexte de revue** en lecture seule et le **Formulaire de décision humaine** typé (ainsi que le SLA cible éventuel).

### Examiner et reprendre en toute sécurité
1. Cliquez sur **Examiner et décider** sur une ligne en attente (ou utilisez le filtre **Résolu** pour consulter l'historique des décisions).
2. Vérifiez le contexte en lecture seule et complétez le formulaire (ou choisissez **Approuver et autoriser l'exécution** / **Rejeter et bloquer l'exécution** avec motif obligatoire).
3. Ajoutez éventuellement un **Commentaire d'audit / Justification** (filtré par les règles DLP actives et stocké dans une table séparée purgeable afin qu'un effacement RGPD n'altère jamais le registre immuable des décisions).
4. Validez :
   * **Verrou atomique d'exécution unique :** Empêche toute double validation concurrente si deux approbateurs ouvrent simultanément la même demande.
   * **Reprise idempotente des outils :** Lors de l'approbation d'un outil externe d'écriture, Power Prompt exécute l'appel une seule fois et poursuit directement vers la complétion finale sans jamais ré-exécuter l'écriture.
   * **Recontrôle monotone des politiques :** Si l'organisation a durci sa politique de sécurité pendant la suspension, les nouvelles règles plus strictes s'appliquent immédiatement à la reprise.

---

## 4. Onglet 3 : `Journal d'exécution` (traçabilité unifiée)

Le **Journal d'exécution** recense toutes les exécutions gouvernées, issues du moteur natif Power Prompt comme des orchestrateurs tiers raccordés via l'[API d'intégration](/fr/api/platform-core-api/).

### Couche supérieure : cinq cartes KPI opérationnelles et FinOps (`€ EUR`)
1. **Coût total (période) :** Réconcilié 1:1 avec **Opérations > Utilisation & coûts > FinOps** (`€ EUR`).
2. **Volume de `TOKENS` :** Répartition des tokens entrants, sortants et mis en cache.
3. **Exécutions et fiabilité :** Total des exécutions, échecs et taux de succès.
4. **En attente d'approbation :** Volume en attente HITL et délai médian de traitement.
5. **Budget d'équipe :** Jauge de consommation mensuelle face aux plafonds fixés dans **Opérations > Utilisation & coûts > Quotas & budgets**.

### Barre de filtres et badges d'origine d'inférence
Filtrez par texte libre (`Run ID`, identifiant de corrélation, nom d'actif, modèle, code d'erreur), **Équipe**, **Espace de travail**, **Utilisateur**, **Type d'actif** (`Prompt`, `Compétence`, `Agent`, `Processus`, `Connaissances`), **Origine d'inférence**, **Statut** et période, ou cliquez sur **Exporter CSV** :

| Badge d'origine d'inférence | Signification |
|---|---|
| **Interne Power Prompt** | Exécution opérée par le moteur natif Power Prompt avec application complète des politiques de sécurité et du filtrage DLP côté serveur. |
| **Externe (application tierce)** | Exécution pilotée à l'extérieur (par exemple `n8n`, `Power Automate` ou script métier) ayant résolu un actif et transmis sa télémétrie à Power Prompt. |
| **Proxy Power Prompt** | Appel tiers routé via le proxy d'inférence Power Prompt. |

---

## 5. Trace détaillée en cascade et certificats d'audit

### Tiroir de trace détaillée (`Trace`)
Un clic sur **Trace** sur n'importe quelle ligne ouvre un tiroir latéral droit sans masquer la barre de navigation gauche :
* **En-tête de provenance gouvernée :** Nom et version de l'actif exécuté, empreinte `SHA-256` vérifiée, empreinte de la politique effective résolue, modèle utilisé, périmètre de clé, tokens et coût en `€ EUR`.
* **Chronologie détaillée étape par étape :** Affiche chaque événement en ajout seul (`Politique résolue`, `Exécution démarrée`, `Actif résolu`, `Injection RAG` avec base, document, segment et score, `Outil invoqué`, `Compétence exécutée`, `Pause HITL`, `Reprise`, `Exécution terminée`).
* **Navigation parent-enfant :** Cliquez sur une exécution enfant (`Tâche Compétence`, `Tâche Agent`, `Sous-processus`) pour examiner sa propre chronologie tout en conservant le lien de retour vers l'exécution parente.
* **Confidentialité zéro-texte :** Les traces ne stockent aucun secret ni donnée sensible non masquée. Pour les rôles hors Administrateur plateforme, tout blocage de garde-fou affiche la mention sobre *Bloqué par la politique de sécurité*.

### Certificat d'audit (aligné EU AI Act Article 12)
Cliquez sur **Certificat d'audit** depuis le tableau ou le pied du tiroir de trace pour télécharger un certificat JSON vérifié regroupant :
1. Les identifiants d'exécution (`Run ID`, exécution parente, identifiant de corrélation, horodatages, source runtime, origine d'inférence).
2. La version d'actif gouverné, son empreinte `SHA-256` vérifiée et l'empreinte de l'instantané de politique effective.
3. La liste exacte des bases de connaissances RAG citées, leurs versions, documents et index de segments.
4. Le modèle IA résolu, le fournisseur, le périmètre de clé, le détail des tokens et le coût certifié en `€ EUR`.
5. Le relevé complet des décisions humaines HITL (type, empreinte de politique déclencheuse, identifiant pseudonymisé du valideur, issue, horodatage et empreinte du commentaire).
