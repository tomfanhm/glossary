import fs from 'node:fs';
import path from 'node:path';
import {
  DATA_DIR,
  DOMAINS,
  LANGUAGES,
  LANGUAGE_LABELS,
  ROOT_DIR,
  VAULT_DIR,
  buildTermIndex,
  loadGlossaryFiles,
  sanitizeFilename,
  yamlString,
} from './lib/glossary.mjs';

function writeUtf8(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const normalized = content.replace(/\r\n/g, '\n');
  fs.writeFileSync(filePath, normalized, 'utf8');
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function renderAtomicNote(termEntry, termMap) {
  const tags = unique([termEntry.domain, termEntry.topic, ...(termEntry.tags ?? [])]);
  const aliases = unique([
    termEntry.term,
    ...LANGUAGES.map((lang) => termEntry.translations[lang].name),
  ]);

  const frontmatter = [
    '---',
    `id: ${termEntry.id}`,
    `domain: ${termEntry.domain}`,
    `topic: ${termEntry.topic}`,
    'tags:',
    ...tags.map((tag) => `  - ${tag}`),
    'aliases:',
    ...aliases.map((alias) => `  - ${yamlString(alias)}`),
    '---',
  ].join('\n');

  const lines = [frontmatter, '', `# ${termEntry.term}`, ''];

  if (termEntry.diagram?.trim()) {
    lines.push('```mermaid');
    lines.push(termEntry.diagram.trim());
    lines.push('```', '');
  }

  if (termEntry.image?.trim()) {
    const normalizedImage = termEntry.image.trim().replace(/\\/g, '/').replace(/^\/+/, '');
    lines.push(`![${termEntry.term}](../${normalizedImage})`, '');
  }

  for (const lang of LANGUAGES) {
    const tr = termEntry.translations[lang];
    const langLabel = LANGUAGE_LABELS[lang];
    const sectionHeader =
      tr.name.toLowerCase() === termEntry.term.toLowerCase()
        ? `## ${langLabel}`
        : `## ${langLabel} — ${tr.name}`;

    lines.push(sectionHeader, '');
    lines.push(tr.summary, '');
    lines.push('```text');
    lines.push(tr.prompt_example);
    lines.push('```', '');
  }

  if (termEntry.related?.length) {
    const wikilinks = termEntry.related
      .map((relId) => termMap.get(relId))
      .filter(Boolean)
      .map((target) => `- [[${sanitizeFilename(target.term)}]]`);

    if (wikilinks.length > 0) {
      lines.push('## Related', '', ...wikilinks, '');
    }
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function renderVaultHome(files) {
  const byDomain = new Map();
  for (const file of files) {
    const { domain, terms } = file.data;
    if (!byDomain.has(domain)) byDomain.set(domain, []);
    byDomain.get(domain).push(...terms);
  }

  const lines = [
    '---',
    'title: "Glossary Home"',
    'tags:',
    '  - moc',
    '  - glossary',
    '---',
    '',
    '# Technical Glossary Vault',
    '',
    'Use Quick Switcher (`Cmd+O` / `Ctrl+O`) to search any term in **English**, **繁體中文**, or **日本語**.',
    '',
  ];

  for (const domain of DOMAINS) {
    const terms = byDomain.get(domain.id) ?? [];
    if (terms.length === 0) continue;
    lines.push(`## ${domain.title.en} (\`${domain.id}\`)`, '');
    for (const term of terms) {
      const noteName = sanitizeFilename(term.term);
      lines.push(
        `- [[${noteName}]] — ${term.translations['zh-Hant'].name} / ${term.translations.ja.name}`
      );
    }
    lines.push('');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function buildObsidianVault() {
  const files = loadGlossaryFiles(DATA_DIR);
  const termMap = buildTermIndex(files);

  fs.rmSync(VAULT_DIR, { recursive: true, force: true });
  fs.mkdirSync(VAULT_DIR, { recursive: true });

  const hasImages = [...termMap.values()].some((t) => Boolean(t.image?.trim()));
  if (hasImages) {
    const srcDiagramsDir = path.join(ROOT_DIR, 'assets', 'diagrams');
    const destDiagramsDir = path.join(VAULT_DIR, 'assets', 'diagrams');
    if (fs.existsSync(srcDiagramsDir)) {
      fs.cpSync(srcDiagramsDir, destDiagramsDir, { recursive: true });
    }
  }

  let noteCount = 0;

  for (const termEntry of termMap.values()) {
    const filename = `${sanitizeFilename(termEntry.term)}.md`;
    const outPath = path.join(VAULT_DIR, termEntry.domain, filename);
    writeUtf8(outPath, renderAtomicNote(termEntry, termMap));
    noteCount += 1;
  }

  writeUtf8(path.join(VAULT_DIR, 'Home.md'), renderVaultHome(files));

  console.log(
    `Obsidian vault build complete: generated ${noteCount} atomic note(s) + Home.md under vault/.`
  );
}

buildObsidianVault();
