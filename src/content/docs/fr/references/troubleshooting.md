---
title: "Dépannage et messages fréquents"
description: "Matrice de résolution rapide pour les messages courants de Power Prompt, blocages de gouvernance, états de connecteurs, limites de fichiers et droits d'accès."
---

Utilisez cette matrice de référence pour identifier immédiatement la cause d'un blocage, d'une invite de connecteur, d'un refus de fichier ou d'une restriction de rôle, ainsi que la personne habilitée à agir.

---

## 1. Matrice de résolution rapide

| Ce que vous voyez | Cause probable | Qui peut agir | Action à réaliser |
|---|---|---|---|
| **Connexion de connecteur personnel requise** (dans Power Chat ou le tiroir de test Compétence) | L'`@Agent` ou la Compétence sollicite un connecteur OAuth individuel (Microsoft 365, Google Drive ou MCP) non lié à votre compte ou dont le jeton a expiré. | **Utilisateur** | Cliquez sur le lien de la carte (ou ouvrez **Espace personnel > Intégrations**), connectez ou reconnectez votre compte, puis relancez votre message conservé dans le compositeur. |
| Le connecteur affiche **Synchronisation requise** ou **Aucune opération activée** | Le connecteur est déclaré dans **Organisation > Connecteurs** mais n'a pas encore été synchronisé, ou aucune opération n'est autorisée pour votre équipe. | **Gestionnaire d'organisation** | Synchronisez le connecteur dans **Opérations > Organisation > Connecteurs**, puis activez les opérations et équipes autorisées dans **Opérations > Gouvernance > Outils**. |
| Le connecteur affiche **Revalidation requise** | Le schéma d'opérations du serveur distant a évolué depuis la dernière validation de gouvernance. | **Gestionnaire d'organisation** | Vérifiez les évolutions de schéma et revalidez les opérations dans **Opérations > Gouvernance > Outils**. |
| **En attente d'approbation humaine** (exécution suspendue) | Un Agent, une Compétence ou un Processus BPMN a déclenché une action soumise à validation humaine (HITL). | **Approbateur assigné / Gestionnaire** | Ouvrez **Opérations > Exécutions > Boîte d'approbation**, contrôlez les paramètres transmis puis cliquez sur **Approuver** ou **Rejeter**. |
| **Message bloqué par la politique RGPD** (PII détectée) | La politique de sécurité active fonctionne en mode `BLOCK` et a détecté une donnée personnelle sensible ou un motif DLP personnalisé. | **Utilisateur** (correction) ou **Gestionnaire d'organisation** (règle) | Corrigez directement la donnée sensible dans le compositeur (votre texte est conservé intact) et renvoyez, ou demandez au Gestionnaire d'organisation de vérifier la règle dans **Opérations > Gouvernance > Règles DLP & PII**. |
| **Chat indisponible (politique de gouvernance non chargée)** | Aucune politique de sécurité active n'est publiée pour l'organisation (protection fail-closed). | **Gestionnaire d'organisation** | Publiez une politique de sécurité active dans **Opérations > Gouvernance > Politiques de sécurité**. |
| **Aucun modèle disponible** dans le sélecteur | Aucune clé API de fournisseur IA n'est active pour l'organisation ou l'équipe, ou aucun modèle autorisé ne correspond aux clés actives. | **Gestionnaire d'équipe / d'organisation** ou **Admin plateforme** | Enregistrez et testez une clé BYOK dans **Opérations > Organisation > Clés API**, et vérifiez les modèles activés dans **Administration > Modèles IA**. |
| **Quota ou budget mensuel atteint** | Le plafond journalier ou mensuel (euros, tokens ou nombre d'exécutions) est atteint en mode **Blocage strict**. | **Gestionnaire d'équipe / d'organisation** ou **Admin plateforme** | Consultez la consommation et ajustez le plafond dans **Opérations > Utilisation & coûts > Quotas & budgets** (ou **Administration > Paramétrage Builder > Quota** pour les limites de Builder). |
| **Document scanné sans couche texte** ou **Fichier trop volumineux** | Le PDF est une image scannée sans texte numérique (pas d'OCR intégré) ou le fichier dépasse la taille maximale (`15 Mo` dans Power Chat et Convertisseur). | **Utilisateur** | Appliquez une reconnaissance optique (OCR) avant l'envoi, ou découpez le fichier sous `15 Mo` (et maximum `3` fichiers par message dans Power Chat). |
| **Impossible de modifier ou supprimer le Prompt publié d'un collègue** | Un Utilisateur standard gère librement ses propres Prompts et actifs `Moi uniquement` ; l'édition ou la suppression des Prompts publiés tiers et actifs partagés d'équipe relève d'un rôle Gestionnaire. | **Gestionnaire d'équipe / d'organisation** | Copiez le Prompt pour en créer votre propre brouillon, ou sollicitez votre Gestionnaire d'équipe pour mettre à jour l'actif partagé. |
| **Invocation directe d'une `@Compétence` indisponible dans Power Chat** | Une Compétence est une procédure sans état exécutée via un `@Agent`, un Processus BPMN ou le tiroir de test de son éditeur. | **Utilisateur** | Ouvrez la Compétence dans **Actifs > Compétences** et utilisez **Tester la compétence**, ou rattachez-la à un **Agent IA** puis invoquez `@Agent` dans **Power Chat**. |
| **Exécution autonome (API ou Cron) refusée sur un connecteur OAuth personnel** | Les connecteurs liés à un compte OAuth individuel (Microsoft 365, Google Drive, MCP personnel) sont volontairement bloqués sur les exécutions autonomes afin d'éviter toute délégation non autorisée. | **Gestionnaire d'organisation** | Exécutez l'Agent ou le Processus de façon interactive sous un utilisateur connecté, ou basculez l'étape autonome sur un connecteur de portée organisationnelle (Webhook ou MCP à clé d'organisation). |
| **Accès bloqué après activation de `Enforce SSO`** | Le fournisseur d'identité (IdP) est injoignable ou mal configuré alors que l'option **Enforce SSO** est activée. | **Gestionnaire Break-Glass** ou **Admin plateforme** | Connectez-vous avec le compte **Break-Glass** désigné (MFA TOTP obligatoire) et activez le coupe-circuit **Désactiver Enforce SSO** dans **Opérations > Gouvernance** (voir [Identité d'entreprise, SSO & SCIM](/fr/admin-guide/identity-and-sso/)). |

---

## 2. Synthèse des limites opérationnelles

Garder ces limites en tête évite les erreurs d'envoi ou de configuration :

| Périmètre | Limite et comportement attendu |
|---|---|
| **Pièces jointes Power Chat** | Jusqu'à `3` fichiers par message, `15 Mo` max par fichier, `100 000` caractères extraits max par tour, traitement strictement en RAM (PDF texte numérique uniquement, sans OCR intégré). |
| **Convertisseur (`Outils > Convertisseur`)** | `15 Mo` max par fichier, `20` conversions par minute, traitement strictement en RAM (`.docx`, `.xlsx`, `.pptx`, `.odt`, `.rtf`, `.csv`, `.pdf` avec couche texte, `.md`, `.txt`). |
| **Livrables générés** | Téléchargement chiffré des fichiers produits (`.docx`, `.xlsx`, `.pptx`, `.png`, `.svg`) jusqu'à `25 Mo`. |
| **Notes texte d'une base de Connaissances** | Jusqu'à `60 000` caractères par note Markdown ou règle interne. |
| **Tags de Prompts** | Jusqu'à `4` tags normalisés distincts par Prompt. |
| **Périmètre des connecteurs externes** | Microsoft Outlook crée des brouillons et événements sans invités externes (aucun envoi direct d'e-mail) ; SharePoint et Google Drive sont en lecture seule (aucun dépôt de fichier) ; serveurs MCP distants en HTTPS uniquement (aucun serveur local `stdio://`). |

---

## 3. Qui contacter dans votre organisation

* **Gestionnaire d'équipe :** accès aux espaces de travail, membres d'équipe, clés API d'équipe, budgets d'équipe et actifs partagés d'équipe.
* **Gestionnaire d'organisation :** politiques de sécurité, règles DLP, connecteurs (Microsoft 365, Google Drive, MCP, Webhooks), approbations HITL, quotas de sièges et demandes RGPD.
* **Administrateur plateforme :** liste blanche des modèles IA autorisés, passerelles fournisseurs, Modèles système, configuration SSO/SCIM et infrastructure On-Premise.
