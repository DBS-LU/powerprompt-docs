---
title: "Connexion et sécurité du compte"
description: "Authentification locale, SSO d'entreprise (OIDC et SAML 2.0), double authentification (MFA), récupération de mot de passe et gestion des sessions."
---

Power Prompt applique des contrôles stricts d'authentification, de chiffrement et de gestion des sessions afin de protéger les comptes utilisateurs, les actifs IA gouvernés et les clés connectées.

---

## 1. Se connecter à Power Prompt

![Écran de connexion Power Prompt prenant en charge les identifiants locaux, Enterprise SSO, Microsoft et Google](/images/v2/fr/login.png)

Selon la configuration retenue par votre organisation, trois méthodes de connexion sont prises en charge :

### Adresse e-mail et mot de passe local
1. Ouvrez la page de connexion de votre instance Power Prompt.
2. Saisissez votre adresse e-mail professionnelle et votre mot de passe, puis cliquez sur **Se connecter**.
3. Si la **double authentification (MFA)** est activée sur votre compte, saisissez le code à 6 chiffres généré par votre application d'authentification (ou l'un de vos codes de secours à usage unique).

### SSO d'entreprise (OIDC / SAML 2.0)
Si votre organisation a configuré une fédération d'identité (**Microsoft Entra ID**, **Okta**, **Keycloak** ou tout autre fournisseur compatible) :
1. Sur la page de connexion, sélectionnez **Continuer avec le SSO d'entreprise** et saisissez votre adresse e-mail professionnelle.
2. Power Prompt identifie automatiquement votre organisation à partir de votre domaine de messagerie vérifié et vous redirige vers votre fournisseur d'identité.
3. Une fois authentifié sur votre fournisseur d'identité, votre session Power Prompt s'ouvre automatiquement.

> [!NOTE]
> Lorsqu'une organisation active **Enforce SSO** (SSO obligatoire), les mots de passe locaux, les boutons de connexion Google/Microsoft génériques et la réinitialisation locale de mot de passe sont désactivés pour les membres courants. Pour **SAML 2.0**, démarrez toujours la connexion depuis la page de connexion Power Prompt (flux initié par le fournisseur de service).

### Connexion OAuth standard (Google / Microsoft)
Lorsque l'authentification locale reste autorisée par votre organisation, les boutons Google et Microsoft de la page de connexion peuvent également être utilisés.

---

## 2. Double authentification (MFA TOTP)

Power Prompt est compatible avec les applications d'authentification **TOTP** standards telles que **Microsoft Authenticator**, **Google Authenticator**, **1Password** et **Bitwarden**.

### Activer la MFA
1. Ouvrez **Espace personnel > Sécurité**.
2. Lancez l'assistant de **double authentification**.
3. Scannez le QR code avec votre application d'authentification (Étape 1 : **Lier l'application d'authentification**).
4. Saisissez le code de vérification à 6 chiffres affiché par l'application (Étape 2 : **Vérifier le code d'authentification**).
5. Téléchargez et conservez vos **codes de secours** à usage unique dans un gestionnaire de mots de passe sécurisé (Étape 3 : **Conserver les codes de secours**).

> [!IMPORTANT]
> L'activation de la MFA est vivement recommandée pour tous les profils à privilèges (**Administrateurs plateforme**, **Gestionnaires d'organisation** et **Gestionnaires d'équipe**). Tout **Gestionnaire d'organisation** désigné comme compte de secours (*Break-Glass*) dans une organisation en SSO obligatoire doit maintenir sa MFA TOTP active en permanence.

---

## 3. Récupération de mot de passe

Pour les organisations autorisant les mots de passe locaux :
1. Sur l'écran de connexion, cliquez sur **Mot de passe oublié ?**.
2. Saisissez votre adresse e-mail enregistrée.
3. Ouvrez l'e-mail reçu et cliquez sur le lien sécurisé à usage unique et à durée limitée.
4. Définissez un nouveau mot de passe conforme aux règles de complexité.

Si votre organisation impose le **SSO**, la gestion et la réinitialisation du mot de passe s'effectuent directement dans votre annuaire d'entreprise.

---

## 4. Sessions, révocation et protection du compte

* **Jetons courts et rotation sécurisée :** les sessions reposent sur des jetons d'accès de courte durée couplés à un cookie de rafraîchissement sécurisé `HttpOnly` (`7` jours) avec rotation à usage unique.
* **Révocation des autres sessions :** dans **Espace personnel > Sécurité**, cliquez sur **Révoquer toutes les autres sessions** pour déconnecter immédiatement tous les autres navigateurs ou postes reliés à votre compte.
* **Révocation automatique lors du changement de mot de passe :** modifier votre mot de passe local dans **Espace personnel > Sécurité** révoque immédiatement toutes les sessions actives et tous les jetons de rafraîchissement sur l'ensemble de vos navigateurs et appareils, puis vous déconnecte afin de vous reconnecter avec vos nouveaux identifiants.
* **Protection contre la force brute :** les points d'entrée d'authentification et de MFA appliquent des limites de fréquence strictes et un verrouillage temporaire après plusieurs échecs consécutifs.
* **Révocation immédiate au départ d'un collaborateur :** lorsqu'un administrateur ou un annuaire **SCIM v2.0** suspend ou supprime un compte, toutes les sessions et tous les jetons actifs sont révoqués instantanément et les déclencheurs autonomes planifiés rattachés à ce compte sont mis en pause automatiquement.
* **Continuité en cas de panne de l'IdP :** les organisations en SSO obligatoire doivent désigner au moins un compte de secours (*Break-Glass*) protégé par MFA TOTP. La procédure détaillée d'accès d'urgence est remise de façon privée aux administrateurs clients lors de la mise en service.
