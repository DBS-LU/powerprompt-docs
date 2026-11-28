---
title: "Gestion des espaces de travail et accès"
description: "Créer, structurer et administrer les espaces de travail collaboratifs, leurs membres et leurs catégories de prompts dans Opérations > Organisation > Espaces de travail."
---

Un **Espace de travail (Workspace)** est le conteneur collaboratif principal au sein d'une équipe. Chaque actif gouverné de Power Prompt (**Prompts**, **Compétences**, **Agents**, **Processus** et **Bases de connaissances**) est rattaché à une **Équipe** et à un **Espace de travail**. Les collaborateurs disposant de plusieurs espaces sélectionnent leur Équipe et leur Espace de travail actifs directement depuis la carte **Contexte & Gouvernance** en haut de la colonne droite de [Power Chat](/fr/user-guide/power-chat/), et filtrent les catalogues par Équipe et par Espace dans la section **Actifs**.

La gestion s'effectue dans **Opérations > Organisation > Espaces de travail**.

---

## 1. Console des espaces de travail

### Barre d'outils
* **Rechercher :** Filtre les espaces par nom.
* **Filtre Équipe :** Restreint l'affichage aux espaces rattachés à une équipe précise.
* **Filtre Statut :** Filtre sur `Actif` ou `Inactif`.
* **Créer :** Ouvre la fenêtre modale de création d'un nouvel espace.

### Tableau des espaces
Le tableau pleine largeur paginé présente six colonnes :
* **Nom :** Intitulé de l'espace (accompagné du nom d'organisation en vue multi-tenants Administrateur plateforme).
* **Équipe :** Équipe parente propriétaire de l'espace.
* **Membres :** Nombre de collaborateurs autorisés dans cet espace.
* **Création :** Date de création (`JJ/MM/AAAA`).
* **Statut :** Disponibilité opérationnelle (`Actif` ou `Inactif`).
* **Actions :**
  * **Consulter (icône œil) :** Ouvre le tiroir détaillé de l'espace à droite.
  * **Éditer (icône crayon) :** Ouvre la modale de configuration pour modifier les propriétés ou gérer les membres.
  * **Supprimer (icône corbeille) :** Supprime l'espace après confirmation (`DELETE`).

---

## 2. Tiroir détaillé de l'espace de travail

Un clic sur une ligne ouvre le tiroir latéral droit tout en conservant la barre de navigation gauche visible et cliquable :
* **En-tête :** Affiche le nom de l'espace et son **Équipe** parente.
* **Description :** Périmètre fonctionnel et usage attendu de l'espace.
* **Membres (lecture seule) :** Liste l'ensemble des collaborateurs ayant accès à cet espace. L'ajout ou le retrait de membres s'effectue via le bouton **Éditer** en pied de tiroir.
* **Catégories de prompts :** Répertorie toutes les catégories de prompts créées dans l'espace, avec une action de suppression rapide (confirmation simple) pour retirer les catégories inutilisées.

> **Note :** Chaque Prompt appartient obligatoirement à une hiérarchie **Équipe > Espace de travail > Catégorie**. Tout déplacement de prompt entre espaces implique de désigner une catégorie de destination valide.

---

## 3. Créer ou modifier un espace de travail

1. Ouvrez **Opérations > Organisation > Espaces de travail** et cliquez sur **Créer** (ou cliquez sur l'icône crayon sur une ligne existante).
2. Renseignez :
   * **Nom de l'espace :** Intitulé métier ou linguistique explicite (par exemple *Contrats Juridiques (FR)* ou *Support Client (EN)*).
   * **Description :** Périmètre et règles d'usage de l'espace.
   * **Équipe parente :** Équipe propriétaire qui fournit les clés IA et la politique de sécurité d'équipe par défaut.
3. Sélectionnez les membres de l'équipe autorisés à accéder à l'espace.
4. Cliquez sur **Enregistrer**.

### Protection des rattachements d'annuaire
Lorsqu'un collaborateur bénéficie d'un accès automatique à une équipe et à ses espaces actifs via le **Group Mapping** d'annuaire, son retrait manuel dans la modale d'édition est bloqué afin que l'annuaire d'entreprise reste l'unique source de vérité.

---

## 4. Recommandations de structuration

* **Aligner sur les périmètres métier :** Découpez les espaces par service (RH, Finance, Juridique, Commercial, IT), par périmètre projet ou par langue de travail (`FR` et `EN`).
* **Maintenir des catégories lisibles :** Définissez 3 à 6 catégories claires par espace pour faciliter la recherche des `/Prompts` dans **Power Chat** et l'extension navigateur.
* **Exploiter le modèle de valeur :** Comme [Stratégie IA : Modèle de valeur](/fr/manager-guide/ai-strategy/) permet de régler un taux horaire et des gains de temps par espace de travail, séparer les fonctions métier dans des espaces dédiés améliore la précision du calcul de ROI.
