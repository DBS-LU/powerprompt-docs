---
title: "Collaboration, visibilité et commentaires"
description: "Utiliser les commentaires par version, comprendre les niveaux de visibilité des actifs, le mode audit lecture seule et la copie d'actifs."
---

Power Prompt encadre la collaboration d'équipe sur les **Prompts**, **Compétences**, **Agents**, **Processus** et bases de **Connaissances** tout en maintenant une séparation claire des droits et de la traçabilité.

---

## 1. Commentaires rattachés aux versions

Chaque **Prompt**, **Compétence**, **Agent** ou base de **Connaissances** enregistré dispose d'une carte **Commentaires (N)** dans la colonne de droite de l'éditeur :

1. Ouvrez l'actif enregistré en mode édition ou consultation.
2. Descendez jusqu'à la carte **Commentaires** située sous le bloc **Statut**.
3. Utilisez le sélecteur de version compact à côté du titre pour filtrer les échanges sur la version active (`1.0`, `1.1`, `2.0`), une version antérieure ou **Tous**.
4. Rédigez votre remarque, demande de révision ou validation et envoyez.

Les commentaires restent associés à la version sur laquelle ils ont été publiés afin de conserver le contexte des évolutions successives.

---

## 2. Niveaux de visibilité et mode audit

### Prompts (`Actifs > Prompts`)
* **Avant première publication (`Brouillon 1.0`) :** visible uniquement par l'auteur et en mode audit lecture seule par les managers habilités.
* **Dès publication :** automatiquement accessible aux membres autorisés de l'**Espace de travail** et de la **Catégorie** de classement.

### Compétences, Agents, Processus et Connaissances (`Classification`)
Depuis le menu **Classification** de l'éditeur, les actifs publiés proposent trois niveaux de visibilité :

| Visibilité | Qui peut consulter et exécuter | Qui peut attribuer cette visibilité |
|---|---|---|
| **Moi uniquement** | Créateur seul (plus consultation en audit lecture seule par les Gestionnaires d'équipe, Gestionnaires d'organisation et Administrateurs plateforme). Imposé automatiquement sur un brouillon `1.0` non publié. | Tout utilisateur authentifié |
| **Équipe** | Tous les membres de l'équipe propriétaire (visibilité par défaut à la première publication). | Membres autorisés de l'équipe et managers |
| **Toute l'organisation** | Toutes les équipes de l'organisation (l'actif reste maintenu par son équipe propriétaire). | Gestionnaires d'équipe, Gestionnaires d'organisation et Administrateurs plateforme |

> **Mode audit lecture seule :** lorsqu'un Gestionnaire d'équipe ou un Gestionnaire d'organisation ouvre un actif privé (**Moi uniquement**) appartenant à un collaborateur, l'interface s'affiche en lecture seule (icône d'œil) afin de permettre le contrôle sans altérer le brouillon personnel.

---

## 3. Copier et Dupliquer : deux actions distinctes

Dans les tableaux et éditeurs, Power Prompt sépare deux opérations :
* **Copier (icône presse-papiers) :** copie un texte Markdown prêt à l'emploi dans votre presse-papiers pour un usage dans un outil externe (instructions du Prompt ; méthode SOP accompagnée des entrées et sorties attendues pour une Compétence ; instructions système pour un Agent). Les copies d'actifs enregistrés sont comptabilisées dans les indicateurs d'adoption de **Opérations > Stratégie IA > Adoption & ROI**.
* **Dupliquer (icône double page) :** crée un nouvel actif indépendant en brouillon dans Power Prompt afin de le reclasser et de le faire évoluer séparément.
