---
title: "Bibliothèque, catégories et tags"
description: "Naviguer dans Actifs > Prompts : tableaux par catégories repliables, filtres compacts, favoris, plafond de 4 tags, déplacement et règles de suppression sécurisée."
---

**Actifs > Prompts** constitue le catalogue central des prompts opérationnels de votre organisation, structuré par **Équipe**, **Espace de travail** et **Catégorie**.

---

## 1. Navigation et barre d'outils

![Bibliothèque Actifs > Prompts avec les onglets Prompts et Modèles, la recherche et les filtres compacts](/images/v2/fr/prompts-library.png)

En haut de **Actifs > Prompts**, deux onglets distinguent les prompts opérationnels des modèles :
* **Prompts :** vue tabulaire regroupée par catégories repliables. Cliquer sur l'en-tête d'une catégorie ouvre la vue détaillée de cette catégorie.
* **Modèles :** galerie de cartes des modèles prêts à l'emploi (consultez [Modèles de prompts et import](/fr/user-guide/template-catalog/)).

La barre d'outils compacte située sous les onglets regroupe :
1. **Champ de recherche :** filtrage instantané sur les titres et descriptions des prompts.
2. **Sélecteurs Équipe et Espace de travail :** restreignent l'affichage au périmètre choisi.
3. **Menu Filtres :** panneau compact regroupant **Statut** (`Tous les statuts`, `Publié`, `Brouillon`), **Date de création** et **Tags**, avec compteur de filtres actifs et lien **Réinitialiser**.
4. **Bouton Favoris (`☆`) :** bouton carré filtrant l'affichage sur vos prompts favoris.
5. **Menu Créer :** création d'un prompt, d'une catégorie ou import CSV (selon votre rôle).

---

## 2. Structurer les catégories

Les catégories découpent chaque espace de travail en dossiers métier lisibles (par exemple : *Revue contractuelle*, *Support client*, *Analyse financière*, *Recrutement*).

* Tout prompt doit être rattaché à une catégorie valide de son espace de travail.
* Les **Gestionnaires d'équipe**, **Gestionnaires d'organisation** et **Administrateurs plateforme** peuvent créer, renommer et organiser les catégories dans leurs espaces autorisés.
* La suppression d'une catégorie est bloquée tant qu'elle contient encore des prompts actifs ; déplacez-les ou supprimez-les au préalable.

---

## 3. Tags et plafond de 4 tags

Les tags assurent une classification transversale au-delà des espaces de travail et des catégories :
* Chaque prompt accepte **jusqu'à 4 tags distincts** issus du référentiel bilingue géré par la plateforme.
* Le référentiel est administré de manière centralisée dans **Administration > Configuration > Tags de Prompts** afin de garantir la cohérence des libellés en français et en anglais.
* Utilisez le filtre **Tags** dans le menu **Filtres** pour retrouver rapidement tous les prompts correspondants.

---

## 4. Actions par ligne et déplacement de prompts

Chaque ligne du tableau propose des actions directes à droite :
* **Favori (`☆`) :** ajoute ou retire le prompt de vos favoris personnels (également mis en tête dans `/Prompts` de **Outils > Power Chat** et dans l'extension navigateur).
* **Copier :** copie le contenu du prompt dans le presse-papiers.
* **Éditer / Consulter :** ouvre l'éditeur complet (ou la vue en lecture seule lorsqu'un Utilisateur standard consulte le prompt publié d'un autre collaborateur).
* **Déplacer / Reclasser :** modifie l'**Espace de travail** et la **Catégorie** depuis le menu **Classification** de l'éditeur. Le déplacement d'un prompt publié créé par un autre utilisateur est réservé aux managers.
* **Supprimer :** ouvre la fenêtre de confirmation standardisée.

---

## 5. Règles de suppression sécurisée

Power Prompt protège l'intégrité des journaux d'audit et des actifs partagés grâce à deux niveaux de confirmation :
* **Confirmation en un clic :** s'applique aux brouillons (y compris la suppression d'un brouillon `v+1` sans toucher à la version publiée).
* **Confirmation par saisie du mot `DELETE` :** exigée avant la suppression de tout prompt publié partagé.
* **Préservation des traces d'audit :** un prompt qui n'a jamais été exécuté est supprimé définitivement. Un prompt déjà référencé dans l'historique d'exécution ou les statistiques FinOps est archivé proprement afin de préserver la fiabilité des rapports et de l'audit.
