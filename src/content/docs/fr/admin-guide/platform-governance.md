---
title: "Administration de la plateforme"
description: "Vue d'ensemble de la section Administration réservée aux Administrateurs plateforme en déploiement dédié ou On-Premise : Administration, Paramétrage Builder, Gestion des prompts, Centre de traduction, Theme Studio et Configuration."
---

La section **Administration** en bas de la barre latérale gauche est strictement réservée au rôle **Administrateur plateforme** (entièrement masquée pour les rôles clients et repliée par défaut à la connexion). En déploiement dédié ou On-Premise, elle regroupe la supervision multi-tenants, les modèles IA, la personnalisation graphique, les traductions et l'identité d'entreprise.

---

## 1. Vue d'ensemble des sept modules `Administration`

| Entrée du menu latéral | Périmètre fonctionnel | Guide dédié |
|---|---|---|
| **Administration** | Tableau de bord global multi-tenants, opérations, annuaire organisations, annuaire utilisateurs global, admins système, démo, clés API et journaux d'erreurs système. | Détaillé ci-dessous |
| **Modèles IA** | Liste blanche des modèles autorisés (`Autorisés`), découverte multi-fournisseurs (`Catalogue`) et suivi de disponibilité/bascule (`Santé & incidents`). | [Modèles IA autorisés](/fr/admin-guide/authorized-ai-models/) |
| **Gestion des prompts** | Console transversale de support et de contrôle des Prompts sur l'ensemble des organisations. | Détaillé ci-dessous |
| **Paramétrage Builder** | Instructions système maîtres, options du Builder, modèles moteur, profils d'optimisation et quotas journaliers alimentant **Outils > Builder** et la découverte IA. | Détaillé ci-dessous |
| **Theme Studio** | Palettes sémantiques d'interface (`51` jetons), paires de thèmes Clair/Sombre et attribution par organisation. | Détaillé ci-dessous |
| **Centre de traduction** | Catalogue bilingue des traductions (`EN` / `FR`) et gestion des langues actives. | Détaillé ci-dessous |
| **Configuration** | Infrastructure socle : Passerelles fournisseurs, Clés API système, Modèles système, Emails, Tags de Prompts et Identité & SSO. | [Clés système, modèles & passerelles](/fr/admin-guide/system-api-keys/) et [Identité d'entreprise, SSO & SCIM](/fr/admin-guide/identity-and-sso/) |

---

## 2. Console globale (`Administration > Administration`)

La console principale **Administration** comporte **huit onglets** :

1. **Tableau de bord :** Cinq cartes KPI globales, graphiques de croissance des comptes et répartition des dépenses par contexte d'exécution réconciliés en `€ EUR`.
2. **Opérations :** Supervision opérationnelle et financière multi-organisations par fournisseur et par entité.
3. **Organisations :** Annuaire global des organisations clientes indiquant l'offre (`Pro` / `Enterprise`), l'utilisation des sièges (`utilisés / attribués`), le nombre d'équipes et d'espaces, le statut (`Actif` / `Suspendu`), l'ajustement des sièges et le provisionnement d'abonnement.
4. **Utilisateurs :** Annuaire transversal filtrable par organisation, abonnement, source d'identité (`Compte local`, `Invité`, `Synchro abonnement`, `SSO / JIT`, `SCIM v2.0`, `Annuaire`) et statut, avec indication des comptes **Break-Glass**.
5. **Admins système :** Gestion des comptes Administrateur plateforme.
6. **Démo :** Pilotage d'un éventuel environnement de démonstration (verrouillage/maintenance et réinitialisation planifiée).
7. **Clés API :** Supervision globale des clés API enregistrées.
8. **Journaux d'erreurs :** Console technique des erreurs backend et frontend avec déduplication par empreinte, compteur d'occurrences, filtres par sévérité/source, notes de résolution et tiroir latéral de détail.

---

## 3. Vue transversale `Gestion des prompts`

Ouvrez **Administration > Gestion des prompts** pour superviser ou accompagner les Prompts sur plusieurs organisations :
* Reprend le tableau unifié par catégories repliables avec cascade **Organisation -> Équipe -> Espace de travail** et popover compact **Filtres** (**Statut**, **Date de création**, **Tags**).
* La mise en favoris est volontairement désactivée dans cette vue de support inter-organisations.

---

## 4. `Paramétrage Builder` (moteurs d'assistance système)

![Administration > Paramétrage Builder ouvert sur les Instructions système bilingues avec variables dynamiques](/images/v2/fr/admin-builder-setup.png)

**Administration > Paramétrage Builder** pilote les moteurs IA internes utilisés par **Outils > Builder**, la déduction de contrats de compétences et l'import SOP de processus BPMN. Il s'ouvre directement sur **Instructions système** et propose **sept onglets** :

1. **Instructions système (onglet par défaut) :** Éditeur bilingue unifié (`EN` / `FR`) regroupant **cinq sous-onglets moteurs** (**Prompts**, **Compétences**, **Contrats de compétences**, **Agents**, **Processus**). Chaque sous-onglet inclut la bascule **Écrire / Aperçu**, le compteur de caractères, les puces de variables dynamiques cliquables, les schémas de sortie JSON verrouillés côté serveur et le bouton **Réinitialiser par défaut** restaurant des instructions neutres.
2. **Objectifs :** Gère les objectifs proposés dans **Builder > Architecte de prompt** (les objectifs socles sont protégés contre la suppression).
3. **Formats :** Gère les formats de sortie (`Markdown Standard`, `Claude (XML)`, `Markdown GPT`, `JSON`).
4. **Modèles cibles :** Gère les libellés de modèles cibles affichés dans **Builder**.
5. **Paramètres :** Configure le couple centralisé **Modèle système principal** et **Modèle système de repli** utilisé par Builder et la déduction de contrats, ainsi que les langues de sortie et tons disponibles.
6. **Optimisation de prompt :** Configure les profils d'amélioration bilingues, le garde-fou de longueur d'entrée (`50 000` caractères par défaut) et un bac à sable de test intégré.
7. **Quota :** Fixe les quotas journaliers protégeant les clés API système contre toute surconsommation.

---

## 5. `Theme Studio` et `Centre de traduction`

### `Theme Studio` (`Administration > Theme Studio`)
* Éditeur de palettes sémantiques couvrant **51 jetons d'interface** avec aperçu instantané en modes Clair et Sombre.
* Inclut quatre thèmes de référence (**Power Prompt Classic**, **Executive Dark**, **Nordic Slate**, **Emerald Trust**) et la liaison de paires Clair/Sombre.
* Permet d'attribuer un thème par défaut par organisation et d'imposer la charte graphique à tous les membres d'une organisation.

### `Centre de traduction` (`Administration > Centre de traduction`)
* **Onglet Traductions :** Catalogue paginé des libellés d'interface avec filtres par langue, catégorie, statut, case **Manquantes uniquement** et export CSV.
* **Onglet Langues :** Activation des langues d'interface et définition de la langue par défaut.

---

## 6. `Emails` et `Tags de Prompts` dans `Configuration`

En complément de [Clés système, modèles & passerelles](/fr/admin-guide/system-api-keys/) et [Identité d'entreprise, SSO & SCIM](/fr/admin-guide/identity-and-sso/), **Administration > Configuration** comprend deux onglets opérationnels :

* **Emails :** Paramétrage SMTP sortant, édition des modèles d'e-mails transactionnels bilingues (invitations, réinitialisations, MFA, notifications HITL) et consultation du journal d'envoi dans un tiroir latéral droit.
* **Tags de Prompts :** Administration de la taxonomie globale bilingue des tags (plafonnés à `4` tags par Prompt sur toute la plateforme). Le libellé anglais est obligatoire, la clé technique générée est immuable après création, et tout tag utilisé par un Prompt ou Modèle actif est protégé contre la suppression (`HTTP 409`).

---

## 7. Assistant plateforme intégré `@Power Prompt Admin`

Les Super Administrateurs disposent en complément de l'assistant **`@Power Prompt Admin`** (français et anglais, strictement isolé dans l'organisation Système et inaccessible aux organisations clientes). Il regroupe les trois bases de connaissances officielles (Utilisateur & Studio, Manager & Opérations, et Administration Plateforme & IT / On-Premise) pour accompagner la configuration SSO/SCIM, la gouvernance des modèles IA, la conformité sécurité et l'exploitation On-Premise.
