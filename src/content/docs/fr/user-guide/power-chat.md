---
title: "Power Chat et Convertisseur"
description: "Utiliser Outils > Power Chat pour des conversations multi-modèles gouvernées (@Agents, /Prompts, #Connaissances, pièces jointes en mémoire vive) et Outils > Convertisseur."
---

La section **Outils** de la barre latérale gauche regroupe les postes de travail quotidiens permettant d'interagir avec les modèles IA autorisés et de traiter des documents sous gouvernance organisationnelle. Ce guide couvre **Outils > Power Chat** et **Outils > Convertisseur** (pour **Outils > Builder**, consultez [Builder : Prompt & Skill Architect](/fr/user-guide/prompt-lab/)).

---

## 1. Vue d'ensemble de Power Chat

![Interface Power Chat affichant la carte Contexte et Gouvernance active, la politique appliquée et le sélecteur de modèle](/images/v2/fr/power-chat.png)

Ouvrez **Outils > Power Chat** pour échanger avec les modèles IA autorisés dans le périmètre de votre équipe et de votre espace de travail actifs.

### Périmètre et panneau de gouvernance
* **Contexte Équipe et Espace de travail actif :** la carte unifiée **Contexte & Gouvernance** située en haut de la colonne de droite (au-dessus de **Nouvelle discussion**) ancre la conversation dans votre Équipe et votre Espace de travail actifs. Lorsque votre compte accède à plusieurs équipes ou espaces, cliquez sur la ligne supérieure (`Équipe · Espace de travail`) pour changer de contexte en un clic ; changer de contexte sur une discussion déjà entamée ouvre une nouvelle discussion vierge dans l'espace cible afin de préserver l'étanchéité RGPD et l'imputation FinOps. Les comptes mono-espace travaillent automatiquement dans leur espace rattaché sans sélecteur superflu. Le contexte actif détermine par défaut les `/Prompts`, `@Agents`, bases `#Connaissances` et clés API fournisseurs disponibles. Si vous ouvrez une discussion sauvegardée rattachée à un espace de travail auquel vous n'avez plus accès, le fil s'affiche en lecture seule avec une invitation à démarrer une nouvelle discussion dans votre espace actif.
* **Politique de sécurité effective :** juste sous la ligne de contexte (ou en ligne unique pour un compte mono-espace), l'indicateur en lecture seule affiche la politique effective qui encadre la conversation (par exemple *Standard*, *Strict* ou *Critique*). Changer de contexte ou associer un `@Agent` recalcule automatiquement la politique effective en combinant la politique par défaut de l'organisation, celles de vos équipes et celle de l'équipe propriétaire de l'agent (application de la règle la plus restrictive critère par critère).
* **Protection fail-closed :** si aucune politique de sécurité active n'est publiée pour l'organisation, l'envoi de messages est verrouillé tant qu'un Gestionnaire d'organisation n'en a pas publié une.

### Historique sauvegardé ou mode éphémère
La colonne de droite permet de gérer vos conversations (**Nouvelle discussion**, recherche, sections **Épinglées** et **Récentes**, renommage/suppression et **Purger mon historique**) :
* **Étanchéité stricte :** une discussion est soit entièrement sauvegardée, soit entièrement éphémère en mémoire du navigateur. Basculer l'interrupteur **Historique des discussions** sur un fil déjà entamé ouvre immédiatement une nouvelle discussion vierge dans le mode choisi.
* **Mode éphémère imposé :** lorsque la politique de sécurité effective impose des sessions éphémères, l'interrupteur est verrouillé sur **OFF** et aucun message n'est enregistré côté serveur.

---

## 2. Enrichir le contexte : `/Prompts`, `@Agents`, `#Connaissances` et pièces jointes

Utilisez le bouton **`+`** du compositeur ou saisissez directement le caractère déclencheur dans la zone de saisie. Lorsque vous accédez à plusieurs espaces de travail, chaque sélecteur propose un commutateur **Contexte actif** / **Tous mes espaces** (positionné par défaut sur **Contexte actif**) pour rester centré sur l'espace courant ou parcourir l'ensemble de vos espaces autorisés :

| Déclencheur | Rôle | Classement et règles d'accès |
|---|---|---|
| **`/` (Prompts)** | Insérer un Prompt publié dans la conversation. | Organisé en trois sections sans doublon : **Mes favoris**, **Mes créations privées** et **Catalogue de l'équipe**. Si le prompt contient des `{{variables}}`, des champs de saisie apparaissent au-dessus du compositeur. Vous restez libre de choisir le modèle dans le sélecteur du chat. |
| **`@` (Agents)** | Confier la demande à un Agent spécialisé publié. | Organisé en **Mes favoris**, **Mes créations privées** et **Catalogue de l'équipe**. L'agent applique ses instructions, ses compétences, ses outils, ses bases de connaissances et son modèle verrouillé le cas échéant. Les Compétences ne s'invoquent pas directement avec `@` : elles s'exécutent via un Agent, un Processus ou le tiroir de test de l'éditeur de Compétence. |
| **`#` (Connaissances)** | Rattacher une ou plusieurs bases RAG pour ancrer la réponse. | Les droits d'accès vérifient le niveau de classification de chaque base (les bases confidentielles ou restreintes demeurent limitées aux membres de leur équipe propriétaire). Les sources mobilisées apparaissent en citations sous la réponse. |
| **`+ > Joindre un document`** | Extraire le texte de `3` fichiers maximum par message (`15 Mo` max par fichier, `100 000` caractères extraits max par tour) via le moteur en mémoire vive. | Formats acceptés : `.pdf` (texte numérique), `.docx`, `.xlsx`, `.pptx`, `.odt`, `.rtf`, `.csv`, `.txt`, `.md`. L'extraction s'effectue intégralement en RAM sans écriture sur le disque serveur. Les PDF scannés sans couche texte sont refusés avec un message explicite. Le texte extrait reste disponible pour les tours suivants de la discussion. |

---

## 3. Exécution, actions sur les messages et tiroir livrable

### Sélecteur de modèle et annulation
* Choisissez un modèle autorisé dans la liste déroulante située à droite du bouton **`+`**. Seuls les modèles couverts par une clé API d'organisation ou d'équipe active sont proposés.
* Pendant la génération, cliquez sur le bouton **Arrêter** pour interrompre immédiatement l'appel.

### Actions par icônes sur les messages
* **Sur vos messages :** **Copier** le texte, ou cliquer sur **Capitaliser en Prompt** pour enregistrer votre demande en brouillon dans un espace de travail et une catégorie valides.
* **Sur les réponses de l'assistant :**
  * **Copier Markdown :** copie la réponse brute en Markdown.
  * **Copier pour Word / Outlook :** copie un contenu HTML mis en forme conservant les tableaux pour un collage direct dans Word ou Outlook.
  * **Ouvrir le tiroir Livrable :** affiche le panneau latéral lorsqu'un livrable structuré ou un fichier généré est attaché, avec téléchargement direct en `.md` ou des livrables chiffrés produits par les outils (`.docx`, `.xlsx`, `.pptx`, `.png`/`.svg`, jusqu'à `25 Mo`).
  * **Signaler un problème IA :** enregistre un signalement de conformité ou de qualité pour suivi par la gouvernance.
* **Transparence de la mémoire :** lorsqu'un `@Agent` invoqué dispose de la mémoire personnelle activée, un indicateur sous la réponse permet de cliquer sur **Inspecter** pour consulter, modifier, épingler ou supprimer vos souvenirs personnels.

---

## 4. Filtrage DLP, approbations HITL et connecteurs personnels

* **Filtrage DLP & PII :** selon la politique de sécurité effective, les données sensibles (e-mails, téléphones, IBAN, cartes bancaires, numéros de sécurité sociale ou règles personnalisées) sont masquées avant envoi au modèle ou bloquées. En cas de blocage, le texte saisi reste intact dans le compositeur pour vous permettre de le corriger.
* **Pause d'approbation humaine (HITL) :** si un `@Agent` sollicite un outil en écriture ou externe soumis à validation humaine, **Power Chat** affiche une carte de suspension avec un lien direct vers **Opérations > Exécutions > Boîte d'approbation**.
* **Invitation d'autorisation de connecteur :** si un `@Agent` utilise un connecteur OAuth individuel (SharePoint, Outlook, Google Drive ou serveur MCP) que vous n'avez pas encore lié ou dont le jeton a expiré, votre message est conservé dans le compositeur et une carte dédiée ouvre **Espace personnel > Intégrations** dans un nouvel onglet afin de vous connecter puis de relancer immédiatement.

---

## 5. Convertisseur de documents (`Outils > Convertisseur`)

![Convertisseur de documents transformant les fichiers bureautiques et PDF en Markdown propre en mémoire vive](/images/v2/fr/converter.png)

Ouvrez **Outils > Convertisseur** pour transformer des documents bureautiques en Markdown structuré (GFM) strictement en mémoire vive, sans transfert vers un service tiers.

### Formats pris en charge
`.docx` (Word), `.xlsx` (feuilles Excel converties en tableaux Markdown), `.pptx` (PowerPoint diapositive par diapositive), `.odt` (OpenDocument), `.rtf`, `.csv`, `.pdf` (texte numérique), `.md` et `.txt`.

### Procédure d'utilisation
1. Ouvrez **Outils > Convertisseur**.
2. Déposez un fichier pris en charge dans la zone prévue ou sélectionnez-le sur votre poste.
3. Contrôlez l'aperçu Markdown généré ainsi que les métriques affichées (format détecté, nombre de caractères, taille du fichier, durée d'extraction).
4. Utilisez les actions **Copier Markdown**, **Copier Word / Outlook** ou **Télécharger .md** directement depuis le navigateur.

> **Limites :** `15 Mo` maximum par fichier et `20` conversions par minute. Les fichiers PDF scannés dépourvus de couche texte numérique ne peuvent pas être extraits sans reconnaissance optique préalable et retournent un message explicite.
