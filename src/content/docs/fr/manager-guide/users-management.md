---
title: "Utilisateurs et gestion des accès"
description: "Gérer l'annuaire des membres, les sources d'identité, les verrous annuaire, les actions groupées, les quotas de sièges et le cycle de vie dans Opérations > Organisation > Utilisateurs."
---

L'onglet **Opérations > Organisation > Utilisateurs** centralise l'annuaire des collaborateurs de votre périmètre. Il permet d'inviter de nouveaux membres, de vérifier la provenance de chaque compte, d'ajuster les rôles, d'exécuter des actions groupées, d'exporter la liste en CSV et de suspendre des accès lors d'un départ.

---

## 1. Barre d'outils et actions groupées

La barre d'outils supérieure regroupe :
* **Rechercher :** Filtre dynamiquement par nom complet ou adresse e-mail.
* **Filtre Rôle :** Filtre sur `Gestionnaire d'org.`, `Gestionnaire d'équipe` ou `Utilisateur`.
* **Filtre Statut :** Filtre sur `Actif`, `En attente` (invitation non encore acceptée) ou `Suspendu`.
* **Exporter :** Télécharge l'annuaire filtré (ou uniquement les lignes cochées) au format CSV pour vos revues RH ou d'audit.
* **Créer (Inviter un membre) :** Ouvre la fenêtre d'invitation par e-mail. Ce bouton est masqué automatiquement si les invitations manuelles sont désactivées par la politique SSO/SCIM de l'organisation.

### Barre flottante d'actions groupées
Cochez une ou plusieurs lignes pour afficher la barre flottante en bas d'écran :
* **Réactiver :** Réactive les comptes suspendus sélectionnés (dans la limite des sièges disponibles).
* **Suspendre :** Suspend immédiatement les comptes actifs sélectionnés et révoque leurs sessions.
* **Exporter :** Exporte en CSV uniquement les lignes cochées.
* **Tout désélectionner :** Efface la sélection en cours.

> **Note :** Les comptes gérés en externe par un annuaire d'entreprise (`SCIM v2.0`) affichent un cadenas à la place de la case à cocher et sont protégés contre les modifications groupées locales.

---

## 2. Tableau des membres et badges de provenance

Le tableau comporte huit colonnes : **Sélection / Cadenas**, **Nom**, **E-mail**, **Rôle**, **Source**, **Dernière connexion**, **Statut** et **Actions**.

### Badges de source d'identité
La colonne **Source** indique le mode de création et de gestion du compte :

| Badge Source | Origine du compte |
|---|---|
| **Compte local** | Compte créé avec mot de passe local et MFA optionnelle. |
| **Invité** | Collaborateur invité manuellement par un gestionnaire par e-mail. |
| **Synchro abonnement** | Compte provisionné automatiquement depuis l'abonnement B2B. |
| **SSO / JIT** | Compte créé automatiquement à la première connexion SSO d'entreprise (Just-in-Time). |
| **SCIM v2.0** / **Annuaire** | Compte provisionné et piloté par votre fournisseur d'identité (Entra ID, Okta, etc.). |

Les comptes désignés comme administrateurs de secours sous `Enforce SSO` affichent en complément un badge **Break-Glass** à côté de leur nom.

### Actions par ligne
Selon le statut et les verrous d'identité du compte, la colonne **Actions** propose :
* **Consulter (icône œil) :** Ouvre le tiroir détaillé de l'utilisateur à droite.
* **Réinitialiser le mot de passe / Renvoyer l'invitation :** Envoie un lien de réinitialisation (comptes locaux/invités actifs) ou renvoie l'invitation (comptes `En attente`). Désactivé pour les comptes `SCIM` et `SSO / JIT`.
* **Suspendre / Réactiver :** Suspend un compte actif (avec confirmation et bandeau d'annulation rapide) ou réactive un compte suspendu.
* **Supprimer :** Supprime définitivement le compte après confirmation (`DELETE`).

---

## 3. Tiroir détaillé de l'utilisateur

Cliquer sur une ligne ouvre le tiroir latéral droit :
* **Bandeau identité externe :** Sur un compte géré par `SCIM v2.0`, un encart indique que le cycle de vie (suspension ou retrait) doit être exécuté depuis votre annuaire d'entreprise.
* **Métadonnées du compte :** Affiche **Création**, **Dernière connexion** et **Source du compte**.
* **Sélecteur de rôle dans l'organisation :** Permet aux gestionnaires autorisés de modifier le rôle (`Utilisateur`, `Gestionnaire d'équipe`, `Gestionnaire d'org.`). Tout changement de rôle invalide immédiatement les jetons de session actifs pour appliquer les nouveaux droits sans délai.
* **Équipes rattachées :** Liste les équipes du collaborateur en signalant d'un cadenas les rattachements issus du **Group Mapping**.
* **Actions d'accès et pied de tiroir :** Boutons pleine largeur (**Envoyer une réinitialisation**, **Renvoyer l'invitation**, **Suspendre / Réactiver**) et bouton **Supprimer**.

---

## 4. Verrous de gouvernance et protections anti-verrouillage

Power Prompt applique plusieurs garde-fous côté serveur pour garantir la cohérence des accès et la continuité d'administration :

| Protection | Comportement appliqué |
|---|---|
| **1 compte actif = 1 organisation** | Une adresse e-mail active appartient à une seule organisation sur la plateforme. Toute tentative d'invitation ou de liaison d'une adresse déjà active dans une autre organisation est rejetée proprement. |
| **Verrous Group Mapping** | Les rôles et rattachements d'équipe attribués par un groupe d'annuaire ne peuvent pas être rétrogradés ni retirés manuellement dans Power Prompt. |
| **Auto-protection** | Un gestionnaire ne peut ni suspendre ni supprimer son propre compte ; l'auto-rétrogradation requiert une confirmation explicite. |
| **Protection du dernier Org Manager** | Le dernier **Gestionnaire d'organisation** actif ne peut être ni suspendu, ni supprimé, ni rétrogradé tant qu'un autre Gestionnaire d'organisation actif n'est pas en place. |
| **Protection Break-Glass** | Lorsque `Enforce SSO` est actif, le dernier administrateur **Break-Glass** actif ne peut pas être supprimé afin de préserver l'accès d'urgence. |
| **Révocation immédiate des sessions** | Toute suspension ou modification de rôle invalide aussitôt les jetons de session, ferme les sessions ouvertes, révoque les connexions OAuth personnelles et met en pause les déclencheurs planifiés rattachés au compte. |

---

## 5. Inviter un nouveau collaborateur

Lorsque les invitations manuelles sont activées dans votre organisation :
1. Cliquez sur **Créer** dans **Opérations > Organisation > Utilisateurs** (ou **Inviter un membre** sur une équipe).
2. Saisissez l'adresse e-mail professionnelle du collaborateur.
3. Sélectionnez son rôle initial (`Utilisateur`, `Gestionnaire d'équipe` ou `Gestionnaire d'organisation` selon vos droits).
4. Affectez les équipes et espaces de travail cibles.
5. Validez : Power Prompt vérifie la disponibilité de siège et envoie l'e-mail d'activation. Si `Enforce SSO` est actif, l'invitation pré-crée le compte et ses équipes afin que l'utilisateur se connecte directement via le SSO d'entreprise.
