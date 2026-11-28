---
title: "Modèles de prompts et import"
description: "Utiliser l'onglet Actifs > Prompts > Modèles pour consulter et instancier des modèles de prompts, et importer des prompts existants par CSV."
---

L'onglet **Modèles** accessible dans **Actifs > Prompts > Modèles** présente des modèles de prompts prêts à l'emploi sous forme de cartes, visuellement distincts du tableau des prompts opérationnels. Associé aux outils d'import CSV et à **Outils > Builder**, il permet à une entreprise de démarrer rapidement et de structurer sa bibliothèque sans partir de zéro.

---

## 1. Parcourir l'onglet Modèles

1. Ouvrez **Actifs > Prompts** dans la barre latérale gauche.
2. Sélectionnez l'onglet **Modèles** en haut de la page.
3. Utilisez la barre de recherche et les filtres (catégorie, tags) pour identifier un modèle adapté à votre besoin.
4. Ouvrez une carte pour consulter son titre, sa description, ses instructions et les variables `{{...}}` qu'elle utilise.

> **Note :** les entrées de l'onglet **Modèles** sont des références en lecture seule pour les utilisateurs et managers. Elles ne disposent ni d'historique de versions ni de commentaires ; le cycle de versionnement commence dès que vous créez une copie opérationnelle dans un espace de travail.

---

## 2. Instancier un modèle dans un espace de travail

Pour adapter un modèle à votre activité quotidienne :

1. Ouvrez la carte du modèle et cliquez sur **Utiliser ce modèle**.
2. Choisissez l'**Espace de travail** et la **Catégorie** de destination.
3. Power Prompt crée une copie indépendante en brouillon (`1.0`) dans **Actifs > Prompts**.
4. Ajustez librement le texte, les variables, les tags (jusqu'à `4`) ou les modèles d'exécution, puis cliquez sur **Enregistrer** ou **Publier**.

Les modifications apportées à votre prompt opérationnel n'affectent jamais le modèle source de l'onglet **Modèles**.

---

## 3. Importer des prompts par fichier CSV

Une organisation disposant déjà d'une bibliothèque existante peut l'intégrer rapidement grâce à l'outil d'import CSV :

* **Résolution multilingue des tags :** les libellés de tags indiqués dans le fichier CSV sont reconnus automatiquement en français et en anglais d'après le référentiel de tags de la plateforme.
* **Respect du plafond de 4 tags :** chaque ligne importée peut contenir au maximum **4 tags distincts** ; toute ligne dépassant cette limite est signalée lors de la validation.
* **Classement direct :** les prompts importés sont rattachés à un **Espace de travail** et une **Catégorie** valides dès l'importation.

---

## 4. Administration de l'onglet Modèles

* **Déploiement SaaS européen :** le catalogue de l'onglet **Modèles** est maintenu de manière centralisée ; les utilisateurs consultent les modèles et les instancient dans leurs espaces de travail.
* **Déploiement On-Premise :** les **Administrateurs plateforme** peuvent créer, modifier, importer par CSV ou retirer des entrées dans l'onglet **Modèles** afin de mettre des prompts de référence internes à disposition des équipes.
