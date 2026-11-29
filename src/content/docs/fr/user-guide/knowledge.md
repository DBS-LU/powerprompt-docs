---
title: "Bases de connaissances et laboratoire RAG"
description: "Créer des collections documentaires, notes internes et connecteurs externes gouvernés, et évaluer la recherche hybride dans le Laboratoire de test & requêtes."
---

La section **Actifs > Connaissances** gère les bases de connaissances gouvernées (RAG, *Retrieval-Augmented Generation*) qui ancrent les réponses IA dans votre documentation interne vérifiée. Ces bases s'attachent directement dans [Power Chat](/fr/user-guide/power-chat/) avec `#Connaissances`, se lient aux [Compétences](/fr/user-guide/skills/) et [Agents IA](/fr/user-guide/agents/), et se vérifient dans le **Laboratoire de test & requêtes**.

---

## 1. Parcourir le catalogue (`Actifs > Connaissances`)

![Catalogue Connaissances présentant les collections documentaires indexées avec leur visibilité, version et statut](/images/v2/fr/knowledge-catalog.png)

La barre d'onglets supérieure donne accès à deux vues :
1. **Connaissances :** Catalogue unifié des bases accessibles dans votre périmètre.
2. **Laboratoire de test & requêtes :** Atelier interactif de diagnostic de recherche, d'aperçu d'injection prompt et de simulation de réponse ancrée.

### Barre d'outils et actions du catalogue
* **Barre d'outils :** Champ de recherche, sélecteurs **Équipe** et **Espace de travail**, popover compact **Filtres** (**Visibilité** : `Moi uniquement`, `Équipe`, `Organisation` ; **Statut** : `Publié`, `Brouillon`, `Archivé` ; **Type** : `Collection de documents`, `Note & règle interne`) et bouton **Créer**.
* **Colonnes du tableau :** **Nom**, **Type**, **Visibilité**, **Version**, **Statut**, **Mis à jour** et **Actions** :
  * **Tester (`▶`) :** Ouvre le **Laboratoire de test & requêtes** avec la base pré-sélectionnée.
  * **Éditer :** Ouvre l'éditeur plein écran.
  * **Dupliquer :** Clone la base dans l'espace de travail de votre choix.
  * **Supprimer :** Ouvre la fenêtre de confirmation (saisie exacte de `DELETE` requise pour une base publiée partagée).

---

## 2. Types de sources et ingestion documentaire

Cliquez sur **Créer** pour configurer une nouvelle base. Après avoir défini la **Classification** (`Équipe`, `Espace de travail` et visibilité `Moi uniquement`, `Équipe` ou `Toute l'organisation`) ainsi que le **Titre** et la **Description**, choisissez l'un des trois types de sources (verrouillé après création) :

### 2.1 Collection de documents
Téléversez des documents bureautiques extraits exclusivement en mémoire vive serveur (RAM-only), sans conservation du fichier binaire original sur disque.
* **Formats acceptés :** `.pdf` (couche texte numérique), `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.csv`, `.html`. Les en-têtes de fichiers sont vérifiés automatiquement ; les PDF scannés sans couche texte exploitable sont rejetés proprement.
* **Préréglages de découpage respectueux des titres et des tableaux :**

| Préréglage | Taille des segments | Chevauchement | Contenus recommandés |
|---|---|---|---|
| **Compact** | `256` tokens | `32` tokens | FAQ, glossaires, fiches courtes. |
| **Standard (par défaut)** | `512` tokens | `64` tokens | Procédures SOP, politiques internes, contrats, manuels utilisateurs. |
| **Large Context** | `1024` tokens | `128` tokens | Manuels techniques longs et dossiers d'analyse détaillés. |
| **Personnalisé** | Défini manuellement | Défini manuellement | Corpus spécialisés nécessitant un découpage sur mesure. |

* **Tableau des documents indexés :** Affiche pour chaque fichier **Nom**, **Taille**, **Chunks**, **Tokens**, **Statut** et deux actions :
  * **Inspecteur de document et segments (icône œil) :** Consultez le Markdown extrait et parcourez chaque segment numéroté avec son nombre exact de tokens et de caractères.
  * **Supprimer (icône corbeille) :** Retire le document du brouillon actif sans modifier la version publiée en production tant que vous ne publiez pas.

### 2.2 Note et règle interne
Rédigez directement des règles d'entreprise, glossaires, clauses types ou procédures courtes dans l'éditeur Markdown intégré (jusqu'à `60 000` caractères, onglets **Écrire** et **Aperçu**, aides d'insertion structurées).

### 2.3 Connecteur externe (recherche fédérée)
Interrogez un référentiel externe en temps réel sans dupliquer vos documents dans Power Prompt :
* Sélectionnez un connecteur externe actif et prêt (par exemple Microsoft SharePoint, Google Drive, Confluence ou Notion) déclaré dans **Opérations > Organisation > Connecteurs** et habilité dans **Opérations > Gouvernance > Outils**.
* Choisissez une opération de recherche **en lecture seule** exposée par ce connecteur.
* Renseignez éventuellement un filtre de périmètre JSON (site, dossier ou espace précis) et un **Top-K par défaut**. L'auteur ne manipule aucune clé API brute.

---

## 3. Recherche hybride, visibilité et sécurité

### Recherche hybride (Vecteur + Mots-clés RRF)
Pour les **Collections de documents** et les **Notes internes**, Power Prompt associe deux signaux complémentaires :
* **Recherche sémantique vectorielle :** Identifie la proximité de sens même lorsque la question utilise d'autres termes que le document source.
* **Recherche lexicale exacte :** Repère avec précision les références littérales (`Art. 14`, codes `SOP-RH-04`, numéros de dossiers ou identifiants produits).
* **Fusion de rangs (RRF) :** Combine les deux classements pour faire remonter les passages les plus pertinents quel que soit le style de requête.

### Contrôle de visibilité et protection à l'exécution
* **3 niveaux de visibilité :** **Moi uniquement**, **Équipe** (équipe propriétaire et équipes explicitement partagées) et **Toute l'organisation** sont appliqués à l'identique en conception et lors des exécutions.
* **Pipeline de sécurité obligatoire :** Chaque passage restitué est encadré contre l'injection de prompt et inspecté par la politique DLP/PII effective de l'utilisateur (`Masquage` ou `Blocage`) avant d'être transmis au modèle IA. Chaque segment injecté (version de la base, document, index du segment, score) est consigné dans le journal d'exécution et cité sous les réponses dans **Power Chat**.

---

## 4. Versionnement, brouillon automatique et suppression sécurisée

Les bases de connaissances suivent le modèle **Édition directe et brouillon automatique** (voir [Versionnement & brouillon auto](/fr/user-guide/versioning-and-history/)) :
* **Aucune duplication des vecteurs en brouillon :** Modifier une base publiée (ou ajouter/retirer des documents) crée un unique brouillon actif (`1.1`) portant le manifeste documentaire mis à jour. Les vecteurs existants de la version `1.0` ne sont jamais dupliqués, et les Agents, Compétences et sessions Power Chat continuent d'interroger `1.0` sans perturbation jusqu'à la publication de `1.1` (ou `2.0`).
* **Propagation immédiate :** Dès qu'une nouvelle version est publiée, tous les Agents et Compétences liés consomment automatiquement cette version à l'exécution suivante (résolution dynamique sur la dernière version publiée), et les vecteurs des documents retirés sont purgés automatiquement.
* **Comparer et Commentaires :** Utilisez **Comparer** dans la carte droite pour comparer deux versions (`Côte à côte` ou `Diff visuel` sur les listes de documents, notes, descriptions, notes de version, auteur et date), et utilisez **Commentaires** pour vos revues filtrées par version.

> **Note :** L'éditeur d'une base de connaissances ne comporte pas de bouton **Exécuter**. Pour tester la qualité de recherche ou simuler des réponses, ouvrez l'onglet **Laboratoire de test & requêtes** (ou cliquez sur l'icône `▶` sur la ligne de la base dans le catalogue).

### Contrôles de publication et suppression sécurisée
* **Conditions de publication :** Titre, description, équipe, espace de travail et contenu valide (au moins un document indexé pour une Collection, contenu Markdown non vide pour une Note interne, ou opération en lecture seule sélectionnée pour un Connecteur externe).
* **Garde-fou de dépendance et purge RGPD :** La suppression est bloquée si un Agent ou une Compétence active référence encore la base. Lorsqu'une base ayant déjà servi en exécution est supprimée, Power Prompt l'archive logiquement pour préserver l'intégrité du journal d'audit tout en supprimant physiquement tous ses vecteurs stockés.

---

## 5. Évaluer la recherche dans le `Laboratoire de test & requêtes`

![Laboratoire de test et requêtes Connaissances affichant la recherche hybride, les scores vectoriels et mots-clés ainsi que le statut DLP](/images/v2/fr/knowledge-query-lab.png)

Ouvrez **Actifs > Connaissances > Laboratoire de test & requêtes** pour vérifier la pertinence de vos bases avant leur mise à disposition sur des Agents ou pour vos équipes.

### Panneau gauche : configuration de la requête
1. **Sélecteur multi-bases :** Cochez une ou plusieurs bases accessibles (avec badges de visibilité et de type).
2. **Zone de requête :** Saisissez une question en langage naturel ou une référence exacte, ou utilisez une requête d'exemple.
3. **Paramètres de recherche :**
   * **Mode de recherche :** **Recherche hybride (Vecteur + Mots-clés RRF)** (par défaut), **Recherche vectorielle sémantique** ou **Correspondance exacte par mots-clés**.
   * **Top-K :** Nombre maximal de passages retournés (`3`, `5` par défaut, `10` ou `15`).
   * **Seuil de score minimal :** Curseur de `0.00` à `0.95` (défaut `0.35`).
   * **Aperçu brouillon (optionnel) :** Permet de tester un brouillon avant publication en production.
   * **Inspection DLP / PII active :** Activée par défaut pour prévisualiser les masquages ou blocages réels de votre équipe.
4. Cliquez sur **Lancer le test de recherche**.

### Panneau droit : diagnostics et simulation de réponse
Une barre de télémétrie résume les **Segments correspondants**, la **Latence de recherche**, les **Tokens de contexte estimés**, le **Statut DLP/PII** et la **Stratégie**, au-dessus de trois onglets :

| Onglet | Utilité |
|---|---|
| **Segments & scores** | Cartes classées `#1`, `#2`, `#3`... indiquant le score de pertinence (détail sémantique et mot-clé au survol), la lignée complète (base, visibilité, document ou source, index de segment et tokens), les termes correspondants mis en évidence et les masquages DLP (`[REDACTED_EMAIL]`, `[REDACTED_IBAN]`). |
| **Aperçu prompt LLM** | Affiche le bloc exact `<untrusted_document_content>` tel qu'il est transmis au modèle IA lors d'une exécution réelle. |
| **Simulation réponse IA** | Sélectionnez un modèle IA autorisé et cliquez sur **Générer une réponse ancrée** pour tester une réponse fondée uniquement sur les segments retrouvés, avec citations cliquables `[Source #1]`, `[Source #2]`. |
