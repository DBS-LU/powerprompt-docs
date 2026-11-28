---
title: "Bonnes pratiques et méthodologie IA"
description: "Recommandations opérationnelles pour concevoir des Prompts, Compétences, Agents IA, bases de connaissances RAG, processus BPMN 2.0, connecteurs et pilotage FinOps."
---

L'efficacité durable de Power Prompt repose sur une séparation claire entre types d'actifs, une organisation sobre des espaces de travail et des habitudes régulières de gouvernance côté utilisateurs, gestionnaires et administrateurs.

---

## 1. Prompts et modèles

* **Choisir des titres opérationnels explicites :** Indiquez immédiatement l'objectif métier et le domaine (par exemple `[Support] Synthèse d'incident` ou `[Juridique] Revue de clause de responsabilité`).
* **Structurer des catégories lisibles :** Maintenez 3 à 6 catégories claires par espace de travail pour retrouver rapidement vos `/Prompts` dans **Power Chat**, l'extension navigateur et le complément Microsoft 365.
* **Appliquer la règle des 4 tags :** Limitez chaque Prompt à 4 tags normalisés maximum pour conserver un filtrage fiable entre espaces.
* **Paramétrer les éléments récurrents :** Remplacez les données variables (client, date, langue, destinataire) par des `{{variables}}` dynamiques afin de réutiliser le même Prompt dans toute l'équipe.
* **Versionner plutôt que dupliquer :** Modifiez un Prompt publié existant via **Édition directe et brouillon automatique** avec des notes de version concises au lieu de multiplier les clones (`prompt_v2_final`).

### Architecture recommandée en 5 sections

```markdown
# 1. RÔLE
Vous êtes un [spécialiste du domaine concerné].

# 2. CONTEXTE
[Situation métier, destinataire et périmètre].

# 3. TÂCHE
[Instructions numérotées étape par étape].

# 4. CONTRAINTES
- Appuyez-vous exclusivement sur les données et sources fournies ; signalez explicitement toute information manquante.
- Conservez un ton professionnel, factuel et concis.

# 5. FORMAT DE SORTIE
Restituez un tableau Markdown comportant les colonnes :
| Sujet | Constat | Niveau de risque | Action recommandée |
```

---

## 2. Compétences (`Actifs > Compétences`)

* **Rester sans état et sans persona :** Formalisez uniquement la procédure opératoire répétable (SOP) en Markdown. Laissez la posture conversationnelle et les règles d'escalade à l'**Agent IA** appelant.
* **Ne pas dupliquer les règles de sécurité :** Les politiques de sécurité, le masquage DLP et les approbations HITL sont appliqués de façon centralisée dans **Opérations > Gouvernance**.
* **Laisser le modèle Agnostique par défaut :** Ne verrouillez un modèle précis que lorsqu'une Compétence dépend d'une capacité spécialisée ou d'une contrainte de conformité.
* **Adapter le mode de livrable :** Conservez **Format libre Markdown** (défaut) pour les rapports humains ; sélectionnez **Indicateurs et données précises (JSON)** ou **Format mixte** lorsque des passerelles BPMN `XOR` ou des intégrations API exploitent des champs typés.
* **Limiter explicitement les opérations de connecteurs :** Lors du rattachement d'un connecteur externe (Microsoft 365, Google Drive, MCP), utilisez **Sélectionner des opérations précises** et le filtre **Lecture seule uniquement** dès que l'écriture n'est pas nécessaire.

---

## 3. Agents IA et mémoire personnelle (`Actifs > Agents`)

* **Assembler plutôt qu'alourdir :** Concentrez les Instructions système en ligne de l'Agent sur son rôle, son périmètre et ses règles d'escalade, et rattachez des **Compétences** modulaires pour les procédures complexes.
* **Conserver la mémoire personnelle sur `OFF` par défaut :** Activez-la uniquement sur les Agents où mémoriser les préférences récurrentes d'un utilisateur apporte un gain concret.
* **Séparer mémoire individuelle et connaissances d'entreprise :** Ne stockez jamais de procédures partagées, clauses juridiques ou guides produit en mémoire personnelle ; centralisez tout corpus collectif dans **Actifs > Connaissances**.
* **Contrôler l'empreinte héritée avant publication :** Vérifiez les lignes `Via compétence` dans les panneaux **Connaissances** et **Outils** afin de maîtriser toutes les sources et actions exposées avant promotion en **Équipe** ou **Toute l'organisation**.

---

## 4. Bases de connaissances et RAG (`Actifs > Connaissances`)

* **Choisir le découpage selon la nature documentaire :**
  * **Compact (`256` tokens) :** FAQ, glossaires, fiches courtes.
  * **Standard (`512` tokens, par défaut) :** Procédures SOP, contrats, politiques internes, manuels utilisateurs.
  * **Large Context (`1024` tokens) :** Spécifications techniques longues et rapports détaillés.
* **Importer des sources numériques propres :** Utilisez des PDF dotés d'une véritable couche texte (passez l'OCR avant import pour les scans) et des titres structurés afin que chaque segment conserve son contexte hiérarchique.
* **Valider dans le `Laboratoire de test & requêtes` avant partage :** Contrôlez les segments dans l'**Inspecteur de document et segments**, testez questions naturelles et codes exacts en **Recherche hybride (RRF)**, vérifiez le masquage **DLP / PII** actif et testez une **Simulation réponse IA** avant de raccorder la base aux Agents en production.

---

## 5. Processus BPMN 2.0 et HITL (`Actifs > Processus`)

* **Garder une granularité lisible :** Visez 6 à 14 étapes métier par processus plutôt que de fragmenter des actions mineures en micro-tâches.
* **Placer les Tâches Humaines aux vraies décisions :** Utilisez des **Tâches Humaines** (formulaire de décision et variables consultées en lecture seule) aux points exigeant responsabilité, validation métier ou gestion d'exception.
* **Relire systématiquement un import SOP :** Après **Importer SOP / Document**, examinez les **Points métier à vérifier** du bandeau de synthèse, qualifiez chaque tâche brouillon et reliez manuellement vos Compétences et Agents publiés avant publication.
* **Séparer connecteurs interactifs et automatisations autonomes :** Utilisez des connecteurs gérés par l'organisation (`n8n`, Webhooks d'action, serveurs Bearer/Clé API/HMAC) pour les processus planifiés Cron plutôt que des connecteurs OAuth 2.1 personnels.

---

## 6. Gouvernance, sécurité et FinOps pour les gestionnaires

* **Appliquer moindre privilège et MFA :** Attribuez **Utilisateur standard** par défaut, réservez **Gestionnaire d'organisation** aux responsables désignés, imposez la MFA TOTP à tous les gestionnaires (obligatoire pour les comptes Break-Glass) et revoyez régulièrement les accès.
* **Adapter les politiques de sécurité par sensibilité métier :** Conservez **Standard** en socle d'organisation, affectez **Strict** aux équipes RH, Juridique et Finance, et réservez **Critique** (chat éphémère, blocage strict, HITL obligatoire) aux opérations réglementées.
* **Activer la double validation (4 yeux) dès que possible :** Activez l'option 4 yeux dans **Opérations > Gouvernance > Politiques de sécurité** dès que deux Gestionnaires d'organisation actifs sont en place.
* **Piloter FinOps et Modèle de valeur chaque mois :** Suivez le coût moyen par exécution par modèle et type d'actif dans **Opérations > Utilisation & coûts > FinOps**, fixez des budgets mensuels dans **Quotas & budgets** et ajustez les taux horaires par espace dans **Opérations > Stratégie IA > Modèle de valeur**.
