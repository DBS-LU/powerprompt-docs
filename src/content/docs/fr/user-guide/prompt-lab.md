---
title: "Builder : Architecte de prompt, Optimisation et Architecte de compétence"
description: "Utiliser Outils > Builder pour concevoir des prompts, optimiser des prompts existants et convertir des procédures ou fichiers SKILL.md en Compétences gouvernées."
---

**Outils > Builder** est l'atelier d'ingénierie assistée permettant de concevoir des prompts structurés, d'améliorer des prompts existants et de formaliser des méthodes opératoires sous forme de **Compétences (Skills)** gouvernées.

Les trois onglets de **Builder** s'exécutent sur les modèles système configurés par la plateforme, sous contrôle des politiques de sécurité et des quotas journaliers : vous pouvez donc les utiliser avant même d'avoir enregistré une clé API d'exécution dans votre équipe.

---

## 1. Navigation dans Builder

![Atelier Builder regroupant les onglets Architecte de prompt, Optimisation de prompt et Architecte de compétence](/images/v2/fr/builder.png)

Ouvrez **Outils > Builder** pour accéder aux trois onglets reposant sur la même mise en page à deux cartes (paramètres et saisie à gauche, résultat et enregistrement à droite) :

| Onglet | Rôle principal | Actif créé |
|---|---|---|
| **Architecte de prompt** | Générer un prompt structuré (ou les instructions système d'un Agent) à partir d'un besoin exprimé en langage naturel. | Prompt en brouillon `1.0` dans **Actifs > Prompts** (ou Agent en brouillon `1.0` dans **Actifs > Agents** si le type **Agent (System Prompt)** est choisi). |
| **Optimisation de prompt** | Auditer, clarifier et renforcer un prompt existant avec affichage d'un diff visuel. | Prompt en brouillon `1.0` dans **Actifs > Prompts** ou copie dans le presse-papiers. |
| **Architecte de compétence** | Transformer une méthode métier, une procédure interne (`.docx`, `.pdf`, `.txt`) ou un fichier `SKILL.md` en Compétence gouvernée. | Compétence en brouillon `1.0` dans **Actifs > Compétences**, avec la méthode et les champs I/O pré-remplis. |

---

## 2. Architecte de prompt

Utilisez **Outils > Builder > Architecte de prompt** lorsque vous partez d'un besoin métier à formaliser.

### Paramétrage (carte gauche)
1. **Type de prompt :** choisissez l'objectif visé (dont **Standard / Tout** pour un prompt généraliste, ou **Agent (System Prompt)** pour concevoir la posture et les instructions système d'un Agent IA).
2. **Modèle cible :** sélectionnez le modèle cible souhaité pour adapter la structure.
3. **Tonalité :** choisissez le registre rédactionnel attendu.
4. **Zone de saisie :** décrivez la tâche, le contexte, le livrable attendu et les contraintes (jusqu'à `5 000` caractères).
5. **Langue de sortie :** initialisée sur la langue active de l'interface et modifiable avant génération.
6. Cliquez sur **Générer**.

### Relecture et enregistrement (carte droite)
* Basculez entre les quatre formats proposés : **Markdown Standard**, **Claude (Balises XML)**, **Markdown GPT** et **JSON**.
* Cliquez sur **Copier** pour copier le résultat dans le presse-papiers.
* Cliquez sur **+ Ajouter à mes prompts** pour l'enregistrer en brouillon `1.0` (la sélection d'un **Espace de travail** et d'une **Catégorie** valides est obligatoire).
* Lorsque le **Type de prompt** sélectionné est **Agent (System Prompt)**, le bouton devient automatiquement **+ Créer l'agent** : il crée un Agent privé en brouillon `1.0` avec ses instructions système pré-remplies et ouvre son éditeur.

---

## 3. Optimisation de prompt

Utilisez **Outils > Builder > Optimisation de prompt** pour retravailler un prompt existant sans repartir de zéro.

1. Sélectionnez un profil d'amélioration actif paramétré par l'Administrateur plateforme.
2. Collez votre prompt existant dans le panneau gauche (dans la limite configurée, `50 000` caractères par défaut).
3. Lancez l'optimisation : le moteur améliore la clarté et la structure tout en préservant les `{{variables}}` dynamiques et les contraintes de sécurité.
4. Dans le panneau droit, alternez entre **Prompt amélioré** et **Diff visuel** pour vérifier chaque ajout ou suppression.
5. Cliquez sur **Copier** ou **+ Ajouter à mes prompts** (en choisissant l'espace de travail et la catégorie de destination).

---

## 4. Architecte de compétence (conversion de SOP et fichiers `SKILL.md`)

Utilisez **Outils > Builder > Architecte de compétence** pour convertir une procédure récurrente en **Compétence** gouvernée Power Prompt.

### Saisie et pièce jointe SOP (carte gauche)
1. Sélectionnez la **Tonalité** souhaitée.
2. Si vous partez d'un document existant, cliquez sur **Joindre une SOP** (formats acceptés : `.docx`, `.pdf`, `.md`, `.txt`).
   * Power Prompt extrait le texte strictement en mémoire vive sans trace sur disque et applique automatiquement le contrôle DLP.
   * Cette fonction prend aussi bien en charge vos procédures Word/PDF internes que des fichiers Markdown au format ouvert `SKILL.md`.
3. Ajoutez une consigne courte précisant l'usage attendu ou les critères de décision (jusqu'à `10 000` caractères), vérifiez la langue de sortie puis cliquez sur **Générer**.

### Relecture de la compétence générée (carte droite)
Le résultat s'affiche dans deux sous-onglets éditables :
1. **Méthode SOP :** procédure Markdown structurée (objectif, règles, étapes, contrôle qualité, format de livrable). Par défaut, les compétences générées utilisent une sortie en texte libre Markdown sans imposer de schéma rigide.
2. **Données & Livrables :** paramètres d'entrée et livrables structurés optionnels déduits automatiquement de la méthode.

Cliquez sur **Copier** ou **+ Ajouter à mes compétences** pour enregistrer la compétence en brouillon `1.0` dans **Actifs > Compétences**, où vous pourrez lui associer des Connaissances, des Outils gouvernés et un modèle d'exécution avant publication.

---

## 5. Quel onglet choisir ?

| Situation | Onglet recommandé |
|---|---|
| Créer un nouveau prompt à partir d'un besoin exprimé en texte libre | **Architecte de prompt** |
| Rédiger les instructions système d'un nouvel Agent | **Architecte de prompt** (avec **Type de prompt = Agent (System Prompt)**) |
| Corriger, structurer ou renforcer un prompt existant | **Optimisation de prompt** |
| Transformer une SOP Word/PDF ou un fichier `SKILL.md` en Compétence réutilisable | **Architecte de compétence** |
