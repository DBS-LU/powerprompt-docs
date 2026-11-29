---
title: "Processus BPMN 2.0 et exécutions"
description: "Concevoir, générer depuis une procédure SOP, valider, publier et exécuter des processus BPMN 2.0 gouvernés combinant compétences, agents IA, décisions humaines et connecteurs."
---

La section **Actifs > Processus** met à disposition un studio visuel **BPMN 2.0** et un moteur d'exécution pour orchestrer des chaînes métier répétables en plusieurs étapes. Un Processus combine des [Compétences](/fr/user-guide/skills/), des [Agents IA](/fr/user-guide/agents/), des étapes de décision humaine (**Tâches humaines**), des appels vers des systèmes externes (**Tâches système**) et des passerelles de routage conditionnelles ou parallèles sous gouvernance complète.

```mermaid
flowchart LR
    SRC["Création vierge, XML BPMN 2.0 ou import SOP"] --> STUDIO["Studio visuel BPMN 2.0"]
    STUDIO --> VAL["Validation structurelle et publication"]
    VAL --> RUN["Exécuteur de processus (IA, HITL et livrables)"]
```

---

## 1. Parcourir le catalogue (`Actifs > Processus`)

Ouvrez **Actifs > Processus** dans le menu latéral gauche pour consulter, créer, importer et lancer les processus de votre périmètre.

### Barre d'outils
* **Rechercher :** Filtre les processus par nom ou description.
* **Équipe et Espace de travail :** Restreint l'affichage à une équipe ou un espace collaboratif précis.
* **Filtres :** Menu compact combinant **Visibilité** (`Moi uniquement`, `Équipe`, `Toute l'organisation`) et **Statut** (`Publié`, `Brouillon`, `Archivé`).
* **Importer BPMN 2.0 :** Importe un fichier standard `.bpmn` / `.xml` BPMN 2.0.
* **Importer SOP / Document :** Génère un processus BPMN 2.0 structuré à partir d'une procédure interne ou d'un texte à l'aide d'un modèle IA autorisé.
* **Créer :** Ouvre un processus vierge dans le studio visuel.

### Actions du tableau
Chaque ligne propose des actions adaptées au statut et aux droits :
* **Exécuter (`▶`) :** Disponible sur les processus publiés pour lancer immédiatement une exécution dans l'**Exécuteur de processus**.
* **Éditer :** Ouvre le processus dans le studio visuel.
* **Dupliquer :** Clone le package de processus dans l'espace de travail choisi.
* **Supprimer :** Supprime le processus via la fenêtre de confirmation.

---

## 2. Trois façons de créer un processus

### 2.1 Partir d'un canevas vierge
Cliquez sur **Créer** pour ouvrir le studio avec un événement de démarrage par défaut, renseignez la **Classification** (`Équipe`, `Espace de travail` et visibilité `Moi uniquement`, `Équipe` ou `Toute l'organisation`), puis assemblez les étapes depuis la palette.

### 2.2 Importer et exporter au format standard BPMN 2.0 XML
Cliquez sur **Importer BPMN 2.0** pour charger un fichier OMG BPMN 2.0 `.bpmn` ou `.xml` issu d'outils de modélisation externes (Bizagi, Camunda, Signavio, etc.) :
* Préserve les types de tâches (`Tâche Compétence`, `Tâche Agent`, `Tâche Humaine`, `Tâche Système`, `Sous-processus`), la documentation de chaque tâche, événement et passerelle, les libellés de flux, les conditions, les flux par défaut et les événements de fin typés (`Terminé`, `Annulé`, `Erreur métier`).
* Conserve les coordonnées visuelles 2D lorsqu'elles sont présentes dans le diagramme importé.
* Tout processus conçu dans Power Prompt peut être réexporté en XML BPMN 2.0 standard sans perte sur le sous-ensemble pris en charge.

### 2.3 Générer un processus depuis une procédure SOP (`Importer SOP / Document`)
Cliquez sur **Importer SOP / Document** pour transformer une procédure interne existante en brouillon BPMN 2.0 structuré :
1. Collez du texte libre ou déposez un document bureautique pris en charge (`.pdf` numérique, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.csv`, `.html`), jusqu'à **`120 000` caractères** (environ 40 à 50 pages). L'extraction s'effectue exclusivement en mémoire vive sans trace disque ; les PDF scannés sans couche texte sont rejetés proprement.
2. Sélectionnez un modèle IA texte actif et autorisé.
3. Lancez l'import pour exécuter la modélisation BPMN 2.0 par l'IA en une passe. Les étapes s'affichent en direct (analyse du document, modélisation BPMN 2.0, contrôle des invariants structurels, affinage automatique optionnel limité à une passe en cas d'erreur structurelle détectée, puis mise en page 2D). Le bouton **Annuler** reste actif à tout moment (délai maximal : 3 minutes).
4. À l'ouverture du studio, un **bandeau de synthèse d'import** éphémère apparaît au-dessus du canevas et indique :
   * Le modèle IA utilisé ainsi que le nombre de tâches, de passerelles et d'événements de fin générés.
   * Un badge **Optimisé automatiquement** lorsque l'affinage structurel a corrigé le graphe.
   * Un volet dépliable listant les **Points métier à vérifier** (ambiguïtés ou zones d'ombre relevées dans la SOP source).
   * La fermeture du bandeau ne modifie pas l'état d'enregistrement du processus.

> **Important :** Par mesure de sécurité et de gouvernance, l'import SOP ne raccorde jamais automatiquement vos Agents ou Compétences et ne déclenche aucune exécution avant votre revue humaine. Les tâches IA générées portent une documentation opérationnelle détaillée prête à être raccordée dans le studio.

---

## 3. Modéliser dans le studio visuel

![Studio visuel de processus BPMN 2.0 combinant Compétences gouvernées, Agent autonome (@Power Prompt) et Revue humaine](/images/v2/fr/processes-designer.png)

### Commandes du studio
* **Sélecteur de vue :** Basculez entre la vue **Métier** (cartes simplifiées) et la vue **BPMN 2.0** (notation normalisée).
* **Alignement automatique :** Calcule instantanément une mise en page 2D propre de gauche à droite sans chevauchement.
* **Classification :** Définissez l'**Équipe**, l'**Espace de travail** et la **Visibilité** (`Moi uniquement`, `Équipe`, `Toute l'organisation`) dans l'en-tête supérieur droit.
* **Palette gauche :** Ajoutez les éléments BPMN ou glissez directement un **Agent** publié sur le canevas.
* **Inspecteur droit polymorphique :** Les onglets de propriété s'adaptent automatiquement au type d'élément ou de transition sélectionné.

### Familles de nœuds prises en charge

| Type de nœud | Rôle et configuration |
|---|---|
| **Événement de début** | Définit le déclencheur (**Manuel**, **API**, **Webhook** ou **Planifié Cron**) et les **Entrées du processus** typées qui génèrent le formulaire de lancement. Les déclencheurs autonomes (`Webhook`, `API`, `Cron`) sont désactivés sur les processus privés (`Moi uniquement`) et en `Brouillon`. |
| **Tâche Compétence** | Exécute une [Compétence](/fr/user-guide/skills/) publiée alimentée par les variables amont et résolue dynamiquement sur sa dernière version publiée. |
| **Tâche Agent** | Exécute un [Agent IA](/fr/user-guide/agents/) publié résolu dynamiquement sur sa dernière version publiée. |
| **Tâche Humaine** | Met le processus en pause pour une revue, une décision ou une saisie humaine. Configurez le rôle destinataire, un SLA optionnel, les **Variables consultées** affichées en lecture seule au valideur, et le formulaire visuel de décision (incluant un préréglage **Validation Standard**). Les champs soumis alimentent aussitôt les passerelles `XOR` ou tâches IA situées en aval. |
| **Tâche Système** | Appelle un connecteur externe gouverné (connecteurs natifs Microsoft 365 / Google, serveurs MCP ou Webhooks). En cas d'erreur récupérable du connecteur, l'étape passe proprement en `Échec` sans bloquer l'exécution. |
| **Décision XOR (`X`)** | Passerelle conditionnelle exclusive. Configurez des conditions de branchement (égalité, comparaison, appartenance `est l'un de`) et désignez obligatoirement une branche par défaut (marqueur `/`). |
| **Parallèle AND (`+`)** | Passerelles équilibrées de **Division (Fork)** et de **Synchronisation (Join)**. Chaque branche s'exécute sur une copie isolée de la mémoire de travail et fusionne ses sorties et artefacts de manière déterministe au Join sans collision. |
| **Passerelle inclusive (`O`)** | Active une ou plusieurs branches conditionnelles compatibles en parallèle avant reconvergence. |
| **Sous-processus** | Encapsule un sous-flux réutilisable au sein du diagramme principal. |
| **Événement de fin** | Clôture le flux avec un statut métier explicite : **Terminé** (nominal), **Annulé** (terminaison) ou **Erreur métier**. |
| **Tâche brouillon** | Nœud provisoire non qualifié utilisé lors de l'ébauche ou de l'import SOP. Doit être converti en tâche concrète (`Compétence`, `Agent`, `Humaine` ou `Système`) avant publication. |

---

## 4. Propagation des données, validation et publication

### Mémoire de travail et propagation des artefacts
Pendant une exécution, Power Prompt maintient une mémoire de travail structurée partagée entre les étapes :
* Les entrées initiales, les sorties validées de chaque nœud et les décisions des formulaires de **Tâche Humaine** sont immédiatement exploitables par les étapes et passerelles situées en aval.
* Les artefacts produits (fichiers joints au lancement, rapports `.docx`, classeurs `.xlsx`, présentations `.pptx`, graphiques `.png`/`.svg`, jusqu'à `25 Mo` chacun et chiffrés par organisation) se propagent automatiquement afin qu'un Agent ou une Compétence finale puisse assembler un livrable composite.

### Validation structurelle et portes de publication
Le studio contrôle en continu les règles de qualité structurelle et bloque la publication en présence d'une erreur bloquante :
* Un seul événement de début et au moins un événement de fin atteignable (les boucles métier sont autorisées dès lors qu'une sortie valide mène vers une fin).
* Chaque passerelle `XOR` divergente dispose d'une branche par défaut ; chaque `Fork AND` est associé à un `Join` correspondant.
* Aucune **Tâche brouillon** non qualifiée ne subsiste.
* Chaque Compétence et chaque Agent rattaché possède une version publiée active (ni brouillon seul, ni archivé).
* **Porte de conformité EU AI Act :** La publication ou la promotion d'un processus en visibilité **Équipe** ou **Toute l'organisation** vérifie son statut dans **Opérations > Gouvernance > Registre EU AI Act** (un processus interdit ou à haut risque en statut **Action requise** reste bloqué jusqu'à régularisation).

### Résolution dynamique sur la dernière version publiée
Le studio ne fige pas d'anciennes versions de sous-actifs : chaque Processus publié exécute systématiquement la **dernière version publiée** de ses Compétences et Agents liés. En cas de pause sur une Tâche Humaine, les identifiants exacts des versions déjà exécutées sont conservés dans le journal d'exécution pour garantir la fidélité de l'audit.

---

## 5. Exécuter un processus publié (`Exécuteur de processus`)

Cliquez sur **Exécuter (`▶`)** sur un processus publié dans **Actifs > Processus** pour ouvrir l'**Exécuteur de processus** en deux colonnes :

1. **Colonne gauche (Lancement et chronologie) :**
   * Remplissez les champs typés déclarés sur l'événement de début.
   * Joignez éventuellement un document d'appui (extrait exclusivement en mémoire vive pour les étapes aval).
   * Cliquez sur **Démarrer le processus** et suivez la progression étape par étape (`En cours`, `En attente d'approbation`, `Terminé`, `Échoué`, `Annulé`).
2. **Colonne droite (Résultats, approbations et livrables) :**
   * Consultez la sortie structurée et la trace de chaque étape terminée.
   * Lorsqu'une **Tâche Humaine** attend votre décision, remplissez le formulaire directement dans l'Exécuteur (ou depuis **Opérations > Exécutions > Boîte d'approbation**).
   * Téléchargez les livrables produits (`.md`, `.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`) depuis la zone dédiée.
   * Cliquez sur **Signaler un problème IA** si un résultat nécessite une revue de gouvernance.

> **Note :** Si une étape d'un lancement manuel appelle un connecteur OAuth personnel non encore lié ou expiré, connectez ou renouvelez votre accès dans [Intégrations personnelles](/fr/user-guide/personal-integrations/) avant de relancer. Les exécutions autonomes planifiées ne peuvent pas utiliser de connecteurs OAuth personnels et requièrent des identifiants gérés par l'organisation.
