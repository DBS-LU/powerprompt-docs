---
title: "Agents IA et mémoire personnelle"
description: "Construire, gouverner et exécuter des agents IA spécialisés avec instructions système en ligne, compétences, bases de connaissances, outils gouvernés, modèles et mémoire personnelle."
---

Un **Agent IA** dans Power Prompt est un assistant gouverné multi-tours conçu pour un rôle ou une mission métier précise. Il réunit en un seul actif des **Instructions système et posture (Persona)** en ligne, des [Compétences (Skills)](/fr/user-guide/skills/) optionnelles, des [Bases de connaissances](/fr/user-guide/knowledge/), des outils natifs et connecteurs gouvernés, des règles de modèle et une mémoire personnelle optionnelle.

Un Agent publié s'invoque avec `@Agent` dans [Power Chat](/fr/user-guide/power-chat/), s'intègre comme étape dans un [Processus BPMN 2.0](/fr/user-guide/processes/), ou s'exécute via l'[API d'intégration](/fr/api/platform-core-api/).

---

## 1. Parcourir le catalogue (`Actifs > Agents`)

![Catalogue des Agents présentant l'assistant officiel @Power Prompt avec ses compétences, sa politique et sa version](/images/v2/fr/agents-catalog.png)

Ouvrez **Actifs > Agents** dans le menu latéral gauche pour consulter et administrer les Agents de votre périmètre.

### Barre d'outils
* **Rechercher :** Filtre les Agents par nom ou résumé du rôle.
* **Équipe et Espace de travail :** Restreint la liste à une équipe ou un espace collaboratif précis.
* **Filtres :** Menu compact regroupant **Visibilité** (`Moi uniquement`, `Équipe`, `Toute l'organisation`) et **Statut** (`Publié`, `Brouillon`, `Archivé`).
* **Favoris (`★`) :** Affiche uniquement les Agents marqués en favoris. Vos favoris apparaissent également en tête du menu `@` dans **Power Chat**.
* **Créer :** Ouvre l'éditeur d'Agent sur un écran unique.

### Actions du tableau
Chaque ligne d'Agent propose :
* **Favori (`★`) :** Ajoute ou retire l'Agent de vos favoris personnels.
* **Lancer dans Power Chat :** Ouvre une conversation gouvernée avec cet Agent publié pré-sélectionné.
* **Éditer :** Ouvre l'éditeur (ou la vue d'audit en lecture seule pour un manager consultant un Agent privé d'un collaborateur).
* **Copier :** Copie les instructions système dans le presse-papiers.
* **Dupliquer :** Crée une copie complète de l'Agent dans l'espace de travail de votre choix.
* **Supprimer :** Supprime l'Agent après confirmation (saisie exacte de `DELETE` requise pour un Agent publié partagé). Si l'Agent est encore lié à un Processus BPMN actif, la suppression est bloquée tant que le lien existe.

---

## 2. Construire un Agent sur un écran unique

Power Prompt centralise toute la définition d'un Agent dans un éditeur unique, sans bibliothèque séparée de prompts système à gérer en parallèle.

### En-tête et classification
Cliquez sur **Classification** en haut à droite pour renseigner :
* **Équipe** et **Espace de travail** (obligatoires pour publier).
* **Visibilité :** **Moi uniquement**, **Équipe** ou **Toute l'organisation**.

### Champs d'identité principaux
1. **Nom de l'agent :** Nom affiché dans le catalogue et le menu `@Agent` (3 caractères minimum).
2. **Description du rôle :** Synthèse précise de la mission de l'Agent (obligatoire à la publication).
3. **Instructions système et posture (Persona) :** Éditeur Markdown en ligne (jusqu'à `60 000` caractères, onglets **Écrire** et **Aperçu**) définissant le rôle, le ton, le périmètre d'action, les règles d'escalade et la structure de réponse.

---

## 3. Configurer les capacités de l'Agent (5 panneaux ordonnés)

Sous les instructions système, cinq panneaux ordonnés définissent tout ce à quoi l'Agent a accès :

### 3.1 Compétences
Rattachez zéro, une ou plusieurs [Compétences (Skills)](/fr/user-guide/skills/) publiées.
* Les compétences sont optionnelles : un Agent peut fonctionner avec ses instructions système et ses bases de connaissances ou outils seuls, ou déléguer des opérations spécialisées à des compétences dédiées.
* Les compétences rattachées sont toujours résolues dynamiquement sur leur **dernière version publiée**. Les brouillons en cours sur une compétence n'impactent jamais les exécutions en production.

### 3.2 Connaissances
Rattachez directement des [Bases de connaissances](/fr/user-guide/knowledge/) publiées à l'Agent.
* Toute base déjà rattachée à l'une des compétences de l'Agent apparaît automatiquement en lecture seule avec la mention **Via compétence**, offrant une visibilité complète des sources mobilisées.
* Les bases directes et héritées sont résolues dynamiquement sur leur dernière version publiée.

### 3.3 Outils
Rattachez tout ou partie des 7 outils natifs gouvernés (**Recherche Web**, **Lecteur de documents**, **Générateur Word**, **Générateur Excel**, **Générateur PowerPoint**, **Générateur de graphiques**, **Sandbox calcul et données**) ainsi que les connecteurs externes prêts (serveurs MCP et Webhooks autorisés pour l'équipe).
* **Portée des opérations :** Sur chaque connecteur externe prêt, choisissez **Toutes les opérations autorisées** (par défaut) ou **Sélectionner des opérations précises** (liste blanche explicite avec filtre rapide `Lecture seule uniquement` et badges `Lecture seule`, `Écriture / Mutation` et `HITL`).
* **Outils hérités (`Via compétence`) :** Les outils requis par les compétences liées s'affichent automatiquement en lecture seule pour permettre l'audit complet de l'empreinte opérationnelle avant publication. À l'exécution, les liaisons directes et héritées sont fusionnées dans le strict respect des opérations déclarées.
* **Disponibilité et statut OAuth :** Chaque connecteur indique sa disponibilité (`Prêt`, `Synchronisation requise`, `Revalidation requise`, `Aucune opération activée`) et votre état personnel OAuth (`Géré par l'organisation`, `Connecté`, `Non connecté`, `Expiré`). Un compte personnel non connecté n'empêche jamais de configurer ou publier l'Agent.

### 3.4 Modèles
Paramétrez le comportement de modèle de l'Agent :
* **Agnostique (par défaut) :** Utilise le modèle autorisé choisi par l'utilisateur dans **Power Chat** ou par le Processus appelant.
* **Recommandé :** Pré-sélectionne un modèle autorisé conseillé tout en laissant l'utilisateur libre d'en changer.
* **Verrouillé :** Impose un modèle autorisé précis à chaque exécution de l'Agent.

> **Note :** **Routage spécialisé avec les compétences :** Si un Agent délègue une sous-tâche à une compétence dont le modèle est **Verrouillé**, cette compétence s'exécute sur son propre modèle verrouillé tandis que l'Agent poursuit son orchestration sur son modèle principal.

### 3.5 Garde-fous et paramètres
Ce panneau regroupe deux éléments :
1. **Socle de politique de sécurité effectif (lecture seule) :** Affiche la politique de gouvernance appliquée à l'Agent (filtrage DLP/PII, résidence des données, politique d'historique). Les politiques sont pilotées de façon centralisée dans **Opérations > Gouvernance > Politiques de sécurité** et ne peuvent jamais être affaiblies dans un Agent.
2. **Mémoire personnelle utilisateur :** Désactivée (**OFF**) par défaut. Activez-la uniquement lorsque l'Agent tire parti de la mémorisation des préférences de travail récurrentes d'un utilisateur d'une conversation à l'autre.

---

## 4. Mémoire personnelle utilisateur

Lorsqu'elle est activée sur un Agent, la **mémoire personnelle** permet de retenir des préférences concises et des faits récurrents propres à chaque utilisateur, sans effet boîte noire et dans le respect de la confidentialité.

### Règles d'isolation et de stockage
* **Désactivée par défaut :** Chaque nouvel Agent est créé avec la mémoire personnelle désactivée.
* **Périmètre strictement individuel :** Les souvenirs mémorisés appartiennent exclusivement à l'utilisateur concerné et ne sont jamais partagés entre collègues ni équipes. Les connaissances partagées d'équipe ou d'entreprise vivent exclusivement dans **Actifs > Connaissances**.
* **Entrées atomiques (`2 000` caractères maximum) :** Chaque souvenir est typé soit **Sémantique** (préférences de format, conventions métier, contexte de poste), soit **Épisodique** (résumé court d'une session passée).
* **Récupération bornée et traçabilité :** Au démarrage d'une exécution, Power Prompt injecte au maximum les `5` souvenirs actifs les plus pertinents (plafonnés à `800` tokens) via une recherche hybride sémantique et mots-clés pondérée par l'épinglage et la fraîcheur. Chaque injection est consignée dans le journal d'exécution.

### Sécurité, DLP et conformité RGPD
* **Filtrage DLP et PII obligatoire avant enregistrement :** Toute création ou mise à jour de souvenir (manuelle ou extraite en fin de session) traverse les détecteurs PII intégrés (e-mails, téléphones, IBAN, cartes bancaires, numéros nationaux) et les règles DLP personnalisées de l'organisation avant d'être enregistrée. Selon la politique effective, les données sensibles sont masquées (par exemple `[REDACTED_IBAN]`) ou bloquées.
* **Suspension en mode éphémère :** Si la politique de sécurité effective impose un historique de chat éphémère, l'écriture de nouveaux souvenirs personnels est automatiquement désactivée.
* **Durée de conservation par défaut :** Les souvenirs extraits automatiquement et épisodiques expirent après `90` jours, sauf s'ils sont épinglés par l'utilisateur.
* **Contrôle total utilisateur et RGPD :**
  * Dans **Power Chat**, cliquez sur **Inspecter** sur l'indicateur mémoire sous une réponse pour consulter les souvenirs mobilisés, les éditer, les épingler ou les supprimer.
  * Dans **Espace personnel > Préférences**, consultez, modifiez, épinglez, supprimez des entrées ou purgez l'intégralité de votre mémoire personnelle en un clic.
  * La mémoire personnelle est incluse dans les exports RGPD (accès et portabilité) et supprimée en cascade lors d'un effacement RGPD.

---

## 5. Publication, promotion de visibilité et conformité

Les Agents partagent le cycle **Édition directe et brouillon automatique**, la carte de statut droite, la comparaison visuelle **Comparer** et le fil **Commentaires** filtré par version décrits dans [Versionnement & brouillon auto](/fr/user-guide/versioning-and-history/) et [Collaboration & commentaires](/fr/user-guide/collaboration-and-comments/).

### Contrôles avant publication
Le clic sur **Publier** applique trois garde-fous :
1. **Champs obligatoires et emplacement :** **Nom de l'agent**, **Description du rôle**, **Instructions système et posture**, **Équipe** et **Espace de travail** doivent être remplis.
2. **Dépendances publiées :** Chaque Compétence et Base de connaissances rattachée doit disposer d'une version publiée active (non archivée).
3. **Cohérence de visibilité et porte EU AI Act :** Lors de la publication ou de la promotion d'un Agent en visibilité **Équipe** ou **Toute l'organisation** :
   * Les Compétences et Bases de connaissances liées doivent être compatibles avec ce niveau de partage.
   * La plateforme vérifie le statut de l'Agent dans **Opérations > Gouvernance > Registre EU AI Act**. Un Agent classé interdit ou à haut risque avec le statut **Action requise** ne peut pas être publié sur une portée partagée tant que sa mise en conformité n'est pas validée. Un Agent non encore évalué peut être publié et est inscrit automatiquement dans le registre pour qualification.

### Exécutions interactives ou autonomes avec connecteurs OAuth personnels
Si un Agent utilise un connecteur externe à consentement OAuth 2.1 individuel (Microsoft SharePoint, Microsoft Outlook, Google Drive ou serveur MCP authentifié par utilisateur) :
* **Exécutions interactives (`Power Chat` ou lancement manuel de processus) :** L'Agent s'exécute avec les droits propres de l'utilisateur connecté. Si le compte n'est pas encore lié ou si le jeton a expiré, Power Prompt restaure le brouillon du message et propose un lien direct vers **Espace personnel > Intégrations**.
* **Exécutions autonomes (déclencheur planifié ou clé API externe sans session utilisateur interactive) :** Les appels vers un connecteur OAuth personnel sont bloqués (`HTTP 403`) par conception afin qu'une exécution autonome ne puisse jamais emprunter les identifiants personnels d'un utilisateur ou d'un approbateur. Pour une automatisation sans utilisateur présent, utilisez un connecteur géré par l'organisation.

---

## 6. Assistant officiel intégré `@Power Prompt`

Chaque organisation (`PRO`, `TEAM`, `ENTERPRISE`) dispose nativement de l'assistant officiel **`@Power Prompt`** (disponible en français et en anglais dans **Outils > Power Chat**) :
* **Adossé aux bases de connaissances officielles v2 :** Répond aux questions d'usage courant sur **Outils**, **Actifs**, **Opérations** et **Espace personnel** à partir des guides officiels Utilisateur & Studio et Manager, Gouvernance & Opérations.
* **Cloisonnement strict par rôle :** `@Power Prompt` couvre exclusivement les écrans accessibles aux organisations clientes et renvoie poliment vers l'administrateur plateforme (`SUPER_ADMIN`) pour toute question d'`Administration` globale ou d'infrastructure On-Premise.
