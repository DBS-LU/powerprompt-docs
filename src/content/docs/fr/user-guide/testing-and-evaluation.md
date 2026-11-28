---
title: "Test et évaluation multi-modèles"
description: "Tester en direct les Prompts, Compétences, Agents et bases de Connaissances, et comparer les modèles IA autorisés."
---

Power Prompt intègre des bancs de test dédiés directement dans ses éditeurs afin de vérifier le comportement d'un actif, son format de sortie, le filtrage DLP et son coût avant toute publication à l'équipe.

---

## 1. Prérequis

Avant de lancer un test d'exécution en direct :
1. Au moins une clé API de fournisseur IA (niveau organisation ou équipe) est configurée dans **Opérations > Organisation > Clés API**.
2. Au moins un modèle IA autorisé est activé dans **Administration > Modèles IA**.
3. Une politique de sécurité active est publiée dans **Opérations > Gouvernance > Politiques de sécurité**.

---

## 2. Tester un Prompt (`Exécuter`)

1. Ouvrez un prompt en brouillon ou publié dans **Actifs > Prompts**.
2. Cliquez sur **Exécuter** dans la carte **Statut** à droite pour ouvrir la fenêtre de test.
3. Sélectionnez un modèle IA autorisé :
   * Si le prompt est **Agnostique** ou associé à un modèle **Recommandé**, vous pouvez choisir librement tout modèle autorisé de votre équipe.
   * Si un modèle est **Verrouillé** sur le prompt, la fenêtre de test impose automatiquement ce modèle.
4. Renseignez les champs générés pour chaque variable `{{...}}` déclarée dans le prompt.
5. Lancez le test et contrôlez la réponse générée ainsi que la durée d'exécution, les volumes de tokens et le coût en euros.

---

## 3. Bancs de test dédiés aux autres actifs

Chaque type d'actif dispose d'un espace de test adapté à son fonctionnement :

| Type d'actif | Où tester | Éléments vérifiés |
|---|---|---|
| **Prompt** | Bouton **Exécuter** dans l'éditeur de Prompt | Variables `{{...}}`, modèle recommandé/verrouillé, filtrage DLP, texte généré, tokens et coût en euros. |
| **Compétence** | Tiroir **Tester la compétence** dans l'éditeur de Compétence | Entrées structurées, livrable libre ou structuré/mixte, bases de Connaissances liées, outils gouvernés et invite OAuth. |
| **Agent** | **Exécuter** / **Tester le brouillon** dans l'éditeur d'Agent (ou `@Agent` dans **Outils > Power Chat**) | Instructions système, Compétences rattachées, citations de Connaissances héritées, boucle d'outils et mémoire personnelle. Requiert des instructions système renseignées (fonctionne même sans modèle pré-lié). |
| **Connaissances** | **Actifs > Connaissances > Laboratoire de test & requêtes** | Recherche RAG pure (**Hybride**, **Vecteurs seuls**, **Mots-clés seuls**) avec scores de pertinence et contrôle DLP, sans coût d'appel LLM. |
| **Processus** | Action **Exécuter** dans **Actifs > Processus** ou simulation dans l'éditeur BPMN | Parcours complet du graphe, branchements (`XOR` / `AND`) et formulaires d'approbation humaine (HITL). |

---

## 4. Critères d'évaluation multi-modèles

Pour comparer plusieurs modèles cloud autorisés ou locaux (**Ollama**, **vLLM**) sur un même prompt ou une même compétence, appuyez-vous sur quatre critères factuels :

* **Respect des instructions :** stabilité de la structure, de la tonalité et des règles métier sur plusieurs essais.
* **Fiabilité du format de sortie :** capacité à produire des tableaux Markdown ou des livrables structurés conformes sans texte parasite.
* **Latence :** temps de réponse compatible avec un échange interactif ou un traitement automatisé.
* **Coût réel (EUR) :** comparaison entre modèles rapides économiques (classification, triage, extraction) et modèles avancés (analyses complexes), vérifiable dans **Opérations > Utilisation & coûts > FinOps**.
