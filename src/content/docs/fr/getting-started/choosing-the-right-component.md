---
title: "Quel composant choisir ?"
description: "Guide de décision pour savoir quand créer un Prompt, une Compétence (Skill), un Agent IA, un Processus BPMN 2.0, une base de Connaissances ou une Politique de sécurité."
---

Power Prompt structure les usages IA d'entreprise autour de **six composants gouvernés distincts**. Choisir le bon composant dès le départ garde vos espaces lisibles, évite toute sur-complexité et garantit l'application cohérente des règles de sécurité.

---

## 1. Matrice de décision rapide

| Votre besoin | Composant recommandé | Emplacement dans l'interface | Qui crée et publie |
|---|---|---|---|
| Réutiliser une consigne rédigée, avec ou sans `{{variables}}` | **[Prompt](/fr/user-guide/creating-prompts/)** | **Actifs > Prompts** | Tout collaborateur (dans une catégorie d'espace autorisée) |
| Formaliser une méthode métier ou procédure SOP répétable (livrable libre, JSON ou hybride, avec ou sans outils) | **[Compétence (Skill)](/fr/user-guide/skills/)** | **Actifs > Compétences** | Collaborateur (`Moi uniquement`) ou Gestionnaire (`Équipe` / `Organisation`) |
| Réunir une posture/des instructions, des Compétences, des bases de Connaissances, des outils et une mémoire optionnelle | **[Agent IA](/fr/user-guide/agents/)** | **Actifs > Agents** | Collaborateur (`Moi uniquement`) ou Gestionnaire (`Équipe` / `Organisation`) |
| Enchaîner plusieurs étapes avec conditions (`XOR`), branches parallèles (`AND`) ou validations humaines (HITL) | **[Processus (BPMN 2.0)](/fr/user-guide/processes/)** | **Actifs > Processus** | Collaborateur (`Moi uniquement`) ou Gestionnaire (`Équipe` / `Organisation`) |
| Ancrer les réponses sur des documents internes vérifiables, des notes métier ou des sources cloud fédérées | **[Base de connaissances](/fr/user-guide/knowledge/)** | **Actifs > Connaissances** | Collaborateur (`Moi uniquement`) ou Gestionnaire (`Équipe` / `Organisation`) |
| Imposer un niveau de sécurité, des règles DLP/PII, la rétention du chat, des budgets ou des validations HITL | **[Politique de sécurité](/fr/manager-guide/governance-and-policies/)** | **Opérations > Gouvernance > Politiques de sécurité** | Gestionnaire d'organisation ou Administrateur plateforme |

---

## 2. Comment les composants s'articulent

Chaque composant assure un rôle précis et s'appuie sur les couches précédentes sans duplication :

```mermaid
flowchart LR
    KB["Bases de connaissances\n(Sources vérifiées)"] --> SK["Compétences (Skills)\n(Procédures SOP)"]
    TOOLS["Outils natifs &\nConnecteurs"] --> SK
    KB --> AG["Agents IA\n(Rôle + Mémoire)"]
    TOOLS --> AG
    SK --> AG
    AG --> PR["Processus BPMN 2.0\n(Orchestration & HITL)"]
    SK --> PR
    PR --> EX["Centre d'exécution\n(Approbations & Journal)"]
    AG --> EX
    POL["Politiques de sécurité\n(DLP, Rétention & Garde-fous)"] -.-> EX
```

**Lecture de la chaîne :**
1. Les **Bases de connaissances** fournissent les faits internes vérifiés, et les **Outils natifs & Connecteurs** fournissent les actions (génération bureautique, recherche web, Microsoft 365, Google Drive, MCP, Webhooks).
2. Les **Compétences (Skills)** encapsulent une méthode opératoire répétable (SOP) sans persona conversationnel.
3. Les **Agents IA** associent des instructions système (posture), une ou plusieurs Compétences, des bases de Connaissances, des outils et une mémoire personnelle optionnelle. Ils s'invoquent dans **Outils > Power Chat** (`@Agent`) ou au sein d'un Processus.
4. Les **Processus BPMN 2.0** orchestrent Compétences, Agents, connecteurs système, branchements conditionnels et validations humaines (HITL) dans un flux auditable.
5. Les **Politiques de sécurité** encadrent automatiquement chaque exécution (chat, bancs de test, Processus, API) et consignent la preuve dans **Opérations > Exécutions > Journal d'exécution**.

---

## 3. Exemples concrets : rester au composant le plus simple

Choisissez toujours le composant le plus simple répondant au besoin, puis montez d'un cran uniquement lorsque l'usage l'exige :

| Situation concrète | Choix adapté | Justification |
|---|---|---|
| « Mon équipe doit rédiger des e-mails de suivi client homogènes avec `{{nom_client}}` et `{{sujet}}`. » | **Prompt** | Une consigne structurée avec variables, appelée via `/Prompts` dans **Power Chat** ou l'extension navigateur, suffit pleinement. |
| « Je veux une grille d'analyse contractuelle en 5 points restituant à la fois un rapport et des indicateurs JSON stricts. » | **Compétence (Skill)** | Procédure répétable en mode **Hybride** ou **JSON structuré**, réutilisable dans plusieurs Agents et Processus. |
| « Je veux un assistant juridique dans Power Chat s'appuyant sur notre base documentaire, deux Compétences d'analyse et SharePoint. » | **Agent IA** | Regroupe posture, Compétences héritées, citations RAG et connecteurs gouvernés dans un `@Agent` interactif. |
| « Si le niveau de risque dépasse un seuil, soumettre le dossier à un juriste pour approbation formelle avant d'envoyer la synthèse par Webhook. » | **Processus BPMN 2.0** | Nécessite un branchement déterministe `XOR`, une pause dans la **Boîte d'approbation (HITL)** et un certificat d'audit complet. |

---

## 4. Périmètre, visibilité et cycle de vie en un coup d'œil

* **Rattachement :** chaque actif est rattaché à une **Organisation -> Équipe -> Espace de travail** (et une **Catégorie** pour les Prompts), réglable depuis le bouton **Classification** dans chaque éditeur.
* **Trois niveaux de visibilité (Compétences, Agents, Connaissances, Processus) :** **Moi uniquement** (privé), **Équipe** (partagé avec les membres de l'équipe) et **Toute l'organisation**. Les Prompts héritent directement de la portée de leur **Équipe -> Espace de travail -> Catégorie**.
* **Mises à jour sans coupure :** modifier un actif publié crée automatiquement un brouillon de travail sans perturber les collègues ni les Processus en production (voir [Versionnement & brouillon auto](/fr/user-guide/versioning-and-history/)).
* **Étape suivante :** consultez [Rôles & droits d'accès](/fr/getting-started/roles/) pour vérifier ce que chaque profil peut créer, partager et gouverner.
