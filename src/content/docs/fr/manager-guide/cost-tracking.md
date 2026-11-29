---
title: "Utilisation, FinOps, quotas et journaux d'activité"
description: "Suivre l'utilisation IA, la ventilation FinOps en EUR par équipe, modèle, type d'actif et utilisateur, piloter les quotas mensuels et consulter les journaux d'activité dans Opérations > Utilisation & coûts."
---

La section **Opérations > Utilisation & coûts** regroupe dans un espace unique à cinq onglets le suivi de consommation IA, l'imputation financière (**FinOps**), le pilotage des quotas et budgets mensuels, la télémétrie par clé API et les journaux d'activité opérationnels.

Tous les montants financiers sont unifiés en **`€ EUR`** et réconciliés 1:1 avec **Opérations > Exécutions > Journal d'exécution** et le catalogue tarifaire des modèles autorisés. Les totaux FinOps historiques sont préservés dans des agrégats quotidiens anonymisés même après purge de rétention des journaux détaillés.

---

## 1. Les cinq onglets de `Opérations > Utilisation & coûts`

![Tableau de bord FinOps Utilisation et coûts suivant les dépenses IA en EUR, les exécutions, les jetons et les modèles](/images/v2/fr/finops-usage.png)

### 1.1 `Utilisation IA` (onglet par défaut)
Suit les tendances d'usage sur la période et le périmètre sélectionnés :
* **5 cartes KPI :** Requêtes totales, volume de `TOKENS`, dépense cumulée (`€ EUR`), modèles IA actifs et contributeurs actifs.
* **Courbes temporelles :** **Utilisation quotidienne des tokens** et **Évolution des coûts dans le temps** par modèle et par équipe.
* **Filtres :** Période, organisation (Administrateur plateforme), équipe et espace de travail.

### 1.2 `FinOps`
Fournit la ventilation financière analytique et la refacturation interne :
* **4 cartes KPI :** Coût total (`€ EUR`), Exécutions totales, Tokens entrants (`Tokens In`) et Tokens sortants (`Tokens Out`).
* **Exporter CSV :** Télécharge un rapport CSV structuré combinant la synthèse globale et la ventilation par équipe (`Équipe`, `Exécutions`, `Tokens In`, `Tokens Out`, `Coût (€ EUR)`, `% Dépense totale`, `Statut budget`).
* **Quatre tableaux d'attribution paginés :**
  1. **Par équipe :** Exécutions, tokens entrants/sortants, coût (`€ EUR`), part de la dépense totale (`%`) et conformité au budget.
  2. **Par modèle résolu :** Appels, volume de tokens, coût cumulé et coût moyen par exécution pour chaque modèle réellement appelé à l'exécution.
  3. **Par type d'actif gouverné :** Répartition entre **Power Chat (Direct)**, **Prompts (Bibliothèque)**, **Compétences**, **Agents IA**, **Processus BPMN** et **Bases de connaissances**.
  4. **Par utilisateur :** Consommation individuelle dans le périmètre autorisé du gestionnaire.

### 1.3 `Quotas & budgets`
Permet d'encadrer mensuellement les coûts et volumes de tokens par équipe et par utilisateur :
* **4 cartes KPI :** **Dépense mensuelle totale**, **Équipes suivies**, **Utilisateurs suivis** et synthèse de conformité.
* **Deux tableaux paginés :**
  1. **Budgets et quotas d'équipe :** Dépense mensuelle (`€ EUR`), tokens mensuels, exécutions du mois, jauge d'utilisation, statut (`Conforme au quota`, `Proche de la limite`, `Dépassé` ou `Sans plafond` / `Illimité`) et bouton **Définir le quota**.
  2. **Quotas et consommations utilisateurs :** Plafonds mensuels individuels en coût ou en tokens.

#### Modes d'application des quotas
Lors du paramétrage via **Définir le quota**, choisissez le comportement en cas de franchissement :

| Mode | Comportement à l'exécution |
|---|---|
| **Alerte uniquement (`Alert Only`)** | Passe le statut à **Proche de la limite** ou **Dépassé** et avertit les gestionnaires sans interrompre les flux en cours. |
| **Blocage strict (`Hard Block`)** | Bloque de façon transactionnelle toute nouvelle exécution IA dès que le plafond mensuel est atteint. Les boucles multi-tours d'Agents revérifient également le quota tous les 3 tours pour éviter tout dépassement. |

### 1.4 `Clés API`
Détaille la consommation et la fiabilité par clé API BYOK déclarée :
* **4 cartes KPI :** **Total clés API**, **Clés actives**, volume d'appels et coût cumulé.
* **Tableau paginé :** Liste chaque clé d'organisation ou d'équipe avec son statut (`Active` / `Révoquée`), ses invocations, son coût (`€ EUR`) et ses indicateurs de performance.

### 1.5 `Journaux d'activité`
Restitue le fil chronologique des événements opérationnels (connexions, modifications d'actifs, changements d'espaces de travail, invitations, mises à jour administratives) :
* **4 cartes KPI :** **Total événements d'activité**, **Contributeurs actifs**, événements **Sécurité & gouvernance** et synthèse de la période.
* **Tableau paginé (10 lignes par page) :** Filtrable par recherche libre, périmètre et période.
* **Tiroir de détail d'activité :** Cliquer sur une ligne ouvre un tiroir latéral droit exposant l'**Identifiant d'événement**, l'**Acteur / Utilisateur**, les informations **Réseau & sécurité** et les **Métadonnées d'événement**.

> **Note :** Les **Journaux d'activité** couvrent la télémétrie opérationnelle quotidienne. Le journal de sécurité inviolable à chaînage cryptographique (`SHA-256` et ancres `Ed25519`) destiné aux audits réglementaires est situé dans **Opérations > Gouvernance > Journal d'audit** (voir [Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/)).

---

## 2. Pratiques FinOps recommandées

1. **Suivre le coût moyen par exécution par modèle et par type d'actif :** Dans l'onglet **FinOps**, vérifiez si des compétences d'extraction ou de classification à fort volume consomment un modèle coûteux alors qu'un modèle autorisé plus sobre fournit une qualité équivalente.
2. **Combiner suivi d'alerte et blocage strict :** Commencez en mode **Alerte uniquement** lors du démarrage d'une nouvelle équipe pour établir une base réelle de consommation, puis activez le **Blocage strict** sur les centres de coûts soumis à enveloppe budgétaire fixe.
3. **Croiser les coûts avec la valeur créée :** Mettez en regard les dépenses de **Opérations > Utilisation & coûts > FinOps** et l'impact financier net calculé dans [Stratégie IA, ROI & modèle de valeur](/fr/manager-guide/ai-strategy/).
