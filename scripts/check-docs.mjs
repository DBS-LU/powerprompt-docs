import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'src', 'content', 'docs');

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

if (errors.length > 0) {
  console.error(`check:docs FAILED with ${errors.length} issue(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `check:docs PASSED (${files.length} pages: ${enSlugs.size} EN / ${frSlugs.size} FR, 0 BOM, 0 U+2014, 0 hygiene issues).`
);
