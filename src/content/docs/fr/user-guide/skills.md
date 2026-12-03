---
title: "Compétences (Skills) et packages portables"
description: "Créer, configurer, tester, versionner et importer des compétences opérationnelles sans état avec bases de connaissances, outils gouvernés, modèles et livrables structurés."
---

Une **compétence (Skill)** dans Power Prompt est une procédure opératoire réutilisable et sans état rédigée en Markdown. Elle formalise *comment* exécuter une tâche métier récurrente (grille d'analyse, liste de contrôle d'audit, protocole de rédaction, extraction structurée) afin que la même méthode gouvernée puisse être partagée entre plusieurs [Agents IA](/fr/user-guide/agents/) et [Processus BPMN 2.0](/fr/user-guide/processes/).

---

## 1. Principes de conception d'une compétence

Une compétence suit une séparation nette des responsabilités vis-à-vis des Prompts et des Agents :

| Dimension | Comportement d'une compétence |
|---|---|
| **Rôle** | Formalise une méthode opératoire répétable (SOP) avec ses entrées optionnelles, outils, connaissances et format de livrable. |
| **Persona et ton** | Aucun. La posture conversationnelle et le rôle appartiennent à l'[Agent IA](/fr/user-guide/agents/) appelant. |
| **Garde-fous sécurité** | Appliqués de façon centralisée par la politique de sécurité effective de l'organisation ; inutile de dupliquer les règles DLP ou de conformité dans les instructions. |
| **Modèle d'exécution** | Exécution en une passe bornée (incluant l'appel natif d'outils après raisonnement lorsque des connecteurs sont rattachés), tandis qu'un Agent exécute une boucle d'orchestration multi-tours. |
| **Invocation** | Appelée par un Agent, dans un Processus BPMN (`Tâche Compétence`), via l'[API d'intégration](/fr/api/platform-core-api/) ou testée directement depuis le tiroir **Tester la compétence**. Les compétences ne s'invoquent pas directement avec `@` dans **Power Chat**. |

---

## 2. Parcourir le catalogue (`Actifs > Compétences`)

![Catalogue des Compétences affichant le périmètre de visibilité, la version, le statut de publication et les actions rapides](/images/v2/fr/skills-catalog.png)

Ouvrez **Actifs > Compétences** dans le menu latéral gauche pour consulter et administrer les compétences de votre organisation.

### Barre d'outils
* **Rechercher :** Filtre les compétences par nom ou par description.
* **Équipe et Espace de travail :** Cible la vue sur une équipe ou un espace collaboratif précis.
* **Filtres :** Menu compact regroupant **Visibilité** (`Moi uniquement`, `Équipe`, `Toute l'organisation`) et **Statut** (`Publié`, `Brouillon`, `Archivé`), avec compteur de filtres actifs et lien **Réinitialiser**.
* **Importer :** Importe un fichier autonome au standard ouvert `SKILL.md` (`.md`, `.markdown`), une archive `.zip` Agent Skills ou un package portable Power Prompt `.zip` directement en brouillon privé `1.0`.
* **Créer :** Ouvre l'éditeur plein écran d'une nouvelle compétence.

### Colonnes et actions du tableau
Chaque ligne affiche **Nom**, **Visibilité**, **Version**, **Statut**, **Mis à jour**, **Auteur** et **Actions** :
* **Éditer :** Ouvre l'éditeur plein écran (ou la vue d'audit en lecture seule pour un manager consultant une compétence privée d'un membre de son équipe).
* **Copier :** Copie les instructions Markdown dans le presse-papiers.
* **Dupliquer :** Crée une copie indépendante dans l'espace de travail de votre choix.
* **Supprimer :** Supprime la compétence via la fenêtre de confirmation. La suppression d'une compétence publiée partagée requiert la saisie exacte du mot `DELETE`.

> **Note :** Un garde-fou de dépendance protège l'intégrité des chaînes en production. Si une compétence reste rattachée à un Agent ou un Processus actif, sa suppression est bloquée tant que ces liens existent. Si la compétence dispose d'un historique d'exécutions, Power Prompt l'archive logiquement pour préserver la piste d'audit.

---

## 3. Créer et éditer une compétence

Cliquez sur **Créer** dans **Actifs > Compétences** (ou cliquez sur **Ajouter à mes compétences** depuis [Builder : Architecte de compétence](/fr/user-guide/prompt-lab/)) pour ouvrir l'éditeur.

### En-tête et classification
Cliquez sur **Classification** en haut à droite pour définir :
1. **Équipe** et **Espace de travail** (obligatoires pour publier).
2. **Niveau de visibilité :**
   * **Moi uniquement :** Privée à son auteur (consultable en lecture seule d'audit par un manager autorisé). Les utilisateurs standard publient leurs compétences à ce niveau.
   * **Équipe :** Accessible aux membres de l'équipe propriétaire et des équipes explicitement partagées.
   * **Toute l'organisation :** Accessible dans toutes les équipes et tous les espaces de travail de l'organisation.

> **Important :** La promotion d'une compétence en visibilité **Équipe** ou **Toute l'organisation** est réservée aux rôles Gestionnaire d'équipe, Gestionnaire d'organisation et Administrateur plateforme.

### Champs principaux
* **Nom de la compétence :** Titre métier clair affiché dans les catalogues et les sélecteurs d'Agents ou de Processus.
* **Description :** Objectif opérationnel concis de la compétence (obligatoire à la publication).
* **Méthode opératoire (Markdown) :** Procédure étape par étape décrivant les éléments à analyser, les règles de décision, les cas particuliers et la structure attendue du livrable. Basculez librement entre les onglets **Écrire** et **Aperçu**.

### Colonne latérale droite et versionnement
La colonne droite regroupe deux cartes :
1. **Métadonnées et actions :** Affiche **Statut** (`Brouillon` ou `Publié`), **Version** (`1.0`, `1.1`, `2.0`), date **Mis à jour**, **Auteur** et état de synchronisation, suivis des boutons **Tester la compétence** et **Comparer** (actif dès qu'au moins deux versions existent pour afficher une vue côte à côte ou un diff visuel).
2. **Commentaires :** Fil d'échanges filtrable par version (voir [Collaboration & commentaires](/fr/user-guide/collaboration-and-comments/)).

Les compétences suivent le cycle **Édition directe et brouillon automatique** détaillé dans [Versionnement & brouillon auto](/fr/user-guide/versioning-and-history/) :
* La première publication crée directement la version **`1.0`** en un clic.
* Modifier une compétence publiée crée automatiquement un unique brouillon actif (`1.1`) sans perturber les Agents et Processus qui continuent d'exécuter `1.0`.
* Toute publication ultérieure propose le choix entre **Mise à jour mineure (+0.1)** et **Version majeure (+1.0)** avec notes de version obligatoires. Supprimer le brouillon en cours recharge proprement la version publiée active.

---

## 4. Configurer les capacités (4 panneaux ordonnés)

Sous les instructions Markdown, quatre panneaux ordonnés définissent les ressources gouvernées et le contrat de données de la compétence :

### 4.1 Connaissances
Rattachez une ou plusieurs [Bases de connaissances](/fr/user-guide/knowledge/) publiées accessibles dans votre périmètre. Les bases liées sont toujours résolues dynamiquement sur leur **dernière version publiée** : la mise à jour d'un document dans la base profite immédiatement aux exécutions suivantes sans republier la compétence.

### 4.2 Outils
Sélectionnez les outils gouvernés et connecteurs externes que la compétence est autorisée à appeler. Utilisez la barre de filtrage (**Tous**, **Outils natifs**, **Connecteurs**) et le champ de recherche :

* **7 outils natifs gouvernés :**
  * **Recherche Web :** Recherche web encadrée.
  * **Lecteur de documents :** Lecture structurée des documents de session et fichiers joints.
  * **Générateur Word :** Production de livrables `.docx` mis en forme.
  * **Générateur Excel :** Production de classeurs `.xlsx` structurés.
  * **Générateur PowerPoint :** Production de présentations `.pptx`.
  * **Générateur de graphiques :** Rendu de graphiques `.png`/`.svg` à partir de données structurées.
  * **Sandbox calcul et données :** Calculs déterministes et traitements de données.
* **Connecteurs externes (serveurs MCP et Webhooks) :** Intégrations enregistrées dans **Opérations > Organisation > Connecteurs** et habilitées dans **Opérations > Gouvernance > Outils**.

#### Portée des opérations sur les connecteurs externes
Lorsque vous cochez un connecteur externe prêt, dépliez son accordéon pour choisir entre deux modes :
1. **Toutes les opérations autorisées (par défaut) :** Donne accès à toutes les opérations actives habilitées pour l'équipe en Gouvernance.
2. **Sélectionner des opérations précises :** Limite la compétence à une liste blanche explicite. Utilisez le filtre rapide **Lecture seule uniquement** lorsque des opérations mutantes existent. Chaque opération indique sa nature par des badges (**Lecture seule**, **Écriture / Mutation**, **HITL** pour approbation humaine requise). La sélection explicite est mémorisée de façon stricte : une opération d'écriture activée ultérieurement en Gouvernance ne sera jamais débloquée silencieusement pour cette compétence.

#### Indicateurs de disponibilité et de connexion OAuth
Chaque connecteur externe affiche deux indicateurs distincts :

| Indicateur | Signification |
|---|---|
| **Prêt (N opérations)** | Connecteur actif disposant d'opérations autorisées sélectionnables. |
| **Synchronisation requise** | Aucune opération découverte pour l'instant ; un Gestionnaire d'organisation doit lancer la synchronisation. |
| **Revalidation requise** | Le schéma distant a évolué ; un Gestionnaire d'organisation doit le revalider en Gouvernance. |
| **Aucune opération activée** | Le connecteur est déclaré, mais toutes ses opérations sont désactivées en Gouvernance. |
| **Géré par l'organisation** | Authentification centralisée par l'organisation. |
| **Connecté / Non connecté / Expiré** | État de votre lien personnel OAuth 2.1 dans [Intégrations personnelles](/fr/user-guide/personal-integrations/). |

> **Note :** Un statut personnel **Non connecté** ou **Expiré** n'empêche jamais l'auteur d'attacher un connecteur **Prêt** à une compétence ni de publier celle-ci pour son équipe. Chaque utilisateur s'authentifie avec son propre compte lors de l'exécution.

#### Exécution et reprise après validation humaine (HITL)
Lorsqu'une compétence appelle une opération d'écriture ou une action externe soumise à validation humaine, l'exécution se met en pause proprement et crée une demande dans **Opérations > Exécutions > Boîte d'approbation**. Après validation, Power Prompt reprend directement la synthèse finale avec le résultat déjà obtenu, sans exécuter deux fois l'opération d'écriture.

### 4.3 Modèles
Une compétence est **agnostique en modèle** par défaut afin de laisser l'Agent appelant, le Processus ou l'utilisateur choisir tout modèle autorisé à l'exécution :
* **Agnostique (par défaut) :** S'exécute sur le modèle autorisé actif dans le contexte appelant.
* **Recommandé :** Pré-sélectionne un modèle suggéré dans le tiroir de test tout en laissant le choix modifiable.
* **Verrouillé :** Impose un modèle autorisé précis à chaque exécution de la compétence, y compris lorsqu'elle est appelée par un Agent utilisant un autre modèle principal.

### 4.4 Données et livrables
Définissez le format des entrées et des sorties attendues :

| Mode de restitution | Cas d'usage |
|---|---|
| **Format libre Markdown (par défaut)** | Rapports, synthèses, notes et analyses destinés à la lecture humaine. |
| **Indicateurs et données précises (JSON structuré)** | Champs typés stricts nécessaires au routage automatisé (passerelles `XOR` dans un Processus BPMN ou intégrations API). |
| **Format mixte (Hybride)** | Produit simultanément un rapport rédigé et des indicateurs clés structurés dans la même exécution. |

* **Paramètres d'entrée :** Déclarez des champs typés optionnels (nom, type, caractère obligatoire, valeur par défaut) pour générer automatiquement des formulaires dans le tiroir de test et dans les Processus BPMN.
* **Déduction assistée par l'IA :** Cliquez sur **Déduire depuis les instructions** pour analyser votre SOP Markdown et proposer un mode de restitution, des entrées et des indicateurs de sortie. La fusion est non destructive : les paramètres et valeurs par défaut déjà saisis manuellement sont conservés intacts.
* **Aperçu du schéma :** Cliquez sur **Voir le schéma JSON** en bas de la fenêtre pour consulter le contrat technique généré.

---

## 5. Tester une compétence (`Tester la compétence`)

Cliquez sur **Tester la compétence** dans la carte de droite pour valider le comportement avant publication :
1. Renseignez les champs générés depuis les paramètres d'entrée (pré-remplis avec les valeurs par défaut) ou saisissez une consigne libre si aucune entrée n'est déclarée.
2. Choisissez un modèle autorisé (pré-sélectionné en mode `Recommandé`, verrouillé en mode `Verrouillé`).
3. Lancez l'exécution sous la politique de sécurité active de votre espace (l'inspection DLP/PII s'applique automatiquement).
4. Consultez le livrable (Markdown, indicateurs JSON structurés ou les deux), le modèle utilisé, la latence, les tokens consommés et le coût estimé. Chaque test est tracé pour l'audit.

Si un connecteur personnel OAuth requis n'est pas encore lié ou a expiré, le tiroir affiche une carte guidée ouvrant **Espace personnel > Intégrations** dans un nouvel onglet tout en conservant vos saisies pour une relance immédiate après connexion.

---

## 6. Importer une compétence ou une procédure existante

> **Deux méthodes pour capitaliser rapidement vos méthodes métier dans Power Prompt**
>
> 1. **Importer directement depuis Actifs > Compétences > Importer (`.md`, `.markdown` ou `.zip`, jusqu'à 5 Mo)** : sélectionnez l'**Équipe** et l'**Espace de travail** de destination, puis déposez un fichier autonome au standard ouvert `SKILL.md` (avec ou sans en-tête YAML), une archive `.zip` Agent Skills issue d'un dépôt Git (une compétence à la racine ou dans un sous-dossier imbriqué), ou un package portable Power Prompt `.zip` (`manifest.yaml`, `SKILL.md`, `schema.json` et `tools.json`). Chaque import crée une compétence en brouillon privé `1.0` (`Moi uniquement`, agnostique du modèle), traitée exclusivement en mémoire vive sans trace disque.
> 2. **Convertir une procédure interne** : depuis **Outils > Builder > Architecte de compétence**, cliquez sur **Joindre une SOP** et déposez directement un document Word (`.docx`), un PDF numérique (`.pdf`), un texte brut (`.txt`) ou un fichier Markdown (`.md`). Power Prompt extrait le contenu en mémoire vive, structure la méthode opératoire au format gouverné de votre organisation et vous permet de l'enregistrer en un clic dans **Actifs > Compétences**.

### Gouvernance des scripts locaux et résumé post-import
Les archives open source embarquent fréquemment des scripts locaux (`.py`, `.sh`, dossiers `scripts/`) ou des documents de référence annexes incompatibles avec une exécution non supervisée en entreprise :
* **Une compétence par archive :** Toute archive contenant plusieurs fichiers `SKILL.md` est rejetée proprement afin de vous permettre d'importer chaque compétence individuellement dans la bonne équipe et le bon espace.
* **Aucun script local stocké ni exécuté :** Les fichiers scripts ou exécutables présents dans un `.zip` sont exclus automatiquement. Après l'import, l'**écran de résumé** liste les scripts ignorés et les directives shell détectées, puis recommande les **outils natifs gouvernés** équivalents (recherche web, lecteur de documents, générateurs Word/Excel/PowerPoint, rendu graphique ou bac à sable de calcul) sans activer aucun outil automatiquement.
* **Fichiers de référence annexes :** Les documents trouvés dans des dossiers tels que `references/` ou `docs/` sont signalés dans le résumé afin que vous puissiez les charger séparément dans **Actifs > Connaissances** si besoin.
* **Ouverture immédiate du brouillon :** Cliquez sur **Ouvrir le brouillon** depuis l'écran de résumé pour relire la compétence importée dans l'éditeur.

### Vérifications avant publication d'une compétence importée
Après un import de fichier ou d'archive (ou un enregistrement depuis l'**Architecte de compétence**), contrôlez trois points dans l'éditeur avant de cliquer sur **Publier** :
1. Ouvrez **Classification** pour vérifier l'**Équipe**, l'**Espace de travail** et la **Visibilité** cibles (toute compétence importée démarre en brouillon privé `1.0`).
2. Ouvrez **Outils** pour passer en revue les outils importés ou raccorder les outils natifs gouvernés et connecteurs autorisés pour l'équipe.
3. Ouvrez **Données et livrables** pour vérifier que le mode de restitution détecté (`Format libre Markdown`, `Indicateurs et données précises` ou `Format mixte`) correspond à l'usage prévu dans vos Agents ou Processus.
