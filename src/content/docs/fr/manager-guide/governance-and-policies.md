---
title: "Gouvernance IA, politiques de sécurité et DLP"
description: "Piloter les politiques de sécurité, la composition Most Restrictive Wins, la gouvernance des outils et connecteurs, les règles DLP & PII, le registre EU AI Act, le journal d'audit et le RGPD dans Opérations > Gouvernance."
---

La console **Opérations > Gouvernance** centralise la sécurité, la conformité et la gestion des risques pour les **Gestionnaires d'organisation** (verrouillés sur leur propre organisation) et les **Administrateurs plateforme** (vue multi-tenants). Les Gestionnaires d'équipe et Utilisateurs standard n'y ont pas accès.

Elle regroupe **six onglets interconnectés** : **Politiques de sécurité**, **Outils**, **Règles DLP & PII**, **Registre EU AI Act**, **Journal d'audit** et **RGPD & rétention**.

---

## 1. Politiques de sécurité (`Opérations > Gouvernance > Politiques de sécurité`)

![Console Gouvernance affichant les six onglets de conformité et les trois politiques socles avec contrôles DLP et HITL](/images/v2/fr/governance-policies.png)

Power Prompt applique des politiques de sécurité côté serveur à chaque exécution IA native (**Power Chat**, **Builder**, **Compétences**, **Agents**, **Processus BPMN** et appels API).

### Trois niveaux socles de sécurité
Chaque organisation hérite d'un socle plateforme en lecture seule structuré en trois niveaux, que les gestionnaires peuvent compléter par une politique par défaut d'organisation ou des politiques par équipe :

| Niveau de sécurité | Politique socle | Action DLP / PII par défaut | Rétention `Power Chat` | Approbation humaine (`HITL`) |
|---|---|---|---|---|
| **Standard** | `Standard AI Governance` (socle par défaut) | **Masquer** les données financières et nationales (`IBAN`, `Carte bancaire`, `SSN`) | Purge automatique `30 jours` | Aucune |
| **Strict** | `Sensitive Data Protection (HR & Legal)` | **Masquer** les 5 détecteurs PII natifs + règles DLP personnalisées (inspection tamponnée en streaming) | Purge automatique `30 jours` | **Écriture & outils externes** |
| **Critique** | `Zero-Trust & Regulated Ops (NIS2 & DORA)` | **Bloquer** toute requête correspondant aux 5 détecteurs PII ou règles DLP critiques | **Éphémère strict** (zéro historique serveur ; mémoire personnelle désactivée) | **Obligatoire** (toutes les sorties finales et tous les outils) |

> **Important :** Sous une politique effective **Critique**, l'inférence externe tierce via l'API de résolution est refusée (`HTTP 403`) et les artefacts de processus expirent automatiquement après 15 minutes.

### Affectation et composition `Most Restrictive Wins`
* **Politique par défaut d'organisation :** Une unique politique publiée par défaut sert de plancher obligatoire pour toute l'organisation. Elle ne peut être ni supprimée ni dépubliée sans désigner une remplaçante dans la même opération. En l'absence de politique par défaut active, toute inférence est refusée.
* **Politiques d'équipes :** Politiques complémentaires affectées à une ou plusieurs équipes (par exemple niveau **Strict** pour RH et Juridique, ou **Critique** pour Finance).
* **Composition déterministe (`Most Restrictive Wins`) :** À chaque exécution, Power Prompt fusionne le socle plateforme, le défaut d'organisation, toutes les équipes actives dont l'utilisateur est membre et l'équipe propriétaire de l'actif invoqué, en retenant la règle la plus stricte sur quatre dimensions :
  1. **Niveau de sécurité et mode DLP :** `Critique > Strict > Standard` ; `Bloquer > Masquer > Aucun` ; union des détecteurs actifs.
  2. **Rétention d'historique Chat :** `Éphémère strict > 30 jours > Illimité`.
  3. **Approbation humaine (`HITL`) :** `Obligatoire (toutes sorties et outils) > Écriture & outils externes > Aucune`.
  4. **Directives constitutionnelles (`Prompt Shield`) :** Union additive sans perte afin que les consignes d'équipe renforcent les directives d'organisation sans les écraser.
* **Monotonie :** Les appels imbriqués (`Processus -> Agent -> Compétence`) et les reprises après approbation HITL ne peuvent jamais affaiblir le niveau de sécurité en cours.

### Éditeur de politique, simulateur et double validation (4 yeux)
* **Simulateur de politique effective :** Sélectionnez un utilisateur et un actif pour prévisualiser la politique effective résolue et l'ensemble des politiques contributrices avant publication.
* **Éditeur Édition directe et brouillon auto :** Chaque publication exige une **Justification de modification** et une **Échéance de revue** (par défaut +12 mois).
* **Double validation optionnelle (règle des quatre yeux) :** Activable dès que l'organisation compte au moins deux Gestionnaires d'organisation actifs. Lorsqu'elle est active, la publication de politique, un changement de périmètre, la réduction de rétention des journaux ou la désactivation des 4 yeux exigent la validation d'un second gestionnaire distinct sous 7 jours.

---

## 2. Gouvernance des outils (`Opérations > Gouvernance > Outils`)

L'onglet **Outils** propose deux vues (**`Outils (7)`** et **`Connecteurs (N)`**) sans jamais exposer de secret technique :

### `Outils (7)` (capacités natives intégrées)
Liste les sept capacités natives du runtime (**Recherche Web**, **Lecteur de documents**, **Générateur Word**, **Générateur Excel**, **Générateur PowerPoint**, **Générateur de graphiques**, **Sandbox calcul et données**). Cliquez sur **Inspecter et gouverner** pour consulter la fiche technique immuable et les garanties d'isolation (lecture seule) et régler trois leviers par organisation :
1. **Autoriser la capacité dans l'organisation** (Actif / Désactivé).
2. **Politique d'approbation humaine (`HITL`) :** `Approuvé automatiquement` ou `HITL requis`.
3. **Périmètre d'accès :** Toute l'organisation ou équipes sélectionnées.

### `Connecteurs (N)` (connecteurs métier externes)
Pilote les connecteurs enregistrés dans [Connecteurs : M365, Google Drive & MCP](/fr/manager-guide/connectors/) :
* Activer ou désactiver un connecteur pour l'organisation.
* Définir les équipes autorisées (retirer une équipe révoque automatiquement les jetons OAuth personnels des utilisateurs qui n'y appartiennent plus).
* Activer ou désactiver chaque opération individuellement et régler son niveau HITL (**Hériter**, **Approuvé automatiquement**, **HITL requis**). Les opérations d'écriture découvertes en MCP et les écritures Outlook optionnelles démarrent désactivées par défaut.
* Examiner et revalider les alertes de **Dérive de schéma** avant qu'une opération distante modifiée puisse être rappelée.

---

## 3. Règles DLP & PII (`Opérations > Gouvernance > Règles DLP & PII`)

Le moteur DLP & PII contrôle les flux sur **cinq points de contrôle successifs** : entrées et passages RAG, arguments d'outils, résultats d'outils (mis en quarantaine), réponses IA sortantes (avec fenêtre glissante tamponnée en streaming) et **Masquage avant persistance** avant écriture de l'historique chat, des journaux, des commentaires ou de la mémoire personnelle des agents.

### Trois types de règles
1. **Natif PII (5 détecteurs algorithmiques non supprimables) :**
   * **`IBAN` :** Formats internationaux vérifiés par clé mathématique ISO 7064 Modulo 97.
   * **`Carte bancaire` :** Séquences de 13 à 19 chiffres vérifiées par préfixe émetteur et somme de contrôle de Luhn.
   * **`SSN` :** Clés nationales officielles (matricule CNS Luxembourg 13 chiffres, NIR France 15 chiffres, Registre National Belgique 11 chiffres).
   * **`Téléphone` :** Formats E.164 et nationaux avec exclusion contextuelle automatique des dates et montants financiers.
   * **`E-mail` :** Validation structurelle RFC 5322.
2. **Mots clés :** Listes de noms de projets confidentiels, codes clients ou termes internes séparés par des virgules, détectés sur frontières de mots sans sensibilité à la casse.
3. **Expressions régulières (`Regex`) :** Motifs sur mesure (`500` caractères max) compilés exclusivement avec le moteur temps linéaire **Google RE2** et testés automatiquement en moins de `50 ms` sur un échantillon de 100 Ko pour éliminer tout risque ReDoS.

### Actions, niveaux de sécurité et simulateur en direct
* **Actions :** **Hériter de la politique**, **Masquer la donnée** (balise personnalisable telle que `[CONFIDENTIEL]`) ou **Bloquer la requête** (interrompt l'appel avant tout envoi vers le modèle IA).
* **Niveaux de sécurité :** Affectez chaque règle à un ou plusieurs niveaux (`Standard`, `Strict`, `Critique`).
* **Simulateur en direct :** Testez un texte d'exemple **Par politique** ou **Par contexte** (`Utilisateur + Actif`) pour vérifier le verdict (`Autorisé`, `Masqué` ou `Bloqué`) et les règles déclenchées avant mise en service.

> **Note :** Le moteur DLP est strictement déterministe et ne stocke jamais les données sensibles interceptées en clair dans les journaux de sécurité (règle zéro-texte). Les contenus narratifs libres sans structure fixe (par exemple des notes médicales rédigées) sont détectés uniquement s'ils correspondent à des règles Mots clés ou Regex ; associez une politique **Critique** éphémère à des contrats fournisseurs *Zero Data Retention* pour les cas réglementés.

---

## 4. Registre EU AI Act (`Opérations > Gouvernance > Registre EU AI Act`)

Recense automatiquement tous les actifs **publiés** en production (**Agents**, **Processus**, **Compétences** invocables et **Power Chat**), hors brouillons.

* **Tiroir d'évaluation :** Qualifiez chaque système au regard du Règlement (UE) 2024/1689 (**Non évalué**, **Interdit (Art. 5)**, **Haut risque (Annexe III)**, **Risque limité (Art. 50)** ou **Risque minimal**). Inclut la grille de criblage Art. 5, une échéance de revue par défaut à 12 mois, et les champs dédiés Annexe III, dérogation Art. 6(3), supervision humaine Art. 14, registre des risques et analyse d'impact FRIA en cas de haut risque. L'historique des évaluations est conservé de manière immuable.
* **Porte bloquante de publication :** Tout actif classé **Interdit** ou **Haut risque** en statut **Action requise** est bloqué à la publication ou à la promotion en visibilité **Équipe** ou **Toute l'organisation** jusqu'à mise en conformité.
* **Dossier de conformité signé :** Export JSON ou Markdown signé cryptographiquement couvrant les Articles 11, 12, 14 et 50, accompagné des signalements utilisateurs émis depuis Power Chat et l'Exécuteur de processus.

---

## 5. Journal d'audit (`Opérations > Gouvernance > Journal d'audit`)

Maintient le journal d'audit unifié, inviolable et en ajout seul couvrant la sécurité, la conformité et l'administration autour de **onze catégories d'événements** (**Incident DLP & PII**, **Modification de gouvernance**, **Décision humaine HITL**, **Accès refusé (403)**, **Authentification & accès**, **Administration & organisation**, **Clés API & identifiants**, **Cycle de vie d'actif**, **Opération RGPD**, **Intégrité système** et **Signalement utilisateur**) :
* **Chaînage cryptographique :** Chaque événement est chaîné en `SHA-256` et ancré quotidiennement par preuve signée `Ed25519`. Les détails respectent strictement la règle **zéro-texte** (identifiants pseudonymisés, types d'événements, identifiants de règles et compteurs ; jamais de prompt brut, réponse, secret ni e-mail en clair).
* **Cloisonnement et clés API BYOK :** Les Gestionnaires d'organisation consultent l'ensemble des catégories strictement limitées à leur organisation (y compris les événements de clés API BYOK d'organisation, d'équipe ou d'utilisateur dans **Clés API & identifiants**), tandis que les événements globaux de clés système et de modèles plateforme restent réservés aux Administrateurs plateforme.
* **Consultation et vérification d'intégrité :** Filtrez par catégorie, sévérité, origine, période ou recherche, exportez en CSV ou JSON, et cliquez sur **Vérifier l'intégrité** pour recalculer la chaîne face aux ancres signées et confirmer l'état `INTACT` (si la fenêtre dépasse 50 000 événements, la modale signale une vérification partielle et invite à filtrer par plage de dates).

Pour le détail complet des garanties cryptographiques et d'infrastructure, voir [Sécurité, audit & conformité](/fr/admin-guide/security-compliance/).

---

## 6. RGPD & rétention (`Opérations > Gouvernance > RGPD & rétention`)

* **Durée de rétention des journaux :** Paramétrable par organisation entre **6 et 24 mois** (défaut **12 mois**). Les partitions expirées sont purgées automatiquement uniquement après enregistrement d'une ancre cryptographique signée et conservation des agrégats FinOps anonymisés. Une purge manuelle et le registre unifié des purges et effacements sont également accessibles.
* **Exports réglementaires :**
  * **Registre des traitements (RGPD Art. 30) :** Export en un clic du registre des traitements.
  * **Export des données utilisateur (RGPD Art. 15 & 20) :** Export complet des données personnelles d'un utilisateur, incluant l'inventaire des métadonnées d'artefacts créés et les métadonnées de connecteurs personnels (sans jamais exporter de jetons secrets).
* **Droit à l'effacement certifié (RGPD Art. 17) :**
  1. Assurez-vous que le compte cible est **Suspendu / Désactivé** et libre de toute **Conservation juridique (`Legal Hold`)** (activable par utilisateur dans cet onglet).
  2. Cliquez sur **Prévisualiser l'effacement** pour vérifier les volumes par classe de données (`Contenu`, `Identité`, `Preuves`, `Certificat`).
  3. Renseignez la référence de demande, la date de réception et le motif, puis confirmez.
  4. Power Prompt supprime physiquement les conversations, artefacts, mémoires personnelles d'agents, commentaires, sessions, réglages MFA et jetons OAuth, anonymise les journaux d'erreurs, conserve les preuves d'audit pseudonymisées zéro-texte requises par la loi, inscrit un marqueur anti-rejeu empêchant toute recréation lors d'une restauration de sauvegarde ou synchronisation SCIM, et génère un certificat d'effacement signé cryptographiquement.
