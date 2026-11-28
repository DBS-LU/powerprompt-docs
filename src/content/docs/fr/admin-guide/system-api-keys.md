---
title: "Clés système, modèles et passerelles fournisseurs"
description: "Configurer les passerelles fournisseurs, les clés API système chiffrées et les modèles système avec modèles de repli isolés dans Administration > Configuration."
---

Power Prompt sépare strictement les **identifiants d'infrastructure et modèles système** (administrés de façon centralisée dans **Administration > Configuration**) des **clés fournisseurs clients et modèles utilisateurs autorisés** (clés BYOK d'organisation/équipe dans **Opérations > Organisation > Clés API** et liste blanche dans **Administration > Modèles IA**).

---

## 1. Architecture de gouvernance des modèles en quatre étapes

```mermaid
flowchart LR
    GW["1. Passerelles fournisseurs\n(Endpoints cloud et locaux)"] --> SYSKEY["2. Clés API système\n(Secrets plateforme chiffrés)"]
    SYSKEY --> SYSMOD["3. Modèles système\n(Builder, Studio et découverte)"]
    GW --> USRMOD["4. Modèles autorisés\n(Liste blanche BYOK clients)"]
```

1. **Passerelles fournisseurs (`Administration > Configuration > Passerelles fournisseurs`) :** Déclaration des fournisseurs IA cloud et passerelles privées/locales (`Ollama`, `vLLM`, `LiteLLM`, proxys d'entreprise).
2. **Clés API système (`Administration > Configuration > Clés API système`) :** Enregistrement chiffré des clés plateforme alimentant les moteurs internes.
3. **Modèles système (`Administration > Configuration > Modèles système`) :** Déclaration et gouvernance des modèles réservés aux moteurs internes, avec modèles de repli isolés.
4. **Modèles utilisateurs autorisés (`Administration > Modèles IA`) :** Liste blanche des modèles utilisables par les équipes clients sur leurs propres clés BYOK (voir [Modèles IA autorisés](/fr/admin-guide/authorized-ai-models/)).

> **Important :** **Isolation stricte par portée :** Les Modèles système et les Modèles utilisateurs autorisés constituent des enregistrements strictement séparés. Un même modèle de fondation peut exister dans les deux portées de façon indépendante sans partager d'état de santé, d'interrupteur d'activation ni de chaîne de repli.

---

## 2. Étape 1 : passerelles fournisseurs (`Configuration > Passerelles fournisseurs`)

Déclarez et testez les points de terminaison IA sortants disponibles sur l'instance :
* **Barre d'outils :** Recherche, **Type** (`Cloud`, `Local`), **Statut** (`Actif`, `Inactif`) et **+ Ajouter une passerelle**.
* **Protocoles pris en charge :** **OpenAI Compatible** (OpenAI, OpenRouter, Ollama, vLLM, LiteLLM), **Anthropic Messages**, **Google Gemini**, **Azure OpenAI** et **AWS Bedrock**.
* **Colonnes et actions du tableau :** `Nom`, `Type`, `Protocole`, `URL de base`, `Statut` et `Actions` :
  * **Tester la connexion :** Vérifie la joignabilité de l'URL configurée.
  * **Activer / Désactiver :** La désactivation est bloquée tant qu'une clé API active dépend de cette passerelle.
  * **Éditer / Supprimer :** Disponibles sur les passerelles personnalisées et locales (les passerelles système intégrées sont protégées contre la suppression).
* **Garde-fous sécurité :** Les URLs personnalisées passent un contrôle anti-SSRF (respectant les réseaux privés autorisés en On-Premise), les en-têtes HTTP personnalisés filtrent les en-têtes réservés et les en-têtes d'authentification fournisseur sont toujours appliqués en dernier.

---

## 3. Étape 2 : clés API système (`Configuration > Clés API système`)

Les **Clés API système** alimentent les services intégrés de la plateforme sans consommer les clés BYOK clients ni les quotas FinOps des équipes :
* **Outils > Builder :** **Architecte de prompt**, **Optimisation de prompt** et **Architecte de compétence**.
* **Déduction de contrats de compétences :** Proposition assistée des entrées et livrables structurés d'une Compétence.
* **Centre de traduction :** Fonctions d'assistance à la traduction d'interface.
* **Recherche Web On-Premise :** Clé moteur sous-jacente pour la capacité native Recherche Web.

### Contrôles opérationnels
* **Chiffrement au repos (fail-closed) :** Les clés système sont stockées chiffrées et ne sont jamais renvoyées en clair au navigateur. Toute erreur de déchiffrement bloque l'appel sans jamais se rabattre sur une clé client.
* **Test de connectivité et journal de rotation :** Testez la connectivité et la latence directement depuis le tableau ; chaque création ou rotation est consignée dans le journal d'audit des identifiants système. Une rotation tous les 90 jours est recommandée.

---

## 4. Étape 3 : modèles système et repli isolé (`Configuration > Modèles système`)

Déclarez et administrez les modèles dédiés aux moteurs internes (sélectionnés ensuite dans **Administration > Prompt Studio > Paramètres** comme **Modèle système principal** et **Modèle système de repli**).

### Tableau des modèles système (8 colonnes)
Chaque ligne présente **Modèle**, **Fournisseur**, **Modèle de repli**, **ID Modèle**, **Entrée / 1M**, **Sortie / 1M** (en `€ EUR`), **Statut** et **Actions** :
* **Activer / Désactiver :** Active ou désactive le modèle système indépendamment des modèles utilisateurs.
* **Éditer :** Modifie les propriétés d'affichage, les tarifs manuels en `€ EUR`, le **Niveau de capacité** (`High Reasoning`, `Standard`, `Fast Ingestion`) et le **Modèle de repli**.
* **Sonde de santé :** Exécute une vérification directe de disponibilité mettant à jour l'état de santé système (compatible avec les API cloud et les passerelles locales).
* **Supprimer :** Supprime le modèle et nettoie automatiquement les références de repli entrantes qui pointaient vers lui.

### Règles de modèle de repli et verrou d'identité
* **Sélecteur de repli isolé par portée :** Un Modèle système peut uniquement désigner un autre **Modèle système** actif, non archivé et non retiré comme **Modèle de repli** (bascule niveau 1). Les renvois inter-portées (vers un modèle utilisateur), les auto-références et les boucles de repli (contrôlées jusqu'à une profondeur de 5) sont rejetés (`HTTP 400`).
* **Bascule automatique niveau 2 :** Si le modèle principal et son modèle de repli désigné sont tous deux indisponibles, Power Prompt bascule automatiquement vers un modèle système actif et sain du même **Niveau de capacité** (`High Reasoning`, `Standard` ou `Fast Ingestion`).
* **Verrou d'identité du modèle :** Dès qu'un Modèle système est référencé en production, son **Fournisseur** et son **ID Modèle** technique sont verrouillés (`HTTP 409`) pour préserver la traçabilité d'audit, tandis que ses tarifs, son niveau de capacité et son modèle de repli restent modifiables.
