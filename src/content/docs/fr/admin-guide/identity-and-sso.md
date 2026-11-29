---
title: "Identité d'entreprise, SSO et SCIM"
description: "Configurer la fédération OIDC et SAML 2.0, le provisionnement JIT et SCIM v2.0, le Group Mapping, Enforce SSO et le protocole d'urgence Break-Glass dans Administration > Configuration > Identité & SSO."
---

L'onglet **Administration > Configuration > Identité & SSO** permet aux Administrateurs plateforme de raccorder toute organisation éligible (**Team** ou **Enterprise**, en SaaS comme en On-Premise) à son fournisseur d'identité d'entreprise (**Microsoft Entra ID**, **Okta**, **Keycloak**, **Ping Identity** ou **ADFS**).

---

## 1. Architecture et séparation des trois piliers IAM

Sélectionnez une organisation cible unique dans la barre supérieure avant toute configuration. La vue globale *Toutes les organisations*, l'organisation système, l'environnement de démonstration et les comptes individuels **Pro** sont exclus par conception afin que les secrets de fédération, domaines vérifiés et jetons SCIM de chaque organisation restent strictement isolés (`HKDF-SHA256` + `AES-256-GCM` par organisation).

L'écran sépare la gouvernance d'identité en **trois cartes indépendantes** :

| Carte | Pilier IAM | Périmètre de configuration |
|---|---|---|
| **1. Authentification d'entreprise (SSO & Break-Glass)** | **Authentification** | Connexion locale vs fédération **OIDC** ou **SAML 2.0**, domaines e-mail vérifiés, test SSO en bac à sable, désignation d'un **Administrateur Break-Glass** et activation d'**Enforce SSO**. |
| **2. Provisioning du cycle de vie des comptes** | **Provisioning** | Trois canaux combinables : **Invitations manuelles par e-mail**, **Just-in-Time (JIT)** à la connexion SSO et **Provisioning automatique SCIM v2.0 (Push)**. |
| **3. Group Mapping** | **Autorisation** | Correspondance entre groupes de l'annuaire d'entreprise et rôles (`Gestionnaire d'org.`, `Gestionnaire d'équipe`, `Utilisateur`) ainsi qu'équipes et espaces cibles. |

### Quatre scénarios types de déploiement

| Scénario | Carte 1 (Authentification) | Carte 2 (Provisioning) | Carte 3 (Group Mapping) |
|---|---|---|---|
| **A. Équipe autonome (défaut)** | Authentification locale (`Enforce SSO = OFF`) | Invitations manuelles `ON`, JIT `OFF`, SCIM `OFF` | Aucun (affectations manuelles) |
| **B. Transition hybride douce** | SSO (`OIDC` ou `SAML 2.0`), `Enforce SSO = OFF` | Invitations manuelles `ON`, JIT `ON`, SCIM `OFF` | Optionnel via le claim SSO `groups` |
| **C. Enterprise SSO + JIT strict** | SSO (`OIDC` ou `SAML 2.0`), Break-Glass défini, `Enforce SSO = ON` | Invitations manuelles `OFF` (ou `ON` pour invités B2B), JIT `ON`, SCIM `OFF` | Actif sur le claim `groups` de l'IdP |
| **D. Grand compte régulé (NIS2 / DORA)** | SSO (`OIDC` ou `SAML 2.0`), Break-Glass défini, `Enforce SSO = ON` | Invitations manuelles `OFF`, **SCIM v2.0 `ON`** | Actif via `SCIM /Groups` (arrivées, mobilités, départs en temps réel) |

---

## 2. Carte 1 : authentification d'entreprise (`OIDC` et `SAML 2.0`)

![Écran Administration > Configuration > Identité et SSO affichant les protocoles d'authentification, les domaines vérifiés et les comptes Break-Glass](/images/v2/fr/admin-identity-sso.png)

Passez le mode d'authentification sur **Fédération Single Sign-On** puis sélectionnez votre protocole :

### Option A : OpenID Connect (`OIDC`, recommandé)
Power Prompt impose le flux **Authorization Code + PKCE (`S256`) + `nonce`**, la validation locale des signatures JWKS, la protection anti-SSRF lors de la découverte et le contrôle d'adresse e-mail vérifiée :
* **URI de redirection (Callback Web) à déclarer dans votre IdP :**
  ```text
  https://<votre-domaine-powerprompt>/api/v1/auth/sso/oidc/callback
  ```
* **Champs à renseigner dans Power Prompt :**
  * **Issuer URL :** URL racine de l'émetteur sans `/.well-known/openid-configuration` (par exemple `https://login.microsoftonline.com/<TENANT_ID_ENTRA>/v2.0`, `https://<domaine>.okta.com` ou `https://<sso-hote>/realms/<realm>`).
  * **Client ID** et **Client Secret** (chiffré au repos ; jamais réaffiché après enregistrement ; laissez le champ vide lors d'éditions ultérieures pour conserver le secret existant).
  * **Scopes :** `openid profile email` par défaut (ajoutez `groups` si requis par votre IdP).
  * **Claim de groupes :** Propriété JSON contenant les identifiants de groupes (défaut `groups`).
  * **Équipe par défaut et Rôle par défaut :** Affectation initiale (`Utilisateur`) appliquée lors d'une création JIT si aucune règle de Group Mapping ne correspond.

### Option B : `SAML 2.0` (`SP-Initiated` uniquement)
Power Prompt agit comme fournisseur de service (`SP`), exige des **assertions XML signées (`XML-DSig`)**, bloque les attaques XSW et XXE, applique un anti-rejeu atomique des assertions et rejette strictement les connexions `IdP-initiated` non sollicitées pour prévenir le *Login CSRF* :
* **Copiez d'abord ces deux paramètres SP en lecture seule dans votre IdP :**
  * **SP Entity ID (Audience URI) :** `urn:powerprompt:sp:<TENANT_ID>`
  * **ACS URL (URL de réponse) :** `https://<votre-domaine-powerprompt>/api/v1/auth/sso/saml/acs`
* **Renseignez ensuite les valeurs fournies par votre IdP :** **IdP Entity ID / Issuer**, **IdP SSO Login URL**, **Certificat public X.509 (PEM)** et **Attribut de groupes SAML** (sur Entra ID : `http://schemas.microsoft.com/ws/2008/06/identity/claims/groups` ; sur Okta/Keycloak : `groups`).

### Domaines e-mail vérifiés et test en bac à sable (`Tester la configuration SSO`)
* **Domaines e-mail vérifiés :** Déclarez les domaines de l'entreprise (par exemple `entreprise-exemple.lu`) afin que la page de connexion oriente automatiquement les collaborateurs vers l'IdP de leur organisation. Un domaine ne peut appartenir qu'à une seule organisation, et les messageries grand public (`gmail.com`, `outlook.com`, `yahoo.com`, `icloud.com`, `proton.me`, etc.) sont refusées.
* **Test en bac à sable (`Tester la configuration SSO`) :** Enregistrez la Carte 1 avec `Enforce SSO` encore désactivé, puis cliquez sur **Tester la configuration SSO**. Power Prompt exécute un flux complet OIDC ou SAML sur un ticket isolé de 5 minutes, vérifie la signature cryptographique et affiche directement les valeurs extraites (`sub`/`NameID`, e-mail, nom et liste brute des identifiants `groups`) sans créer ni modifier aucun compte utilisateur et sans altérer votre session d'administration.

---

## 3. `Enforce SSO` et protocole d'urgence Break-Glass (NIS2 / DORA)

Activer **Enforce SSO** bloque toutes les authentifications par mot de passe local, les boutons de connexion sociale, les réinitialisations de mot de passe et les connexions Office hors tenant Entra configuré, et invalide immédiatement les jetons de session existants.

### Prérequis obligatoire Break-Glass
Pour éviter tout verrouillage total de l'organisation en cas de panne de l'IdP ou d'expiration de certificat SAML, Power Prompt refuse techniquement d'activer **Enforce SSO** tant qu'au moins **un Gestionnaire d'organisation actif** ne réunit pas ces trois conditions :
1. Compte actif portant le rôle **Gestionnaire d'organisation** dans l'organisation cible.
2. Mot de passe local défini.
3. **Double authentification MFA TOTP** activée dans **Espace personnel > Sécurité**.

Tant que `Enforce SSO` est actif, le dernier **Administrateur Break-Glass** actif ne peut être ni supprimé, ni rétrogradé, ni suspendu, ni privé de sa MFA.

### Protocole de secours
* La connexion d'urgence s'appuie sur la procédure dédiée remise dans le dossier d'embarquement privé de l'organisation.
* Elle impose le mot de passe local suivi d'un code **MFA TOTP à 6 chiffres** strict (codes de secours bloqués, anti-rejeu TOTP actif, limitation de débit à 5 tentatives par 15 minutes par couple IP/organisation).
* Elle délivre une **session courte de 30 minutes strictement non renouvelable** (aucun cookie de rafraîchissement) et enregistre un événement **`CRITICAL`** bloquant dans **Opérations > Gouvernance > Journal d'audit**.
* Dans cette session d'urgence, le Gestionnaire d'organisation Break-Glass dispose d'un bandeau coupe-circuit dédié dans **Opérations > Gouvernance** lui permettant de **désactiver temporairement `Enforce SSO`** pendant l'indisponibilité de l'IdP. La réactivation ultérieure d'`Enforce SSO` reste réservée à l'Administrateur plateforme.

---

## 4. Carte 2 : provisioning du cycle de vie (`Manuel`, `JIT`, `SCIM v2.0`)

Combinez les trois interrupteurs selon l'organisation IT :
* **Invitations manuelles par e-mail :** Autorise les gestionnaires à inviter depuis **Opérations > Organisation > Utilisateurs**. La désactivation masque les boutons d'invitation dans toute l'organisation. Sous `Enforce SSO`, un invité (y compris un invité B2B Entra ID) s'authentifie par SSO sans mot de passe local.
* **Just-in-Time (JIT) à la connexion SSO :** Crée automatiquement un profil à la première connexion SSO réussie (dans la limite des sièges disponibles) et réconcilie sans perte tout compte existant portant la même adresse e-mail dans la même organisation. Lorsque `SCIM v2.0` est également actif, SCIM reste prioritaire : un compte suspendu par SCIM n'est jamais réactivé par JIT.
* **Provisioning automatique SCIM v2.0 (Push, RFC 7643 / 7644) :** Synchronisation temps réel des arrivées, mobilités et départs depuis Entra ID, Okta ou tout annuaire compatible :
  1. Activez **SCIM v2.0** et copiez l'**URL de base SCIM** dédiée à l'organisation :
     ```text
     https://<votre-domaine-powerprompt>/api/v1/scim/v2/<TENANT_ID>
     ```
  2. Cliquez sur **Générer un jeton SCIM** (ou **Régénérer**) : copiez immédiatement le jeton Bearer unique `pp_scim_...` dans votre annuaire (Power Prompt ne conserve que son empreinte `SHA-256` irréversible).
  3. Activez la synchronisation des **Utilisateurs** et des **Groupes** dans votre IdP.

### Révocation atomique instantanée en 4 étapes lors d'un départ SCIM
Les comptes gérés par SCIM portent le badge **SCIM v2.0** et leurs champs d'identité sont en lecture seule dans Power Prompt. Dès que l'annuaire désactive ou retire l'utilisateur, Power Prompt exécute quatre opérations en une seule transaction :
1. Passage du compte en **Suspendu**, libérant immédiatement le siège de licence.
2. Invalidation cryptographique immédiate de tous les jetons d'accès actifs.
3. Révocation des jetons de rafraîchissement, fermeture des sessions actives et révocation des connexions OAuth personnelles.
4. Mise en pause automatique de tous les déclencheurs planifiés autonomes (`Cron`) rattachés à cet utilisateur (EU AI Act Art. 14), tout en préservant l'intégralité des journaux d'exécution et d'audit.

---

## 5. Carte 3 : `Group Mapping` et garde-fous de privilèges

Cliquez sur **Ajouter une règle** dans la Carte 3 pour associer un identifiant de groupe annuaire (par exemple un `Object ID` Entra ID ou un nom de groupe Okta/Keycloak) soit à :
* **Organisation (`Gestionnaire d'organisation`)**, soit à
* **Une équipe précise (`Gestionnaire d'équipe` ou `Utilisateur`)**, ce qui accorde automatiquement l'accès aux espaces de travail actifs de cette équipe.

### Règles déterministes d'arbitrage
* **Privilège le plus élevé + union des équipes :** Un collaborateur présent dans plusieurs groupes mappés obtient le rôle le plus élevé (`Gestionnaire d'organisation > Gestionnaire d'équipe > Utilisateur`) et l'union de toutes les équipes mappées.
* **Coexistence avec les ajouts manuels :** Les rôles et équipes pilotés par annuaire affichent un cadenas et ne peuvent pas être retirés localement. Les équipes ajoutées manuellement sont conservées intactes lors des synchronisations suivantes.
* **Impossibilité d'élévation Administrateur plateforme :** Le rôle Administrateur plateforme (`Super Admin`) ne peut jamais être attribué par un claim SSO, un groupe SCIM ou une règle de Group Mapping (verrouillé sur 4 couches : contrat API, service, base de données et réconciliation).
* **Protection du dernier Gestionnaire d'organisation :** Aucune mise à jour d'annuaire ni suppression de règle ne peut rétrograder automatiquement le dernier Gestionnaire d'organisation actif.

---

## 6. Dépannage rapide

| Erreur / Symptôme | Cause | Action de résolution |
|---|---|---|
| **Break-Glass requis (`409`)** | Tentative d'activer `Enforce SSO` sans Gestionnaire d'organisation Break-Glass éligible. | Vérifiez qu'un Gestionnaire d'organisation actif possède un mot de passe local et une MFA TOTP active, cochez-le comme Break-Glass dans la Carte 1, puis activez `Enforce SSO`. |
| **Quota de sièges atteint (`409`)** | Tous les sièges de l'organisation sont occupés par des comptes Actifs ou En attente. | Suspendez les comptes inutilisés (libération immédiate du siège) ou augmentez le quota de sièges de l'organisation. |
| **E-mail lié à une autre organisation (`409`)** | L'adresse e-mail est déjà active dans une autre organisation (par exemple un ancien compte solo Pro). | Respectez l'invariant `1 compte actif = 1 organisation` : clôturez ou libérez d'abord l'ancien compte avant de provisionner dans l'organisation Enterprise. |
| **Sujet effacé RGPD bloqué (`409`)** | La personne a fait l'objet d'un effacement certifié RGPD Article 17 dans cette organisation. | Retirez cet utilisateur du groupe de provisioning SCIM dans votre annuaire d'entreprise. |
| **Réponse SAML non sollicitée interdite (`400`)** | Lancement via une tuile portail `IdP-initiated` sans requête initiée par Power Prompt. | Paramétrez l'URL de connexion de la tuile IdP sur `https://<votre-domaine-powerprompt>/login` (flux `SP-initiated`). |
| **Compte géré en externe / Groupe verrouillé (`403`)** | Tentative de modification locale d'un compte SCIM ou d'une affectation Group Mapping. | Effectuez le changement directement dans votre fournisseur d'identité d'entreprise. |
