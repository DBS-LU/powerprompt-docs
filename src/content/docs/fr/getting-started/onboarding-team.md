---
title: "Embarquement Team et Enterprise"
description: "Procédure de mise en service en sept étapes pour configurer une nouvelle organisation Team ou Enterprise dans Power Prompt."
---

La mise en service d'une organisation **Team** ou **Enterprise** permet de poser la structure d'équipes, les clés fournisseurs d'IA, les règles de gouvernance et les accès avant l'ouverture de la plateforme aux collaborateurs.

---

## Dotation initiale automatique

Lors de la création d'une nouvelle organisation, Power Prompt met automatiquement en place :
* Trois politiques de sécurité de base dans **Opérations > Gouvernance > Politiques de sécurité** (*Corporate Standard*, *Strict GDPR* et *Critical Zero-Trust*), avec une politique par défaut assignée à l'organisation.
* Sept capacités natives gouvernées dans **Opérations > Gouvernance > Outils** (recherche web, lecture de documents, génération Word/Excel/PowerPoint, rendu de graphiques et bac à sable de calcul isolé).
* Une structure d'espace de travail initiale prête à accueillir vos équipes et vos catégories.

> [!NOTE]
> Power Prompt fonctionne exclusivement selon un modèle **BYOK (*Bring Your Own Key*)**. Aucune clé d'API de fournisseur IA tiers n'est pré-configurée pour vos exécutions. L'ajout d'au moins une clé fournisseur à l'étape 3 est requis avant d'exécuter un prompt, une compétence, un agent ou une conversation.

---

## Procédure de mise en service en 7 étapes

### Étape 1 : structurer les équipes et les espaces de travail

1. Ouvrez **Opérations > Organisation > Équipes** et créez les équipes métier correspondant à vos directions ou centres de coût (par exemple : *Juridique*, *Finance*, *Commercial*, *IT*).
2. Ouvrez **Opérations > Organisation > Espaces de travail** et créez un ou plusieurs espaces collaboratifs rattachés à chaque équipe.
3. Définissez les catégories dans chaque espace de travail afin de classer les Prompts dès le démarrage.

### Étape 2 : configurer l'identité et inviter les utilisateurs

Choisissez le mode d'intégration adapté à votre politique IT :
* **Invitations directes (standard) :** dans **Opérations > Organisation > Utilisateurs**, cliquez sur **Créer** (ou utilisez l'import CSV) pour envoyer les invitations d'activation et attribuer les rôles (**Utilisateur**, **Gestionnaire d'équipe** ou **Gestionnaire d'organisation**).
* **SSO d'entreprise et provisioning annuaire (formule Enterprise) :** coordonnez avec votre Administrateur plateforme la configuration **OIDC** ou **SAML 2.0**, le provisioning **JIT** ou **SCIM v2.0** et le **Group Mapping** dans **Administration > Configuration > Identité & SSO**. Validez un test de connexion et désignez un administrateur de secours (*Break-Glass*) équipé de la MFA avant d'activer l'obligation SSO.

### Étape 3 : raccorder les fournisseurs de modèles IA (BYOK)

1. Ouvrez **Opérations > Organisation > Clés API**.
2. Ajoutez votre clé API pour un ou plusieurs fournisseurs autorisés (**OpenRouter**, **OpenAI**, **Anthropic**, **Google Gemini**, **Mistral**, ou une passerelle privée telle qu'**Azure OpenAI**, **Ollama** ou **vLLM** en déploiement On-Premise).
3. Choisissez la portée de la clé (toute l'organisation ou une équipe dédiée ; une clé d'équipe est prioritaire sur la clé d'organisation pour les exécutions de cette équipe).
4. Testez la connectivité et vérifiez que les modèles attendus sont disponibles dans **Outils > Power Chat**.

### Étape 4 : vérifier les politiques de sécurité, le DLP/PII et les outils

1. Ouvrez **Opérations > Gouvernance > Politiques de sécurité**, contrôlez la politique par défaut de l'organisation et affectez si nécessaire des politiques plus strictes aux équipes sensibles. Lorsque plusieurs politiques s'appliquent simultanément, Power Prompt applique automatiquement la règle la plus restrictive critère par critère.
2. Ouvrez **Opérations > Gouvernance > Règles DLP & PII** pour vérifier les cinq détecteurs natifs (*E-mail*, *Téléphone*, *IBAN*, *Carte bancaire*, *Numéro de sécurité sociale*) et ajouter vos dictionnaires ou expressions régulières internes.
3. Ouvrez **Opérations > Gouvernance > Outils** pour vérifier les capacités natives activées et les opérations soumises à approbation humaine (HITL).

### Étape 5 : configurer les connecteurs externes (optionnel)

Si vos équipes exploitent des sources documentaires ou des orchestrateurs externes :
1. Déclarez le connecteur dans **Opérations > Organisation > Connecteurs** (par exemple : **Microsoft SharePoint & OneDrive**, **Microsoft Outlook & Calendrier**, **Google Drive**, **Notion**, **Atlassian**, **Miro**, **n8n** ou **Power Automate**).
2. Ajustez les opérations autorisées et les règles d'approbation humaine dans **Opérations > Gouvernance > Outils**.
3. Indiquez aux collaborateurs qu'ils peuvent associer leur compte OAuth individuel depuis **Espace personnel > Intégrations**.

### Étape 6 : paramétrer les quotas FinOps et les repères de valeur

1. Ouvrez **Opérations > Utilisation & coûts > Quotas & budgets** pour définir des plafonds mensuels en euros, en tokens ou en nombre d'exécutions par équipe ou par utilisateur, en mode **Alerte seule** ou **Blocage strict**.
2. Ouvrez **Opérations > Stratégie IA > Modèle de valeur** pour adapter le coût horaire et les hypothèses de temps gagné aux références de votre organisation.

### Étape 7 : alimenter les premiers actifs et ouvrir l'accès

1. Importez vos prompts existants via CSV ou appuyez-vous sur l'onglet **Actifs > Prompts > Modèles** pour démarrer rapidement.
2. Chargez vos documents de référence dans **Actifs > Connaissances** et vérifiez la qualité de recherche dans **Actifs > Connaissances > Laboratoire de test & requêtes**.
3. Utilisez **Outils > Builder** pour structurer vos procédures internes en **Compétences**, assembler vos premiers **Agents** ou générer vos premiers **Processus** avant l'ouverture à l'ensemble des utilisateurs.
