---
title: "Modèles IA autorisés"
description: "Gérer la liste blanche des modèles IA autorisés, la synchronisation multi-fournisseurs du catalogue, le référentiel tarifaire EUR résilient et le suivi de santé dans Administration > Modèles IA."
---

La console **Administration > Modèles IA** pilote la liste blanche des modèles IA accessibles aux collaborateurs et gestionnaires sur la plateforme. Un utilisateur ne peut exécuter un modèle que s'il est simultanément **Autorisé** dans cette console et couvert par une clé API BYOK active de son organisation ou équipe (élimination du Shadow AI).

---

## 1. Routage des modèles au niveau des actifs

Power Prompt sépare la gouvernance des modèles de la conception métier sur l'ensemble des éditeurs, bancs de test et passerelles fournisseurs :
* **Trois modes de routage sur les actifs :** Prompts, Compétences et Agents pilotent le choix du modèle via **Agnostique** (par défaut), **Recommandé** ou **Verrouillé** (voir [Création & gestion des prompts](/fr/user-guide/creating-prompts/) et [Agents IA & mémoire personnelle](/fr/user-guide/agents/)).
* **Remarque sur les clés prépayées OpenRouter :** OpenRouter réserve pendant la durée d'un appel le crédit correspondant à la fenêtre de sortie maximale du modèle ; prévoyez un solde adapté sur les clés prépayées lorsque vous autorisez des modèles à large fenêtre.

---

## 2. Les trois onglets de `Administration > Modèles IA`

![Console Administration > Modèles IA affichant les modèles autorisés, les tarifs EUR par million de jetons, la santé et le cycle de vie](/images/v2/fr/admin-ai-models.png)

### 2.1 `Autorisés` (liste blanche d'entreprise)
Recense chaque modèle utilisateur approuvé sur l'instance :
* **Colonnes :** `Modèle`, `Fournisseur`, `Région` (badge visuel avec infobulle localisée), `Coût / 1M Entrée`, `Coût / 1M Sortie` (en `€ EUR`, ou badge `Dynamique` pour les méta-routeurs dynamiques), `Santé`, `Statut`, `Cycle de vie` (`Actif`, `Déprécié`, `Retiré`, `Archivé`) et `Actions` (activer/désactiver, éditer tarifs/région d'hébergement/niveau/repli, lancer une sonde de santé, supprimer).
* **Barre d'outils :** Recherche (par nom de modèle, fournisseur, référence API ou région d'hébergement), filtres (**Cycle de vie**, **Fournisseur**, **Région**, **Statut**, **Santé**, **Prix**), **Exporter CSV** (respectant l'ensemble des filtres actifs et incluant la colonne Région d'hébergement) et **+ Ajouter un modèle local** (pour déclarer des modèles auto-hébergés `Ollama`, `vLLM`, `LiteLLM` ou passerelles privées).
* **Tarification EUR résiliente et protection des tarifs manuels :** Les API directes de certains fournisseurs n'exposent pas de grille tarifaire. Power Prompt maintient un référentiel tarifaire local PostgreSQL mis à jour lors des synchronisations afin de garantir une imputation FinOps exacte en `€ EUR`, y compris en déploiement On-Premise isolé. Tout tarif modifié manuellement par un Administrateur plateforme est protégé et n'est jamais écrasé par les synchronisations ultérieures.
* **Région d'hébergement et conformité EU AI Act / RGPD Chapitre V :** Les consoles **Administration > Modèles IA** et **Administration > Configuration > Modèles système** affichent une colonne **Région** et un filtre **Région** dédiés, et permettent à l'Administrateur plateforme de qualifier la **Région d'hébergement** dans la fenêtre d'édition selon huit valeurs normées (`EU`, `EU (Self-Hosted)`, `US`, `US / Global (Router)`, `CH`, `UK`, `CN`, `Multi-Region`). Une région par défaut est déduite automatiquement lors de l'import ou de la création (incluant `CN` pour les fournisseurs cloud hébergés en Chine, tandis que les passerelles locales auto-hébergées conservent par défaut `EU (Self-Hosted)`), et tout choix manuel est préservé lors des synchronisations ultérieures du catalogue. Cette qualification alimente directement les dossiers de conformité dans **Opérations > Gouvernance > Registre EU AI Act** ainsi que les exports de transferts internationaux dans **Opérations > Gouvernance > RGPD & rétention** (en distinguant l'hébergement dans l'EEE, les juridictions bénéficiant d'une décision d'adéquation UE Art. 45 telles que la Suisse et le Royaume-Uni, et les pays tiers hors adéquation tels que les États-Unis et la Chine).

### 2.2 `Catalogue` (découverte multi-fournisseurs)
Centralise la découverte depuis **OpenRouter** (sur l'ensemble des modalités : `text`, `embeddings`, `image`, `video`, `transcription`, `speech`, `decisions`, `rerank`) et les passerelles directes (**OpenAI**, **Anthropic**, **Google**, **Mistral**) :
* Les modèles découverts et l'état de synchronisation par passerelle (`Synchronisé`, `Jamais synchronisé`, `Erreur`, `Aucune clé`) sont persistés en PostgreSQL.
* Cliquez sur **Synchroniser le catalogue** ou **Synchroniser les prix** pour actualiser toutes les passerelles en parallèle (également rafraîchi automatiquement toutes les 12 heures).
* Si une passerelle affiche `Aucune clé`, utilisez le lien direct vers **Administration > Configuration > Clés API système** pour enregistrer la clé de découverte.
* Sélectionnez un ou plusieurs modèles découverts pour les importer directement dans la liste blanche **Autorisés** avec leurs tarifs EUR associés.

### 2.3 `Santé & incidents` (monitoring et bascule à deux niveaux)
Suit la disponibilité en temps réel et pilote la bascule automatique dans le strict périmètre des **Modèles utilisateurs** :
* **Santé temps réel et incidents :** Suivi de disponibilité, compteur d'échecs consécutifs, historique des incidents et alertes configurables. Les sondes prennent en charge les modèles cloud comme les passerelles locales auto-hébergées.
* **Bascule automatique (Failover) à deux niveaux :**
  1. **Niveau 1 (Modèle de repli désigné) :** Configuré par modèle dans la fenêtre d'édition. Validé contre les auto-références, cibles inactives/retirées/archivées, boucles (profondeur 5) et mélanges de portée (un modèle utilisateur ne peut basculer que vers un autre **Modèle utilisateur autorisé** actif).
  2. **Niveau 2 (Bascule par niveau de capacité) :** Si aucun modèle de repli niveau 1 n'est disponible, Power Prompt bascule automatiquement vers un modèle utilisateur autorisé sain du même **Niveau de capacité** (`High Reasoning`, `Standard` ou `Fast Ingestion`), en privilégiant une tarification prévisible et le coût le plus bas parmi les modèles couverts par les clés actives de l'organisation ou de l'équipe.
* **Transitions propres de cycle de vie :** Passer un modèle en `Retiré` ou `Archivé` (ou le supprimer) nettoie automatiquement les références de repli entrantes et empêche toute exécution sur un modèle archivé.
