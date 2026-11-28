import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://doc.powerprompt.eu',
  integrations: [
    starlight({
      title: 'Power Prompt Documentation',
      logo: {
        src: './src/assets/logo-icon.png',
        replacesTitle: false,
      },
      favicon: '/favicon.png',
      credits: false,
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:site_name',
            content: 'Power Prompt Documentation',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://doc.powerprompt.eu/apple-touch-icon.png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#6366f1',
          },
        },
        {
          tag: 'script',
          content: `
            document.addEventListener('DOMContentLoaded', () => {
              if (document.documentElement.lang && document.documentElement.lang.startsWith('fr')) {
                document.querySelectorAll('a[href="https://powerprompt.eu/"]').forEach(el => {
                  el.href = 'https://powerprompt.eu/fr';
                });
              }
            });
          `,
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English (UK)',
          lang: 'en-GB',
        },
        fr: {
          label: 'Français',
          lang: 'fr',
        },
      },
      social: {
        github: 'https://github.com/DBS-LU/powerprompt-docs',
        linkedin: 'https://www.linkedin.com/company/power-prompt/home',
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Getting Started',
          translations: {
            fr: 'Démarrage rapide',
          },
          items: [
            { label: 'Platform Overview', translations: { fr: 'Vue d’ensemble' }, slug: 'getting-started/overview' },
            { label: 'Which Component to Use?', translations: { fr: 'Quel composant choisir ?' }, slug: 'getting-started/choosing-the-right-component' },
            { label: 'Roles & Access Rights', translations: { fr: 'Rôles & droits d’accès' }, slug: 'getting-started/roles' },
            { label: 'Team & Enterprise Onboarding', translations: { fr: 'Embarquement Team & Enterprise' }, slug: 'getting-started/onboarding-team' },
            { label: 'PRO Plan & Personal Space', translations: { fr: 'Offre PRO & Espace personnel' }, slug: 'getting-started/personal-account' },
            { label: 'Account Login & Security', translations: { fr: 'Connexion & sécurité du compte' }, slug: 'getting-started/account-security' },
          ],
        },
        {
          label: '1. User Guide',
          translations: {
            fr: '1. Guide Utilisateur',
          },
          items: [
            { label: 'Power Chat & Converter', translations: { fr: 'Power Chat & Convertisseur' }, slug: 'user-guide/power-chat' },
            { label: 'Builder: Prompt & Skill Architect', translations: { fr: 'Builder : Prompt & Skill Architect' }, slug: 'user-guide/prompt-lab' },
            { label: 'Creating & Managing Prompts', translations: { fr: 'Création & gestion des prompts' }, slug: 'user-guide/creating-prompts' },
            { label: 'Library, Categories & Tags', translations: { fr: 'Bibliothèque, catégories & tags' }, slug: 'user-guide/categories-and-library' },
            { label: 'Dynamic Variables in Prompts', translations: { fr: 'Variables dynamiques dans vos prompts' }, slug: 'user-guide/templates-and-variables' },
            { label: 'Prompt Templates & Import', translations: { fr: 'Modèles de prompts & import' }, slug: 'user-guide/template-catalog' },
            { label: 'Skills & Portable Packages', translations: { fr: 'Compétences (Skills) & packages' }, slug: 'user-guide/skills' },
            { label: 'AI Agents & Personal Memory', translations: { fr: 'Agents IA & mémoire personnelle' }, slug: 'user-guide/agents' },
            { label: 'Knowledge Bases & RAG Lab', translations: { fr: 'Bases de connaissances & RAG' }, slug: 'user-guide/knowledge' },
            { label: 'BPMN 2.0 Processes & Runs', translations: { fr: 'Processus BPMN 2.0 & exécutions' }, slug: 'user-guide/processes' },
            { label: 'Versioning & Auto-Draft', translations: { fr: 'Versionnement & brouillon auto' }, slug: 'user-guide/versioning-and-history' },
            { label: 'Testing & Multi-Model Evaluation', translations: { fr: 'Test & évaluation multi-modèles' }, slug: 'user-guide/testing-and-evaluation' },
            { label: 'Collaboration & Comments', translations: { fr: 'Collaboration & commentaires' }, slug: 'user-guide/collaboration-and-comments' },
            { label: 'Personal Integrations (OAuth)', translations: { fr: 'Intégrations personnelles (OAuth)' }, slug: 'user-guide/personal-integrations' },
            { label: 'Extensions & Microsoft 365', translations: { fr: 'Extensions & Microsoft 365' }, slug: 'user-guide/browser-extension' },
          ],
        },
        {
          label: '2. Manager Guide',
          translations: {
            fr: '2. Guide Manager',
          },
          items: [
            { label: 'Organisation & Team Hierarchy', translations: { fr: 'Organisation & équipes' }, slug: 'manager-guide/organization-and-teams' },
            { label: 'User Directory & Permissions', translations: { fr: 'Utilisateurs & gestion des accès' }, slug: 'manager-guide/users-management' },
            { label: 'Workspace Management', translations: { fr: 'Gestion des espaces de travail' }, slug: 'manager-guide/workspaces-management' },
            { label: 'AI Keys & Providers (BYOK)', translations: { fr: 'Clés IA & fournisseurs (BYOK)' }, slug: 'manager-guide/team-api-keys' },
            { label: 'Connectors: M365, Google Drive & MCP', translations: { fr: 'Connecteurs : M365, Google Drive & MCP' }, slug: 'manager-guide/connectors' },
            { label: 'AI Governance, Policies & DLP', translations: { fr: 'Gouvernance IA, politiques & DLP' }, slug: 'manager-guide/governance-and-policies' },
            { label: 'Execution Center & HITL', translations: { fr: 'Centre d’exécution & approbations HITL' }, slug: 'manager-guide/executions-and-approvals' },
            { label: 'Usage, FinOps & Quotas', translations: { fr: 'Utilisation, FinOps & quotas' }, slug: 'manager-guide/cost-tracking' },
            { label: 'AI Strategy, ROI & Value Model', translations: { fr: 'Stratégie IA, ROI & modèle de valeur' }, slug: 'manager-guide/ai-strategy' },
          ],
        },
        {
          label: '3. Administrator Guide',
          translations: {
            fr: '3. Guide Administrateur',
          },
          items: [
            { label: 'Platform Administration', translations: { fr: 'Administration de la plateforme' }, slug: 'admin-guide/platform-governance' },
            { label: 'Enterprise Identity, SSO & SCIM', translations: { fr: 'Identité d’entreprise, SSO & SCIM' }, slug: 'admin-guide/identity-and-sso' },
            { label: 'System Keys, Models & Gateways', translations: { fr: 'Clés système, modèles & passerelles' }, slug: 'admin-guide/system-api-keys' },
            { label: 'Authorised AI Models', translations: { fr: 'Modèles IA autorisés' }, slug: 'admin-guide/authorized-ai-models' },
            { label: 'RBAC Roles & Permissions Matrix', translations: { fr: 'Matrice des rôles & permissions RBAC' }, slug: 'admin-guide/rbac-matrix' },
            { label: 'Security, Audit & Compliance', translations: { fr: 'Sécurité, audit & conformité' }, slug: 'admin-guide/security-compliance' },
          ],
        },
        {
          label: '4. IT & Infrastructure Guide',
          translations: {
            fr: '4. Guide IT & Infrastructure',
          },
          items: [
            { label: 'System Architecture Overview', translations: { fr: 'Architecture système générale' }, slug: 'architecture/system-overview' },
            { label: 'On-Premise Deployment Guide', translations: { fr: 'Guide de déploiement On-Premise' }, slug: 'installation/on-premise' },
            { label: 'On-Premise Keys & Secrets', translations: { fr: 'Clés et secrets On-Premise' }, slug: 'installation/secrets-management' },
            { label: 'Datacenter CORS & Network', translations: { fr: 'Réseau et CORS Datacenter' }, slug: 'installation/datacenter-cors' },
            { label: 'Platform Integration API', translations: { fr: 'API d’intégration & automatisation' }, slug: 'api/platform-core-api' },
          ],
        },
        {
          label: 'Best Practices & Reference',
          translations: {
            fr: 'Bonnes pratiques & Références',
          },
          items: [
            { label: 'Best Practices & AI Governance', translations: { fr: 'Bonnes pratiques & méthodologie IA' }, slug: 'references/best-practices' },
            { label: 'Troubleshooting & Common Messages', translations: { fr: 'Dépannage et messages fréquents' }, slug: 'references/troubleshooting' },
            { label: 'Glossary & Checklists', translations: { fr: 'Glossaire & checklists de démarrage' }, slug: 'references/glossary-and-checklist' },
          ],
        },
        {
          label: 'Power Prompt Links',
          translations: {
            fr: 'Liens utiles',
          },
          items: [
            {
              label: 'Official Website',
              translations: { fr: 'Site officiel' },
              link: 'https://powerprompt.eu/',
              attrs: { target: '_blank', rel: 'noopener noreferrer' },
            },
            {
              label: 'Web Application',
              translations: { fr: 'Application Web' },
              link: 'https://app.powerprompt.eu',
              attrs: { target: '_blank', rel: 'noopener noreferrer' },
            },
          ],
        },
      ],
    }),
  ],
});
