---
title: "Organisation et équipes"
description: "Gérer les équipes, les membres, les espaces de travail, les clés IA et les connecteurs depuis Opérations > Organisation avec les tableaux unifiés et le tiroir latéral."
---

La section **Opérations > Organisation** constitue le centre d'administration quotidien des Gestionnaires d'équipe, Gestionnaires d'organisation et Administrateurs plateforme. Elle réunit dans une interface homogène la structure des équipes, l'annuaire des utilisateurs, les espaces de travail, les clés API fournisseurs IA et les connecteurs métier externes.

---

## 1. Navigation unifiée et droits d'accès

**Opérations > Organisation** présente jusqu'à **six onglets** dotés de compteurs dynamiques. Les onglets visibles dépendent de votre rôle (voir [Rôles & droits d'accès](/fr/getting-started/roles/)) :

| Onglet | Rôle opérationnel | Rôles autorisés |
|---|---|---|
| **Organisations** | Vue multi-organisations, gestion des sièges et provisionnement d'abonnement. | Administrateur plateforme uniquement |
| **Équipes** | Création d'équipes, affectation des gestionnaires, membres et ressources d'équipe. | Gestionnaire d'équipe, Gestionnaire d'organisation, Administrateur plateforme |
| **Utilisateurs** | Annuaire des membres, sources d'identité, actions groupées, invitations et cycle de vie. | Gestionnaire d'équipe, Gestionnaire d'organisation, Administrateur plateforme |
| **Espaces de travail** | Création des espaces collaboratifs, affectation des membres et catégories de prompts. | Gestionnaire d'équipe, Gestionnaire d'organisation, Administrateur plateforme |
| **Clés API** | Clés fournisseurs IA chiffrées d'organisation et d'équipe (BYOK) et suivi d'usage. | Gestionnaire d'équipe, Gestionnaire d'organisation, Administrateur plateforme |
| **Connecteurs** | Déclaration technique des connecteurs Microsoft 365, Google Drive, MCP et Webhooks. | Gestionnaire d'organisation, Administrateur plateforme |

### Ergonomie standardisée des 6 onglets
Chaque onglet de **Opérations > Organisation** partage la même structure :
* **Barre d'outils supérieure :** Champ de recherche, filtres contextuels (**Statut**, **Équipe**, **Rôle**, **Fournisseur**, **Périmètre** ou **Type**) et actions principales (**Créer**, **Exporter**). Les Administrateurs plateforme disposent également d'un sélecteur d'organisation à droite de la recherche.
* **Tableau pleine largeur paginé :** Lignes simples (10 lignes par page par défaut, ajustable en pied de tableau) avec colonne **Actions** monochrome à droite.
* **Tiroir latéral droit :** Cliquer sur une ligne ouvre un tiroir de consultation à droite tout en laissant la barre latérale de navigation gauche entièrement visible et cliquable. La création et l'édition principale utilisent des fenêtres modales centrées ; la suppression d'une entité partagée exige la saisie exacte de `DELETE`.

---

## 2. Gérer les équipes (`Opérations > Organisation > Équipes`)

L'onglet **Équipes** répertorie toutes les équipes de votre périmètre. Un Gestionnaire d'équipe voit uniquement les équipes qu'il administre ; un Gestionnaire d'organisation supervise l'ensemble des équipes de son organisation.

### Colonnes et actions du tableau
Chaque ligne affiche **Nom**, **Gestionnaires**, **Membres**, **Espaces**, **Clés IA**, **Création**, **Statut** et **Actions** :
* **Consulter (icône œil) :** Ouvre le tiroir détaillé de l'équipe à droite.
* **Inviter un membre :** Ouvre la modale d'invitation pré-rattachée à cette équipe. Ce bouton est masqué automatiquement si les invitations manuelles sont désactivées dans la configuration d'identité de l'organisation (par exemple en mode SCIM strict).
* **Éditer (icône crayon) :** Modifie le nom, la description ou les gestionnaires assignés.
* **Supprimer (icône corbeille) :** Supprime l'équipe après confirmation explicite par saisie de `DELETE`.

### Tiroir détaillé de l'équipe
Un clic sur une ligne ouvre le tiroir latéral droit présentant :
1. **Indicateurs clés :** Nombre de **Membres**, **Espaces de travail**, **Fournisseurs IA actifs**, **Date de création** et description complète.
2. **Liste des membres actifs :** Tous les collaborateurs rattachés à l'équipe.
3. **Pied de tiroir :** Boutons **Éditer** et **Supprimer**.

### Verrous d'annuaire et garde-fous RBAC
* **Rattachements gérés par annuaire :** Les membres affectés automatiquement via le **Group Mapping** (SSO / SCIM) affichent un cadenas et ne peuvent pas être retirés manuellement. Le retrait s'effectue directement dans le groupe de votre fournisseur d'identité.
* **Comptes gérés en externe :** Le statut d'un compte synchronisé via SCIM ne peut pas être basculé localement dans Power Prompt.
* **Règle anti-escalade :** Un Gestionnaire d'équipe administre uniquement les membres standard de ses équipes et ne peut ni suspendre ni modifier un Gestionnaire d'organisation, un autre Gestionnaire d'équipe ou un Administrateur plateforme.

---

## 3. Allocation des sièges et modèle d'abonnement

Power Prompt applique un décompte de licences par siège contrôlé de façon transactionnelle lors des invitations, connexions SSO JIT, synchronisations SCIM v2.0 et réactivations :

| Offre B2B | Conteneur | Capacité par défaut | Éligibilité SSO / SCIM |
|---|---|---|---|
| **Power Prompt Pro** | Conteneur individuel isolé | `1` siège | Non inclus |
| **Power Prompt Team** | Organisation dédiée | `20` sièges (évolutif selon l'abonnement) | Éligible |
| **Power Prompt Enterprise (On-Premise)** | Instance dédiée client | `20` sièges (ajustable par l'Administrateur plateforme) | Éligible |

* **Règle de décompte :** Seuls les comptes au statut **Actif** et **En attente** (invités) consomment un siège. Un compte **Suspendu** libère immédiatement son siège pour un nouveau collaborateur.
* **Protection du quota :** Lorsque tous les sièges attribués sont occupés, toute nouvelle invitation, création JIT, création SCIM ou réactivation est bloquée proprement jusqu'à libération ou ajout de sièges.
* **Passage sur place (`Pro` vers `Team`) :** La montée de gamme d'un compte Pro vers une organisation Team conserve intégralement les prompts, compétences, agents, bases de connaissances et processus existants tout en élevant le titulaire au rôle de Gestionnaire d'organisation.

---

## 4. Départs et continuité opérationnelle

Lors d'une réorganisation d'équipe ou du départ d'un collaborateur :
* **Privilégier la suspension avant toute suppression :** Suspendre un compte dans [Utilisateurs & gestion des accès](/fr/manager-guide/users-management/) révoque aussitôt ses sessions actives, purge ses jetons OAuth personnels, met en pause ses déclencheurs planifiés et libère son siège sans supprimer les actifs créés pour l'équipe ni l'historique d'exécution.
* **Réattribuer les responsabilités :** Vérifiez que chaque équipe active dispose d'un gestionnaire actif et que les processus planifiés ont un responsable désigné.
* **Effacement RGPD :** Lorsqu'un effacement définitif des données personnelles est requis après un départ, un Gestionnaire d'organisation exécute la procédure certifiée dans [Gouvernance IA, politiques & DLP](/fr/manager-guide/governance-and-policies/).
