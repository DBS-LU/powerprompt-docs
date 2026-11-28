---
title: "Clés IA et fournisseurs (BYOK)"
description: "Configurer les clés API fournisseurs IA chiffrées d'organisation et d'équipe, gérer l'héritage, vérifier la connectivité et raccorder des passerelles souveraines dans Opérations > Organisation > Clés API."
---

Power Prompt repose sur un modèle strict **100 % BYOK (*Bring Your Own Key*)** pour l'inférence métier. Aucune clé fournisseur n'est pré-injectée à la création d'une organisation : les gestionnaires raccordent les comptes fournisseurs IA de l'entreprise dans **Opérations > Organisation > Clés API** afin d'activer les modèles autorisés dans **Power Chat**, les **Compétences**, les **Agents** et les **Processus BPMN**.

> **Important :** L'accès à **Opérations > Organisation > Clés API** est réservé aux Gestionnaires d'équipe, Gestionnaires d'organisation et Administrateurs plateforme. Les Utilisateurs standard ne peuvent ni consulter ni modifier ces clés.

---

## 1. Console de gestion des clés API

### Barre d'outils
* **Rechercher :** Filtre les clés par fournisseur ou périmètre.
* **Fournisseur :** Filtre par fournisseur IA (`OpenAI`, `Anthropic`, `Google`, `Mistral AI`, `OpenRouter` ou passerelles privées configurées).
* **Périmètre :** Filtre sur `Organisation` ou `Équipe`.
* **Équipe :** Cible une équipe particulière.
* **Statut :** Filtre sur `Actif` ou `Inactif`.
* **Créer :** Ouvre la fenêtre d'enregistrement d'une nouvelle clé API d'organisation ou d'équipe.

### Colonnes et actions du tableau
Le tableau pleine largeur paginé présente huit colonnes :
* **Fournisseur :** Logo et nom du fournisseur IA.
* **Périmètre :** Nom de l'organisation ou de l'équipe cible.
* **Type de clé :** Origine et état effectif (`Clé d'organisation`, `Clé personnalisée d'équipe`, `Héritée (clé d'org.)`, `Clé personnelle`, `Désactivée` ou `Non configurée`).
* **Clé masquée :** Aperçu masqué permettant l'identification sans exposer le secret.
* **Invocations (30j) :** Volume d'appels traités sur les 30 derniers jours.
* **Coût (30j) :** Dépense estimée cumulée sur 30 jours en `€ EUR`.
* **Statut :** État actif ou inactif.
* **Actions :**
  * **Consulter (icône œil) :** Ouvre le tiroir détaillé de la clé à droite.
  * **Activer / Désactiver (icône alimentation) :** Suspend ou reprend le routage sur cette clé sans supprimer le secret.
  * **Éditer (icône crayon) :** Effectue une rotation du secret ou ajuste les paramètres.
  * **Tester la connectivité (icône rafraîchissement) :** Exécute un contrôle en temps réel vers l'API du fournisseur.
  * **Supprimer (icône corbeille) :** Supprime définitivement la clé après saisie de `DELETE`.

---

## 2. Héritage des clés d'organisation et d'équipe

Power Prompt simplifie l'administration multi-équipes grâce à l'héritage automatique :

| Type de clé | Fonctionnement |
|---|---|
| **Clé d'organisation** | Configurée une seule fois à la racine de l'organisation. Alimente automatiquement tous les modèles autorisés de ce fournisseur pour toutes les équipes. |
| **Clé héritée** | Chaque équipe hérite automatiquement des clés actives de l'organisation sans dupliquer la facturation ni le paramétrage. |
| **Clé personnalisée d'équipe** | Une équipe disposant d'un budget dédié, d'un contrat fournisseur propre ou d'un centre de coûts isolé peut déclarer sa propre clé, qui prend le pas sur la clé d'organisation uniquement pour cette équipe. |

> **Note :** Seuls les modèles IA autorisés (activés dans **Administration > Modèles IA**) couverts par au moins une clé d'organisation ou d'équipe **active** apparaissent dans les sélecteurs des utilisateurs. Désactiver une clé interrompt immédiatement les nouveaux appels sur cette clé.

---

## 3. Tiroir détaillé de la clé

Un clic sur une ligne ouvre le tiroir latéral droit :
* **Configuration :** Affiche le **Périmètre**, la **Clé masquée** et l'horodatage de **Dernière vérification**.
* **Utilisation (30 derniers jours) :** Affiche les **Invocations**, le **Coût estimé (`€ EUR`)**, le **Taux de succès** et un lien direct **Analytique FinOps** vers [Utilisation, FinOps & quotas](/fr/manager-guide/cost-tracking/).
* **Pied de tiroir :** Boutons **Tester la clé** et **Supprimer**.

---

## 4. Fournisseurs pris en charge et passerelles souveraines

Selon les passerelles activées sur votre instance, vous pouvez raccorder :
* **Fournisseurs IA cloud :** **OpenAI**, **Anthropic**, **Google (Gemini)**, **Mistral AI** et **OpenRouter**.
* **Passerelles souveraines et locales (On-Premise / Cloud privé) :** Passerelles compatibles OpenAI telles qu'**Ollama**, **vLLM**, **LiteLLM** ou des points de terminaison régionaux privés déclarés par votre Administrateur plateforme.

---

## 5. Sécurité et rotation des secrets

* **Chiffrement au repos :** Toutes les clés API sont chiffrées en AES-256 avant enregistrement en base de données.
* **Zéro exposition navigateur :** Une clé en clair n'est jamais renvoyée au navigateur après son enregistrement initial.
* **Rotation régulière :** Utilisez **Éditer** pour renouveler périodiquement vos clés (recommandation : tous les 90 jours) puis lancez **Tester la connectivité** pour valider la continuité de service.
