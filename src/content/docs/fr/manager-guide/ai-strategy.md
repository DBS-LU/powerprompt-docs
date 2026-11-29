---
title: "Stratégie IA, ROI et modèle de valeur"
description: "Piloter l'adoption IA, l'impact financier net, la répartition des risques EU AI Act, l'efficacité DLP et paramétrer les gains de temps par espace dans Opérations > Stratégie IA."
---

La section **Opérations > Stratégie IA** offre aux Gestionnaires d'organisation, aux Gestionnaires d'équipe (sur leur périmètre) et aux équipes de direction une vue consolidée de l'adoption opérationnelle de l'IA, du retour sur investissement (**ROI**) et de la couverture de gouvernance.

Les données financières sont réconciliées directement avec **Opérations > Utilisation & coûts > FinOps** (`€ EUR`), et les indicateurs de conformité sont alignés sur **Opérations > Gouvernance > Registre EU AI Act**.

---

## 1. Onglet 1 : `Adoption & ROI`

![Tableau de bord Stratégie IA présentant le taux d'adoption, l'impact financier net, les actifs publiés et la valeur par espace](/images/v2/fr/ai-strategy.png)

Suivez l'usage réel de la plateforme par équipe, espace de travail, canal et actif métier sur la période sélectionnée.

### Cinq cartes KPI de pilotage
1. **Taux d'adoption :** Pourcentage de membres actifs par rapport au nombre total de membres dans le périmètre sélectionné.
2. **Interactions totales :** Volume cumulé d'exécutions gouvernées et d'interactions sur les flux actifs et conversations.
3. **Impact financier net :** Valeur financière réalisée estimée nette des dépenses IA FinOps (`€ EUR`), accompagnée du nombre d'**ETP économisés** et d'**heures économisées**.
4. **Dépenses IA totales :** Dépense réconciliée en `€ EUR`.
5. **Actifs publiés et fiabilité d'exécution :** Nombre d'actifs publiés actifs et taux de succès d'exécution.

### Six widgets d'analyse
* **Vélocité d'adoption par équipe & espace :** Courbe d'évolution dans le temps, basculable **Par équipe** ou **Par espace**.
* **Distribution multicanale & maturité :** Répartition des usages entre **Power Chat**, **Builder & Prompts**, **Processus (BPMN)** et **Extension navigateur, M365 & API**.
* **Valeur & adoption par espace de travail :** Tableau comparatif par espace (membres, pourcentage d'adoption, volume d'exécutions, dépense en `€ EUR` et valeur estimée).
* **Spectre d'engagement & champions internes :** Segmente les collaborateurs en quatre profils (**Utilisateurs quotidiens**, **Réguliers hebdomadaires**, **Occasionnels**, **Inactifs / Intégration**) et met en avant les **Top champions IA**.
* **Top 10 actifs IA à fort impact :** Classe les Prompts, Compétences, Agents et Processus publiés générant le plus fort impact opérationnel.
* **Top créateurs & architectes IA :** Identifie les contributeurs internes concevant et publiant les actifs gouvernés.

---

## 2. Onglet 2 : `Gouvernance & risques`

Supervisez dans un seul écran la maturité réglementaire, la protection automatisée des données et le respect des délais de validation humaine.

### Cinq cartes KPI de gouvernance
1. **Score de couverture :** Part des actifs publiés évalués par rapport au total des actifs publiés.
2. **Systèmes à risque :** Décompte des actifs qualifiés en **Haut risque Annexe III** et **Risque limité Art. 50** (EU AI Act).
3. **Actifs en attente :** Nombre d'actifs publiés encore en attente d'évaluation réglementaire.
4. **Masquages DLP / PII :** Répartition entre les interceptions **Pré-LLM** (requêtes masquées ou bloquées avant envoi au modèle) et les champs anonymisés dans le **Ledger**.
5. **Respect des SLA & HITL :** Part des validations humaines résolues dans l'objectif de délai (`24h`) et taux d'approbation global.

### Quatre widgets de risque (grille 2 × 2)
* **Distribution des risques EU AI Act & internes :** Répartition entre **Haut risque Annexe III**, **Risque limité Art. 50**, **Risque minimal** et **Non évalué / En attente**.
* **Efficacité des politiques DLP, PII & sécurité :** Répartition des équipes par niveau de politique (**Standard**, **Strict**, **Critique**), volumes masqués et bloqués, déclenchements des règles DLP personnalisées et indicateur d'**Intégrité SHA-256 vérifiée** du journal d'audit.
* **Supervision humaine (HITL) & respect des SLA :** Volume total de revues HITL, taux d'approbation, délai moyen face à la cible `24h` et fiabilité d'exécution.
* **Matrice de gouvernance & validation des actifs :** Inventaire filtrable des Prompts, Compétences, Agents et Processus publiés distinguant le statut **Valide** du statut **En attente**.

---

## 3. Onglet 3 : `Modèle de valeur`

L'onglet **Modèle de valeur** rend le calcul de ROI entièrement transparent et paramétrable selon la structure de coûts réelle de votre entreprise, sans hypothèse opaque.

### Section 1 : Base économique et temps de travail de l'organisation
Paramétrez trois valeurs de référence :
* **Coût horaire chargé moyen (`€/h`) :** Coût horaire moyen employeur de l'organisation.
* **Heures mensuelles standard par ETP (`h/mois`) :** Volume mensuel de référence utilisé pour convertir les heures économisées en équivalents temps plein (ETP).
* **Facteur de réalisation Time-to-Value (`%`) :** Coefficient prudent traduisant la part réelle du temps économisé convertie en capacité productive effective.

### Section 2 : Gains de temps par défaut par mode d'interaction IA
Ajustez les minutes économisées par défaut pour chaque mode d'utilisation :
* **Tour de Chat**
* **Copie de Prompt**
* **Exécution Builder**
* **Exécution de compétence**
* **Exécution Agent**
* **Exécution de processus**

### Section 3 : Matrice granulaire des gains de temps par espace de travail
Parce qu'une minute économisée dans un espace Juridique ou Ingénierie ne correspond pas au même coût horaire qu'en support général, chaque espace peut surcharger les paramètres par défaut :
* Renseignez un **Taux horaire (`€/h`)** spécifique à l'espace ainsi que des gains de temps dédiés (**Prompt**, **Compétence**, **Agent**, **Processus** en minutes).
* Visualisez immédiatement l'**Impact mensuel réel (`€`)** calculé sur les exécutions enregistrées au cours des 30 derniers jours.

Cliquez sur **Enregistrer le modèle** pour appliquer vos hypothèses dans **Adoption & ROI**, ou sur **Réinitialiser aux références** pour rétablir à tout moment les valeurs de référence recommandées.
