---
title: "Variables dynamiques dans vos prompts"
description: "Déclarer des variables {{variable}} dans les prompts, utiliser les formulaires d'exécution automatiques, les options de copie et le filtrage DLP."
---

Les **variables dynamiques** transforment une instruction statique en prompt paramétrable et réutilisable. Elles se déclarent directement dans le corps du prompt entre doubles accolades : `{{nom_variable}}`.

---

## 1. Déclarer des variables dans l'éditeur

1. Ouvrez un prompt dans **Actifs > Prompts** (onglet **Écrire**).
2. Insérez des emplacements partout où une donnée variable est attendue : par exemple `{{nom_client}}`, `{{date_echeance}}`, `{{extrait_document}}`.
3. Power Prompt détecte automatiquement chaque variable `{{...}}` et génère le formulaire de saisie correspondant à chaque test ou exécution.

Privilégiez des noms courts et explicites en minuscules sans espace (`{{type_contrat}}`, `{{limite_mots}}`) afin que les champs du formulaire restent immédiatement compréhensibles par toute l'équipe.

---

## 2. Comportement des champs de variables

Chaque variable de prompt est présentée sous forme de champ texte polyvalent acceptant :
* **Des libellés courts :** nom de client, métier, tonalité ou identifiant (`{{public_cible}}`).
* **Des valeurs numériques :** seuils, plafonds de mots ou montants (`{{limite_mots}}`).
* **Des dates et échéances :** délais de livraison ou périodes de reporting (`{{date_echeance}}`).
* **Des textes longs :** clauses contractuelles, notes de réunion ou messages clients (`{{texte_source}}`).

---

## 3. Exemple de prompt paramétré

```markdown
Vous êtes analyste conformité chargé de relire un contrat fournisseur.

Contexte :
- Organisation cliente : {{nom_entreprise}}
- Type de contrat : {{type_contrat}}
- Échéance de revue : {{date_echeance}}

Extrait source :
"""
{{extrait_source}}
"""

Instructions :
1. Identifiez les trois principaux risques opérationnels ou réglementaires en moins de {{limite_mots}} mots.
2. Proposez une formulation de révision concrète pour chaque point.
3. Rédigez la synthèse dans un ton {{tonalite_livrable}}.
```

---

## 4. Exécution, options de copie et sécurité

### Dans la fenêtre de test (`Exécuter`)
* Cliquer sur **Exécuter** dans l'éditeur de prompt génère un formulaire interactif comportant un champ par variable détectée.
* Renseignez les valeurs et contrôlez l'aperçu du texte résolu avant de lancer l'exécution sur un modèle IA autorisé.

### Dans `Outils > Power Chat` (`/Prompts`)
* Sélectionner un prompt paramétré via `/Prompts` dans **Outils > Power Chat** affiche une ligne compacte de champs de variables directement au-dessus du compositeur.
* Saisissez les valeurs puis envoyez la requête avec le modèle autorisé de votre choix.

### Options de copie
* **Copier avec variables :** copie le prompt brut conservant ses balises `{{nom_variable}}` (utile pour partager ou documenter la structure du prompt).
* **Copier avec valeurs :** remplace chaque variable par la valeur saisie et copie le texte final prêt à l'emploi dans le presse-papiers.

### Filtrage DLP & PII automatique
Toutes les valeurs saisies dans les variables dynamiques sont inspectées par les **Règles DLP & PII** actives de votre organisation avant tout envoi vers un modèle IA. Les données sensibles sont masquées ou bloquées conformément à la politique de sécurité en vigueur.
