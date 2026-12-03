---
title: "Configuration réseau et CORS datacenter"
description: "Listes blanches CORS strictes, extensions navigateur autorisées et contrôle SSRF des flux internes en déploiement On-Premise."
---

Ce guide détaille la configuration des règles **CORS**, de la liste blanche des extensions navigateur et des plages réseau internes autorisées en sortie lors d'un déploiement **Power Prompt Enterprise v2** en datacenter privé ou cloud souverain.

---

## 1. Vue d'ensemble

Lorsque Power Prompt fonctionne sur un nom de domaine d'entreprise (par exemple `https://powerprompt.interne.entreprise.com`), le backend Fastify valide strictement l'en-tête HTTP `Origin` des requêtes navigateur contre une liste blanche explicite afin de prévenir les attaques CSRF et accès cross-origin non autorisés, tout en protégeant les appels sortants par un filtre anti-SSRF intégré.

> **Exigence FQDN d'entreprise :** utilisez un sous-domaine privé rattaché au domaine réel de votre organisation, résolu uniquement sur le DNS interne ou via VPN (ex. `https://powerprompt.interne.entreprise.com`). Évitez les adresses IP brutes (`http://10.x.x.x`), le HTTP non chiffré et les suffixes `.local`, incompatibles avec les cookies `Secure` et rejetés comme `redirect_uri` par les fournisseurs OAuth/OIDC.

---

## 2. Emplacement de la configuration

L'ensemble des paramètres de domaine, CORS et filtrage réseau réside dans un fichier d'environnement unique :
* **Docker Compose :** `/opt/powerprompt/.env` (`chmod 600`, propriétaire `root:root`)
* **Linux natif (systemd) :** `/etc/powerprompt/backend.env` (`chmod 600`, propriétaire `root:powerprompt`)

---

## 3. Variables réseau et CORS

| Variable | Rôle | Exemple | Obligatoire |
|---|---|---|---|
| `DEPLOYMENT_TOPOLOGY` | Active la topologie réseau On-Premise pour le contrôle SSRF sortant | `ON_PREMISE` | **Oui** |
| `FRONTEND_URL` | URL HTTPS primaire de l'interface web | `https://powerprompt.interne.entreprise.com` | **Oui** |
| `API_PUBLIC_URL` / `BACKEND_URL` | URL HTTPS utilisée pour l'API et les callbacks OAuth/SSO | `https://powerprompt.interne.entreprise.com` | **Oui** |
| `ALLOWED_ORIGINS` | Liste CSV d'origines HTTPS d'entreprise additionnelles | `https://powerprompt.interne.entreprise.com,https://ia.entreprise.com` | Recommandé si multi-domaines |
| `COOKIE_SECURE` | Impose l'attribut `Secure` sur les cookies `HttpOnly` | `true` | **Oui** |
| `ALLOWED_EXTENSION_IDS` | **Liste blanche stricte** des identifiants d'extensions navigateur autorisées (`chrome-extension://<id>`) | `abcdef1234567890abcdef1234567890` | Obligatoire si l'extension navigateur est déployée |
| `CONNECTOR_ALLOWED_CIDRS` / `MCP_ALLOWED_INTERNAL_CIDRS` | Plages privées RFC 1918 autorisées en **sortie** par la protection anti-SSRF (LLM local vLLM/Ollama, serveurs MCP internes, n8n ; exige `DEPLOYMENT_TOPOLOGY=ON_PREMISE`) | `10.0.0.0/8,172.16.0.0/12,192.168.0.0/16` | Recommandé en On-Premise |

---

## 4. Comportement de sécurité en production

1. **Aucun wildcard sur les extensions navigateur :** en production, toutes les extensions navigateur sont bloquées par défaut lorsque `ALLOWED_EXTENSION_IDS` est vide. Dès que la variable est renseignée, les extensions Chromium (`Chrome`, `Edge`, `Brave`, `Vivaldi`) doivent correspondre exactement à un identifiant store listé dans `ALLOWED_EXTENSION_IDS`, tandis que les origines à UUID aléatoire par profil de Firefox (`moz-extension://<uuid>`) et Safari (`safari-web-extension://<uuid>`) sont validées sur un format UUID RFC-4122 strict.
2. **Protection anti-SSRF en sortie :** par défaut, le backend bloque tout appel sortant vers les adresses privées IPv4/IPv6 et les endpoints de métadonnées cloud (`169.254.169.254`). En déploiement On-Premise, renseignez uniquement les sous-réseaux internes hébergeant vos serveurs d'inférence locaux (`vLLM`/`Ollama`), vos serveurs MCP internes ou vos automatisations (`n8n`) dans `CONNECTOR_ALLOWED_CIDRS` et `MCP_ALLOWED_INTERNAL_CIDRS` avec `DEPLOYMENT_TOPOLOGY=ON_PREMISE`.
3. **Requêtes serveur à serveur (sans en-tête `Origin`) :** les sondes de santé (`/api/system/health`), outils de supervision et clients API serveur ne sont pas filtrés par CORS et restent soumis à l'authentification par clé API ou jeton.

---

## 5. Application des modifications

Après toute modification du fichier de configuration, redémarrez le backend :

```bash
# Déploiement Docker Compose
cd /opt/powerprompt && sudo docker compose restart backend

# Déploiement natif Linux systemd
sudo systemctl restart powerprompt-backend
sudo journalctl -u powerprompt-backend -n 25 --no-pager
```
