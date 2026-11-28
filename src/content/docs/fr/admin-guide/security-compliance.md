---
title: "Sécurité, journaux d'audit et conformité"
description: "Chiffrement des données, journalisation immuable, politiques de gouvernance IA, filtrage DLP/PII et alignement RGPD / EU AI Act / NIS2 / SOC 2."
---

Power Prompt intègre dès sa conception les exigences de sécurité et de conformité des environnements d'entreprise les plus exigeants.

---

## 1. Chiffrement et protection des données

La protection des actifs d'IA, des clés API et des jetons OAuth repose sur une architecture cryptographique rigoureuse :
* **Chiffrement en transit :** toutes les communications réseau (web, API, extensions) sont systématiquement chiffrées via TLS 1.2 / TLS 1.3 avec suites cryptographiques durcies, en-têtes `HSTS` et politique `Content-Security-Policy`.
* **Chiffrement au repos (`AES-256-GCM` + `HKDF-SHA256`) :** les clés API fournisseurs (BYOK), secrets MFA, jetons OAuth 2.0/2.1 de connecteurs (liés au triplet `tenantId:userId:toolId`) et artefacts d'exécution sont chiffrés dans PostgreSQL 17 en **AES-256-GCM** avec dérivation de clé par organisation (`HKDF-SHA256`).
* **Sessions durcies et fédération d'identité :** les sessions reposent sur des cookies `HttpOnly; Secure; SameSite=Lax` à rotation atomique, complétés par le MFA TOTP, le **SSO (`OIDC` PKCE / `SAML 2.0`)**, le provisionnement **`SCIM v2.0`**, l'option `Enforce SSO` et un compte d'urgence `Break-Glass` audité.

---

## 2. Journal d'audit et traçabilité intégrale

Pour répondre aux exigences des auditeurs internes et réglementaires, Power Prompt enregistre de façon immuable (append-only) l'ensemble des événements critiques :
* **Chaîne cryptographique infalsifiable :** le journal d'audit sécurité est partitionné et chaîné par empreintes **SHA-256**, scellées par des ancrages cryptographiques **Ed25519**.
* **Authentification et identité :** horodatage des connexions, échecs, défis MFA, événements SSO/SCIM et sessions `Break-Glass`.
* **Cycle de vie et exécution IA (`Execution Ledger`) :** traçabilité complète des Prompts, Skills, Agents, bases de connaissances, politiques et processus BPMN, ainsi que de leurs exécutions.
* **Administration et gouvernance :** enregistrement des changements de rôles, modifications de règles DLP/politiques, gestion des clés API et évolution des modèles homologués.

Les journaux d'audit sont infalsifiables et exportables sous formats structurés pour les revues de conformité.

---

## 3. Conformité réglementaire

Power Prompt s'aligne sur les cadres de conformité européens et internationaux :
* **Règlement Général sur la Protection des Données (RGPD) :**
  * Prise en charge native des droits des personnes (accès/portabilité Art. 15 et 20, droit à l'effacement Art. 17 étendu aux artefacts, journaux, mémoires et jetons connecteurs, avec rejeu post-restauration).
  * Absence de réutilisation ou d'entraînement des modèles sur les données client saisies.
  * Hébergement SaaS 100 % au sein de l'Union européenne ou déploiement On-Premise dédié dans votre datacenter.
* **EU AI Act (`Règlement (UE) 2024/1689`) :** registre intégré des systèmes IA (**Opérations > Gouvernance > Registre EU AI Act**), piste d'audit immuable Art. 12 (`Execution Ledger`) et contrôle humain Art. 14 (`HITL` / `Approval Inbox`).
* **Alignement NIS2, DORA et SOC 2 :** isolement multi-tenant strict (`1 Compte = 1 Organisation`), bac à sable isolé pour les calculs analytiques, protection anti-SSRF en sortie et procédures documentées de rétention et de reprise d'activité (PRA/PCA).

---

## 4. Politiques de gouvernance IA et moteur de filtrage DLP & PII

Depuis la console **Opérations > Gouvernance**, Power Prompt applique une gouvernance déterministe à toutes les exécutions IA (`Power Chat`, `Skills`, `Agents`, `Processus BPMN` et appels API) via sa **passerelle unifiée d'application des politiques**.

### 4.1. Les 3 niveaux de politiques d'entreprise (**Politiques d'entreprise**)
Chaque organisation dispose par défaut de 3 politiques de gouvernance couvrant ses équipes (combinées selon la règle **Most Restrictive Wins** lorsque plusieurs politiques s'appliquent) :
* **Standard (`Corporate Standard AI Governance`)** : politique par défaut de l'organisation, masquage automatique (`REDACT`) des données financières et identifiants nationaux (`IBAN`, `SSN`, `CREDIT_CARD`).
* **Strict (`Strict GDPR & Sensitive Data Protection`)** : destinée aux équipes RH, Juridique et Finance, étendant le masquage aux coordonnées personnelles (`EMAIL`, `PHONE`) et activant l'approbation humaine (`HITL`) sur les outils externes ou d'écriture.
* **Critique (`Critical Zero-Trust & Regulated Operations`)** : destinée aux opérations réglementées (NIS2, DORA, Direction), bloquant immédiatement (`BLOCK`) toute requête contenant une donnée sensible et imposant une conversation éphémère.

### 4.2. Les 3 types de règles DLP (**Règles DLP & PII**)
Le catalogue **DLP & PII Rules** constitue l'unique source de vérité pour définir la portée d'application des règles de filtrage par organisation et par niveau de politique (`Standard`, `Strict`, `Critique`). Il distingue **3 types de règles** :

| Type dans l'interface | Code interne | Origine | Fonctionnement de la détection | Exemple concret |
|---|---|---|---|---|
| **1. Natif PII** | `BUILTIN` | Système (pré-intégré) | Expression régulière + **validation mathématique ou contextuelle** éliminant les faux positifs | IBAN, Carte bancaire, Matricule CNS / NIR, E-mail, Téléphone |
| **2. Mots clés** | `KEYWORD` | Administrateur | Liste de termes séparés par des virgules, **insensible à la casse** et bornée aux mots entiers (`\b`) | `Projet Titan, Fusion 2026, Client Alpha` |
| **3. Expressions** | `REGEX` | Administrateur | Motif structuré sur mesure compilé avec le moteur haute sécurité **Google RE2** (temps linéaire garanti) | `DOS-\d{4}-[A-Z]{3}` (ex. `DOS-2026-LUX`) |

1. **Natif PII (`BUILTIN`)** : les 5 détecteurs pré-installés vérifient mathématiquement les clés officielles pour éviter de masquer des nombres ordinaires :
   * **IBAN (`IBAN`)** : contrôle de clé officielle **ISO 7064 Modulo 97**.
   * **Cartes bancaires (`CREDIT_CARD`)** : contrôle de l'algorithme de **Luhn** et du préfixe émetteur (13 à 19 chiffres).
   * **Identifiants nationaux (`SSN`)** : contrôle du matricule national luxembourgeois CNS (13 chiffres Luhn + Verhoeff), du NIR français (15 chiffres Modulo 97) et du registre national belge (11 chiffres Modulo 97).
   * **Téléphone (`PHONE`)** : détection des formats internationaux/nationaux avec exclusion automatique des dates calendaires (`2026-10-23`) et des montants financiers (`12.500,00 EUR`).
   * **E-mail (`EMAIL`)** : validation conforme RFC 5322.
2. **Mots clés (`KEYWORD`)** : permet de saisir une liste de termes confidentiels séparés par une virgule (noms de projets M&A, clients sensibles). La détection ignore la casse et respecte les frontières de mots (`\b`).
3. **Expressions (`REGEX`)** : permet de capter des formats structurés propres à l'entreprise (références dossiers, matricules internes, clés d'API). Chaque expression est compilée via **Google RE2** et testée automatiquement sur un corpus de 100 Ko (budget strict de 50 ms maximum) pour prévenir tout ralentissement.

Pour chaque règle, l'administrateur choisit directement dans la fenêtre modale les niveaux de politique concernés (`Politique Standard`, `Politique Strict`, `Politique Critique`) ainsi que l'action applicable (`Hériter de la politique`, `Masquer la donnée` ou `Bloquer la requête`).

---

## 5. Guides opérationnels associés

* **[Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/) :** Exploitation quotidienne des Politiques de sécurité, gouvernance des outils, règles DLP, Registre EU AI Act, Journal d'audit et RGPD.
* **[Centre d'exécution & approbations HITL](/fr/manager-guide/executions-and-approvals/) :** Traitement de la Boîte d'approbation, traces détaillées et certificats d'audit EU AI Act Art. 12.
* **[Identité d'entreprise, SSO & SCIM](/fr/admin-guide/identity-and-sso/) :** Fédération OIDC/SAML 2.0, révocation atomique SCIM v2.0, Group Mapping, Enforce SSO et continuité Break-Glass.
