import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'src', 'content', 'docs');
const ASTRO_CONFIG_PATH = path.join(ROOT, 'astro.config.mjs');

function walkMarkdown(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results.sort();
}

const files = walkMarkdown(DOCS_DIR);
const enSlugs = new Set();
const frSlugs = new Set();
const errors = [];

const CHECKS = [
  {
    name: 'internal-query-route',
    regex: /\([`'"]?\/[a-z0-9/_-]+\?[a-z0-9_=&-]+[)`'"]?/gi,
    message: 'Internal UI route with query string should not appear in public docs (use menu labels instead)',
  },
  {
    name: 'dot-local-domain',
    regex: /\b[a-z0-9-]+\.local\b/gi,
    message: 'Avoid .local domains in public documentation (use a corporate subdomain example)',
  },
  {
    name: 'unsupported-code-fence',
    regex: /^```(?:env|cron)\s*$/gm,
    message: 'Use ```dotenv or ```bash instead of unsupported expressive-code fence language',
  },
  {
    name: 'private-key-material',
    regex: /-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/g,
    message: 'Private key material detected in documentation',
  },
  {
    name: 'live-api-key-pattern',
    regex: /\b(?:sk-ant-api[0-9]{2}-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/g,
    message: 'Potential live API credential pattern detected',
  },
  {
    name: 'obsolete-cloud-secret-manager',
    regex: /\bGCP_PROJECT_ID\b|GOOGLE_APPLICATION_CREDENTIALS/g,
    message: 'Obsolete cloud secret manager reference detected',
  },
  {
    name: 'internal-sql-table',
    regex: /\b(?:security_audit_events|audit_chain_anchors|erasure_replay_list|user_connector_connections|agent_memories|execution_artifacts|provider_gateway_catalog_models|provider_gateway_sync_status|data_setup_options|architect_settings|ai_model_pricing_reference|prompt_version_ai_models|tenant_tool_policies|ledger_runs|ledger_events|ledger_decisions|policy_snapshots|runtime_scheduled_triggers|enterprise_tools)\b/g,
    message: 'Internal SQL table name must not appear in public documentation',
  },
  {
    name: 'internal-backend-symbol',
    regex: /\b(?:PolicyEnforcementGateway|safeOutboundFetch|UnifiedLlmGateway|AuditChainAnchorService|VettedToolExecutorService|PromptPruningService|HumanApprovalManager|TenantBaselineProvisionerService|UnifiedFinOpsService)\b/g,
    message: 'Internal backend class or service name must not appear in public documentation',
  },
  {
    name: 'internal-dbs-infra',
    regex: /\b(?:proxmox01|proxmox02|pbs-fi|PP-UAT-DB|PP-PROD-DB)\b|\/login\?emergency=1|\b10\.(?:40|10|2)\.\d+\.\d+\b|\b192\.168\.10\.11\b/gi,
    message: 'Internal infrastructure identifier, private IP or emergency URL must not appear in public documentation',
  },
  {
    name: 'internal-wp-reference',
    regex: /\bWP-\d{2,3}[A-Z]?\b/g,
    message: 'Internal Work Package identifier must not appear in public documentation',
  },
  {
    name: 'internal-starter-pack-term',
    regex: /\bstarter\s+pack\b/gi,
    message: 'Avoid internal "Starter Pack" terminology in public user manual',
  },
  {
    name: 'internal-odoo-reference',
    regex: /\bodoo\b/gi,
    message: 'Internal ERP/billing tool ("Odoo") must not appear in public documentation',
  },
];

for (const file of files) {
  const rel = path.relative(DOCS_DIR, file).split(path.sep).join('/');
  if (rel.startsWith('fr/')) {
    frSlugs.add(rel.slice(3));
  } else {
    enSlugs.add(rel);
  }

  const raw = fs.readFileSync(file);
  if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
    errors.push(`[utf8-bom] ${rel}: file contains UTF-8 BOM`);
  }

  const text = raw.toString('utf8');
  if (text.includes('\u2014')) {
    errors.push(`[em-dash] ${rel}: contains forbidden em-dash (U+2014)`);
  }

  if (!text.startsWith('---\n') && !text.startsWith('---\r\n')) {
    errors.push(`[frontmatter] ${rel}: missing YAML frontmatter`);
  } else {
    const endIdx = text.indexOf('\n---', 3);
    const fm = endIdx > 0 ? text.slice(0, endIdx) : '';
    if (!/^title:\s*.+/m.test(fm) || !/^description:\s*.+/m.test(fm)) {
      errors.push(`[frontmatter] ${rel}: frontmatter must define both title and description`);
    }
  }

  for (const check of CHECKS) {
    check.regex.lastIndex = 0;
    const match = check.regex.exec(text);
    if (match) {
      errors.push(`[${check.name}] ${rel}: "${match[0]}" (${check.message})`);
    }
  }
}

const allKnownRoutes = new Set(['/', '/fr/']);
for (const slug of enSlugs) {
  const clean = slug.replace(/\.md$/, '');
  allKnownRoutes.add(clean === 'index' ? '/' : `/${clean}/`);
}
for (const slug of frSlugs) {
  const clean = slug.replace(/\.md$/, '');
  allKnownRoutes.add(clean === 'index' ? '/fr/' : `/fr/${clean}/`);
}

const PUBLIC_DIR = path.join(ROOT, 'public');

for (const file of files) {
  const rel = path.relative(DOCS_DIR, file).split(path.sep).join('/');
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/!\[[^\]]*\]\((\/images\/[^)\s]+)\)/g)) {
    const imgWebPath = match[1];
    const resolved = path.resolve(PUBLIC_DIR, `.${imgWebPath}`);
    if (!resolved.startsWith(path.join(PUBLIC_DIR, 'images')) || !fs.existsSync(resolved) || fs.statSync(resolved).size === 0) {
      errors.push(`[broken-local-image] ${rel}: image "${imgWebPath}" does not exist or is empty in public/images/`);
    }
  }
  for (const match of text.matchAll(/\]\((\/[a-zA-Z0-9/_-]+)(?:#[^)]+)?\)/g)) {
    const rawTarget = match[1];
    if (rawTarget.startsWith('/images/')) continue;
    const normalized = rawTarget.endsWith('/') ? rawTarget : `${rawTarget}/`;
    if (!allKnownRoutes.has(normalized)) {
      errors.push(`[broken-internal-link] ${rel}: target "${rawTarget}" does not match any documentation page`);
    }
  }
}

for (const slug of enSlugs) {
  if (!frSlugs.has(slug)) {
    errors.push(`[i18n-parity] missing FR counterpart for ${slug}`);
  }
}
for (const slug of frSlugs) {
  if (!enSlugs.has(slug)) {
    errors.push(`[i18n-parity] missing EN counterpart for fr/${slug}`);
  }
}

if (fs.existsSync(ASTRO_CONFIG_PATH)) {
  const astroCfg = fs.readFileSync(ASTRO_CONFIG_PATH, 'utf8');
  const sidebarSlugs = new Set();
  for (const match of astroCfg.matchAll(/slug:\s*['"]([^'"]+)['"]/g)) {
    const slugFile = `${match[1]}.md`;
    sidebarSlugs.add(slugFile);
    if (!enSlugs.has(slugFile)) {
      errors.push(`[sidebar-integrity] astro.config.mjs references missing EN page: ${slugFile}`);
    }
    if (!frSlugs.has(slugFile)) {
      errors.push(`[sidebar-integrity] astro.config.mjs references missing FR page: fr/${slugFile}`);
    }
  }
  for (const slug of enSlugs) {
    if (slug !== 'index.md' && !sidebarSlugs.has(slug)) {
      errors.push(`[sidebar-integrity] orphan EN page not declared in astro.config.mjs sidebar: ${slug}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`check:docs FAILED with ${errors.length} issue(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `check:docs PASSED (${files.length} pages: ${enSlugs.size} EN / ${frSlugs.size} FR, 0 BOM, 0 U+2014, 0 hygiene or sidebar issues).`
);
