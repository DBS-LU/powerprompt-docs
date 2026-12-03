---
title: "Extension navigateur et complément Microsoft 365"
description: "Installer et utiliser l'extension navigateur Power Prompt et le complément Microsoft 365 depuis Espace personnel > Extensions."
---

Power Prompt prolonge l'accès à votre bibliothèque de prompts gouvernés en dehors de l'application web grâce à deux clients disponibles dans **Espace personnel > Extensions** : l'**Extension navigateur** et le **complément Microsoft 365**.

---

## 1. Installer les extensions

1. Connectez-vous à votre instance Power Prompt.
2. Ouvrez votre **Espace personnel** en bas à gauche de la barre latérale puis cliquez sur l'onglet **Extensions**.
3. Sélectionnez la carte correspondant à votre navigateur ou à Microsoft 365 et suivez la procédure d'installation.
4. Épinglez l'icône Power Prompt dans la barre d'outils de votre navigateur pour un accès immédiat.

---

## 2. Extension navigateur

### Navigateurs pris en charge
* **Google Chrome**
* **Microsoft Edge**
* **Mozilla Firefox**
* **Apple Safari** *(prochainement)*
* **Brave** et **Vivaldi** *(via le Chrome Web Store)*

### Fonctions principales
* **Connexion complète :** connectez-vous par e-mail et mot de passe (avec MFA TOTP et codes de secours), Google, Microsoft ou **SSO d'entreprise**, ou synchronisez automatiquement votre session Power Prompt active.
* **Sélecteur d'espace de travail :** basculez entre vos espaces de travail autorisés directement depuis le panneau de l'extension.
* **Recherche et filtres :** filtrez par mot-clé, **Tous**, **Favoris**, **Brouillons** ou **Catégorie**.
* **Variables dynamiques :** lorsqu'un prompt comporte des `{{variables}}`, renseignez les valeurs directement dans l'extension avant insertion ou copie.
* **Insertion, copie ou partage en un clic :** insérez le prompt résolu dans la zone de saisie active des principaux outils IA web (ChatGPT, Claude, Gemini, Copilot, Mistral, Perplexity, etc.), copiez-le dans le presse-papiers ou copiez son lien direct Power Prompt.
* **Création rapide :** créez et enregistrez un brouillon sans quitter votre onglet courant, ou ouvrez l'éditeur complet dans l'application web.

### Comportement de sécurité
* L'extension s'authentifie auprès de votre instance Power Prompt avec vos droits de session et respecte strictement vos permissions RBAC.
* Elle n'accède qu'aux prompts publiés et à vos propres brouillons dans vos espaces autorisés ; elle ne lit ni n'aspire les conversations d'outils IA tiers.
* En déploiement On-Premise, les administrateurs déclarent les identifiants d'extensions autorisés dans la configuration serveur (consultez le [Guide de déploiement On-Premise](/fr/installation/on-premise/)).

---

## 3. Complément Microsoft 365

Le **complément Microsoft 365** rend vos prompts autorisés accessibles directement dans la suite Office (bureau et web) :
* **Microsoft Word :** rédaction, reformulation et analyse de clauses ou documents depuis le ruban Word.
* **Microsoft Excel :** assistance aux formules, lecture de tableaux et analyse structurée.
* **Microsoft PowerPoint :** structuration de plans et rédaction de diapositives.
* **Microsoft Outlook :** rédaction et affinage de réponses e-mail et de correspondances clients.

Comme pour l'extension navigateur, toute exécution lancée depuis le complément Microsoft 365 reste soumise aux politiques de sécurité de votre organisation et comptabilisée dans **Opérations > Utilisation & coûts**.
