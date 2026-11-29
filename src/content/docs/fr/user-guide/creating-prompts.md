---
title: "Création et gestion des prompts"
description: "Utiliser l'éditeur de prompt : classification, rédaction Markdown, tags, gouvernance des modèles, carte de statut et garde-fous de publication."
---

Les Prompts sont des modèles d'instructions réutilisables gérés dans **Actifs > Prompts**. Ils peuvent être testés directement depuis l'éditeur, invoqués via `/Prompts` dans **Outils > Power Chat** et utilisés depuis l'extension navigateur ou le complément Microsoft 365.

---

## 1. Ouvrir l'éditeur de prompt

![Éditeur de prompt affichant le bouton Classification, la bascule Écrire et Aperçu, les Variables, les Tags et les Modèles](/images/v2/fr/prompt-editor.png)

* **Créer un prompt :** ouvrez **Actifs > Prompts**, cliquez sur **Créer** à droite de la barre d'outils puis sélectionnez **Créer un prompt**.
* **Modifier un prompt existant :** cliquez sur la ligne du prompt ou sur son icône d'édition dans **Actifs > Prompts**.

L'éditeur suit une mise en page en deux colonnes commune aux quatre éditeurs d'actifs (Prompts, Compétences, Agents et Connaissances) :
* **Barre supérieure :** retour arrière, titre (**Créer un prompt** / **Éditer le prompt**) et bouton **Classification** à droite.
* **Colonne gauche :** carte principale de rédaction regroupant les métadonnées, le contenu Markdown et les pilules inférieures (**Tags**, **Modèles**).
* **Colonne droite :** bloc **Statut et métadonnées** (**Statut**, **Version**, **Mis à jour**, **Auteur**), boutons d'action (**Exécuter**, **Comparer**) et carte **Commentaires**.
* **Barre inférieure :** **Annuler** à gauche ; **Supprimer**, **Enregistrer** et **Publier** à droite.

---

## 2. Classification et règles d'accès

Cliquez sur le bouton **Classification** en haut à droite pour définir l'emplacement du Prompt :
1. **Équipe * :** équipe opérationnelle propriétaire.
2. **Espace de travail * :** espace collaboratif rattaché à cette équipe.
3. **Catégorie * :** catégorie obligatoire au sein de l'espace sélectionné (changer d'espace rafraîchit automatiquement la liste des catégories disponibles).

### Règles de visibilité des Prompts
La visibilité d'un Prompt découle directement de son état de publication et de son emplacement :
* **Brouillon initial (`1.0`, jamais publié) :** visible uniquement par son auteur (consultable en mode audit lecture seule par les Gestionnaires d'équipe, Gestionnaires d'organisation et Administrateurs plateforme).
* **Publié (`1.0`, `1.1`, `2.0`, etc.) :** automatiquement partagé avec les membres autorisés de son **Espace de travail** et de sa **Catégorie**. L'ouverture ultérieure d'un brouillon (`1.1`) au-dessus de la version publiée (`1.0`) maintient la version publiée accessible à l'équipe sans interruption.
* **Droits d'édition et de suppression :** tout membre autorisé de l'espace de travail peut créer, publier, modifier et supprimer ses propres Prompts. La modification, le déplacement ou la suppression d'un Prompt publié créé par un autre membre est réservé aux **Gestionnaires d'équipe**, **Gestionnaires d'organisation** et **Administrateurs plateforme**.

---

## 3. Champs de rédaction principaux

Renseignez les trois champs obligatoires signalés par un astérisque (`*`) :

| Champ | Rôle | Limite / comportement |
|---|---|---|
| **Titre du prompt \*** | Intitulé opérationnel affiché dans les tableaux, la recherche et les extensions. | Obligatoire pour publier. |
| **Description \*** | Résumé court précisant le cas d'usage et le résultat attendu. | Obligatoire pour publier. |
| **Contenu du prompt \*** | Corps de l'instruction rédigé en Markdown (onglets **Écrire** et **Aperçu**). | Jusqu'à `60 000` caractères (compteur en temps réel). Prend en charge les variables `{{nom_variable}}`. |

> **Note :** le bouton **Enregistrer** reste disponible pour sauvegarder un brouillon partiel (par exemple avant d'avoir finalisé la description). Le bouton **Publier** ne s'active que lorsque tous les champs obligatoires (`*`) sont renseignés et qu'un **Espace de travail** ainsi qu'une **Catégorie** valides sont définis dans **Classification**.

---

## 4. Tags et modèles d'exécution

Sous l'éditeur Markdown, deux pilules permettent de compléter les métadonnées et le routage d'exécution :

### Tags (0 à 4)
* Cliquez sur **Tags** pour associer jusqu'à **4 tags distincts** issus du référentiel bilingue de la plateforme.
* La pastille compteur est masquée à `0` et affiche `1` à `4` dès qu'un tag est rattaché.
* Les tags facilitent le filtrage transverse dans **Actifs > Prompts** et **Administration > Gestion des prompts**.

### Modèles d'exécution (agnostique par défaut)
Cliquez sur **Modèles** pour définir une orientation d'exécution :
* **Agnostique (par défaut) :** aucun modèle pré-lié ; l'utilisateur choisit librement un modèle autorisé à l'exécution.
* **Recommandé (déverrouillé) :** un ou plusieurs modèles conseillés sont mis en avant tout en laissant la possibilité d'en changer lors des tests.
* **Verrouillé :** activer le cadenas sur un modèle rattaché impose ce modèle dans la fenêtre de test du Prompt.

> **Note concernant Power Chat :** lorsqu'un utilisateur appelle un Prompt publié via `/Prompts` dans **Outils > Power Chat**, il conserve toujours le libre choix du modèle sélectionné dans la barre du chat. Le verrouillage s'applique dans la fenêtre de test du Prompt.

---

## 5. Colonne droite : statut, actions et commentaires

La colonne de droite centralise le suivi du cycle de vie et la collaboration :

* **Bloc Statut et métadonnées :** affiche le **Statut** (`Brouillon` ou `Publié`), la **Version** (`1.0`, `1.1`, `2.0`), la date **Mis à jour** (`JJ/MM/AAAA`) et l'**Auteur** (nom complet), suivis de l'indicateur de synchronisation (*Tous les changements sont synchronisés* / *Modifications non enregistrées*).
* **Exécuter :** ouvre la fenêtre de test pour saisir les variables dynamiques et lancer le prompt en direct sur les modèles autorisés.
* **Comparer :** désactivé tant que le prompt compte moins de deux versions actives (par exemple `1.0` publiée + `1.1` brouillon, ou `1.0` + `1.1` publiées). Ouvre le comparateur côte à côte et en diff visuel.
* **Commentaires (N) :** affiche les échanges filtrables par numéro de version (`1.0`, `1.1` ou `Tous`).
