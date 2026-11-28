---
title: "Versionnement, brouillon automatique et comparaison visuelle"
description: "Numérotation unifiée à deux chiffres (1.0, 1.1, 2.0), édition directe avec brouillon automatique, comparaison visuelle et résolution automatique entre actifs."
---

Power Prompt applique un modèle de versionnement unique sur les **Prompts**, **Compétences**, **Agents**, bases de **Connaissances** et **Politiques de sécurité**. Chaque version publiée est immuable afin que les journaux d'audit et certificats d'exécution reflètent exactement le contenu exécuté.

---

## 1. Numérotation à deux chiffres (`MAJEURE.MINEURE`)

Tous les actifs gouvernés utilisent une numérotation décimale à deux positions (`1.0`, `1.1`, `1.2`, `2.0`) :
* **Brouillon initial et première publication :** tout nouvel actif démarre en **Brouillon `1.0`** et se publie directement en **Publié `1.0`** en un clic (sans fenêtre modale intermédiaire).
* **Mise à jour mineure (`+0.1`, choix par défaut) :** adaptée aux ajustements de formulation, précisions ou évolutions compatibles (par exemple `1.0 -> 1.1`).
* **Version majeure (`+1.0`) :** adaptée aux évolutions structurelles, nouveaux contrats de données ou changements d'outils (par exemple `1.0 -> 2.0` ou `1.3 -> 2.0`).

---

## 2. Édition directe et brouillon automatique

Power Prompt supprime toute étape manuelle de déverrouillage tout en protégeant intégralement les versions en production :

1. **Édition directe :** ouvrir un actif publié (`1.0 Publié`) affiche directement ses champs en mode éditable si votre rôle vous autorise à le modifier. Aucun bouton préalable « Créer un nouveau brouillon » n'est nécessaire.
2. **Création automatique du brouillon à l'enregistrement :** lorsque vous modifiez une version publiée (`1.0`) et cliquez sur **Enregistrer**, Power Prompt crée automatiquement un brouillon de travail unique (`1.1 Brouillon`) sans toucher à la `1.0 Publié`. Les collaborateurs, Agents et Processus continuent d'exécuter `1.0 Publié`.
3. **Brouillon actif unique :** un actif comporte au maximum un seul brouillon en cours au-dessus de sa dernière version publiée.
4. **Suppression d'un brouillon de travail :** cliquer sur **Supprimer** depuis un brouillon `1.1` supprime **uniquement le brouillon** (après confirmation en un clic) et recharge directement `1.0 Publié` dans l'éditeur.
5. **Publication d'une nouvelle version :** cliquer sur **Publier** sur une version publiée modifiée ou sur un brouillon `1.1` ouvre la fenêtre **Publier la version** :
   * Choisissez **Mise à jour mineure (+0.1)** ou **Version majeure (+1.0)**.
   * Saisissez les **Notes de version *** obligatoires résumant les changements.
   * Choisir **Version majeure (+1.0)** depuis un brouillon `1.1` renumérote et promeut directement le brouillon en **`2.0` Publié**, sans créer de version `1.1` fantôme.

| État courant de l'actif | Action **Enregistrer** | Action **Publier** | Action **Supprimer** |
|---|---|---|---|
| **Création** | Crée **Brouillon `1.0`** | Crée et publie **Publié `1.0`** (1 clic) | Masqué |
| **Brouillon `1.0` (jamais publié)** | Met à jour **Brouillon `1.0`** | Publie **Publié `1.0`** (1 clic) | Supprime l'actif complet |
| **Publié `1.0` (non modifié)** | Désactivé | Désactivé | Supprime ou archive l'actif (saisie `DELETE`) |
| **Publié `1.0` (modifié)** | Crée automatiquement **Brouillon `1.1`** | Ouvre la fenêtre **Publier la version** (`1.1` ou `2.0`) | Supprime ou archive l'actif (saisie `DELETE`) |
| **Brouillon `1.1` (sur Publié `1.0`)** | Met à jour **Brouillon `1.1`** | Ouvre la fenêtre **Publier la version** (`1.1` ou `2.0`) | Supprime **uniquement Brouillon `1.1`** et recharge **Publié `1.0`** |

---

## 3. Comparer deux versions (`Comparer`)

Les éditeurs ouvrent toujours la tête active la plus récente (le brouillon en cours s'il existe, sinon la dernière version publiée). Pour consulter l'historique ou vérifier les modifications d'un brouillon :

1. Cliquez sur **Comparer** dans la carte **Statut** à droite (le bouton est actif dès que l'actif dispose d'au moins deux versions actives, par exemple `1.0` publiée + `1.1` brouillon, ou `1.0` + `1.1` publiées).
2. Alternez entre le mode **Côte à côte** et le **Diff visuel** (ajouts et suppressions surlignés).
3. Consultez les notes de version, l'auteur et la date de publication de chaque version.

Selon le type d'actif, la comparaison porte sur :
* **Prompts :** contenu du prompt et notes de version.
* **Compétences :** instructions de la méthode opératoire (SOP) et notes de version.
* **Agents :** synthèse de configuration (Compétences, Connaissances, Modèles, Mémoire), description du rôle et instructions système.
* **Connaissances :** liste des documents (nom, taille, nombre de segments), notes et description.

---

## 4. Résolution automatique sur la dernière version publiée

Les liaisons entre actifs (**Agents** utilisant des **Compétences** ou des bases de **Connaissances**, **Processus** appelant des **Agents** ou des **Compétences**) pointent automatiquement vers la **dernière version publiée** :

* **Isolation stricte des brouillons :** un brouillon (`1.1 Brouillon`) n'est jamais exécuté par un Agent parent, un Processus BPMN, **Outils > Power Chat** ou les extensions. Il ne peut être testé que dans le banc de test local de son éditeur (ou dans le **Laboratoire de test & requêtes** pour une base de Connaissances).
* **Propagation immédiate à la publication :** dès qu'une nouvelle version d'une Compétence ou d'une base de Connaissances est publiée, toutes les exécutions suivantes des Agents ou Processus qui l'utilisent bénéficient automatiquement de cette mise à jour sans republication manuelle du parent.
* **Traçabilité exacte à l'exécution :** chaque exécution enregistre le numéro de version exact et l'empreinte cryptographique dans **Opérations > Exécutions > Journal d'exécution**.
