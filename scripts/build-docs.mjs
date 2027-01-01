import fs from 'node:fs';
import path from 'node:path';
import {
  DATA_DIR,
  DOCS_DIR,
  DOMAINS,
  DOMAIN_MAP,
  LANGUAGES,
  LANGUAGE_LABELS,
  ROOT_DIR,
  buildTermIndex,
  formatTermHeading,
  githubSlug,
  loadGlossaryFiles,
  yamlString,
} from './lib/glossary.mjs';

const UI_STRINGS = {
  en: {
    glossaryTitle: 'Technical Glossary for AI-Assisted Development',
    glossarySubtitle:
      'Concise, high-leverage technical terms, plain one-sentence explanations, and ready-to-use AI coding agent prompts.',
    backToIndex: '← Back to Glossary Index',
    domainsHeading: 'Domains',
    domainCol: 'Domain',
    focusCol: 'Focus',
    topicsCol: 'Topics',
    planned: 'Planned',
    termsHeading: 'Terms on This Page',
    promptExample: 'Prompt Example',
    relatedTerms: 'Related Terms',
    tagsLabel: 'Tags',
    allTermsHeading: 'All Terms',
    termCount: (n) => `${n} terms`,
  },
  'zh-Hant': {
    glossaryTitle: 'AI 輔助開發技術詞彙表',
    glossarySubtitle:
      '精簡、高槓桿的技術術語、一句話白話解釋，以及可直接貼給 AI 程式代理使用的提示詞範例。',
    backToIndex: '← 返回詞彙表索引',
    domainsHeading: '技術領域',
    domainCol: '領域',
    focusCol: '涵蓋重點',
    topicsCol: '主題清單',
    planned: '規劃中',
    termsHeading: '本頁術語',
    promptExample: 'Prompt 範例',
    relatedTerms: '相關術語',
    tagsLabel: '標籤',
    allTermsHeading: '全部術語索引',
    termCount: (n) => `${n} 個術語`,
  },
  ja: {
    glossaryTitle: 'AI開発向け 技術用語集',
    glossarySubtitle:
      'AIコーディングエージェントと開発を進めるための、簡潔で高レバレッジな技術用語・わかりやすい解説・実践プロンプト例。',
    backToIndex: '← 用語集インデックスへ戻る',
    domainsHeading: 'ドメイン一覧',
    domainCol: 'ドメイン',
    focusCol: '対象領域',
    topicsCol: 'トピック',
    planned: '予定',
    termsHeading: 'このページの用語',
    promptExample: 'プロンプト例',
    relatedTerms: '関連用語',
    tagsLabel: 'タグ',
    allTermsHeading: '全用語インデックス',
    termCount: (n) => `${n}語`,
  },
};

function writeUtf8(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const normalized = content.replace(/\r\n/g, '\n');
  fs.writeFileSync(filePath, normalized, 'utf8');
}

function buildLanguageSwitcher(currentLang, linkBuilder) {
  return LANGUAGES.map((lang) => {
    const label = LANGUAGE_LABELS[lang];
    if (lang === currentLang) {
      return `**${label}**`;
    }
    return `[${label}](${linkBuilder(lang)})`;
  }).join(' | ');
}

function renderTopicPage(file, lang, termMap) {
  const ui = UI_STRINGS[lang];
  const { domain, topic, title, description, terms } = file.data;
  const domainInfo = DOMAIN_MAP.get(domain);
  const localizedTitle = title[lang];
  const localizedDesc = description[lang];

  const langSwitcher = buildLanguageSwitcher(
    lang,
    (otherLang) => `../../${otherLang}/${domain}/${topic}.md`
  );

  const frontmatter = [
    '---',
    `title: ${yamlString(localizedTitle)}`,
    `domain: ${domain}`,
    `topic: ${topic}`,
    `lang: ${lang}`,
    'tags:',
    `  - ${domain}`,
    `  - ${topic}`,
    '---',
  ].join('\n');

  const lines = [
    frontmatter,
    '',
    `[${ui.backToIndex}](../README.md) · ${langSwitcher}`,
    '',
    `# ${localizedTitle}`,
    '',
    `> **${domainInfo.title[lang]}** — ${localizedDesc}`,
    '',
    `## ${ui.termsHeading}`,
    '',
  ];

  for (const term of terms) {
    const heading = formatTermHeading(term, lang);
    const slug = githubSlug(heading);
    lines.push(`- [${heading}](#${slug})`);
  }

  lines.push('');

  for (const term of terms) {
    const tr = term.translations[lang];
    const heading = formatTermHeading(term, lang);

    lines.push('---', '');
    lines.push(`## ${heading}`, '');
    lines.push(tr.summary, '');

    if (term.diagram?.trim()) {
      lines.push('```mermaid');
      lines.push(term.diagram.trim());
      lines.push('```', '');
    }

    if (term.image?.trim()) {
      const normalizedImage = term.image.trim().replace(/\\/g, '/').replace(/^\/+/, '');
      lines.push(`![${term.term}](../../../${normalizedImage})`, '');
    }

    lines.push(`**${ui.promptExample}:**`, '');
    lines.push('```text');
    lines.push(tr.prompt_example);
    lines.push('```', '');

    if (term.tags?.length) {
      const formattedTags = term.tags.map((t) => `\`${t}\``).join(' ');
      lines.push(`**${ui.tagsLabel}:** ${formattedTags}`, '');
    }

    if (term.related?.length) {
      const relatedLinks = term.related
        .map((relId) => {
          const target = termMap.get(relId);
          if (!target) return null;
          const targetHeading = formatTermHeading(target, lang);
          const targetSlug = githubSlug(targetHeading);
          const relPath =
            target.domain === domain
              ? `./${target.topic}.md`
              : `../${target.domain}/${target.topic}.md`;
          return `[${target.translations[lang].name}](${relPath}#${targetSlug})`;
        })
        .filter(Boolean);

      if (relatedLinks.length > 0) {
        lines.push(`**${ui.relatedTerms}:** ${relatedLinks.join(' · ')}`, '');
      }
    }
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function renderLangIndex(lang, filesByDomain) {
  const ui = UI_STRINGS[lang];
  const langSwitcher = buildLanguageSwitcher(
    lang,
    (otherLang) => `../${otherLang}/README.md`
  );

  const lines = [
    '---',
    `title: ${yamlString(ui.glossaryTitle)}`,
    `lang: ${lang}`,
    '---',
    '',
    langSwitcher,
    '',
    `# ${ui.glossaryTitle}`,
    '',
    ui.glossarySubtitle,
    '',
    `## ${ui.domainsHeading}`,
    '',
    `| ${ui.domainCol} | ${ui.focusCol} | ${ui.topicsCol} |`,
    '| --- | --- | --- |',
  ];

  for (const domain of DOMAINS) {
    const domainFiles = filesByDomain.get(domain.id) ?? [];
    const topicCell =
      domainFiles.length > 0
        ? domainFiles
            .map(
              (f) =>
                `[${f.data.title[lang]}](./${domain.id}/${f.data.topic}.md) (${ui.termCount(f.data.terms.length)})`
            )
            .join('<br>')
        : `_${ui.planned}_`;

    lines.push(
      `| **${domain.title[lang]}** (\`${domain.id}\`) | ${domain.description[lang]} | ${topicCell} |`
    );
  }

  lines.push('', `## ${ui.allTermsHeading}`, '');

  for (const domain of DOMAINS) {
    const domainFiles = filesByDomain.get(domain.id) ?? [];
    if (domainFiles.length === 0) continue;

    lines.push(`### ${domain.title[lang]}`, '');
    for (const file of domainFiles) {
      for (const term of file.data.terms) {
        const heading = formatTermHeading(term, lang);
        const slug = githubSlug(heading);
        lines.push(
          `- [${heading}](./${domain.id}/${file.data.topic}.md#${slug}) — ${term.translations[lang].summary}`
        );
      }
    }
    lines.push('');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function renderRootReadme(filesByDomain, totalTerms) {
  const langLinks = LANGUAGES.map(
    (lang) => `[${LANGUAGE_LABELS[lang]}](./docs/${lang}/README.md)`
  ).join(' | ');

  const lines = [
    '# Technical Glossary for AI-Assisted Development',
    '',
    langLinks,
    '',
    'A multi-language, multi-domain technical glossary designed to help developers build complete software projects from start to finish with AI coding agents. Every entry pairs a **concise one-sentence explanation** with a **ready-to-use prompt example**, compiled from a single YAML source of truth (`data/`) for both **GitHub** and **Obsidian**.',
    '',
    `Currently tracking **${totalTerms} high-leverage terms** across **${LANGUAGES.length} languages** (\`en\`, \`zh-Hant\`, \`ja\`).`,
    '',
    '## 8-Domain Roadmap (v1.0)',
    '',
    '| Domain | Scope | Status |',
    '| --- | --- | --- |',
  ];

  for (const domain of DOMAINS) {
    const domainFiles = filesByDomain.get(domain.id) ?? [];
    const statusCell =
      domainFiles.length > 0
        ? domainFiles
            .map(
              (f) =>
                `[${f.data.title.en}](./docs/en/${domain.id}/${f.data.topic}.md) (${f.data.terms.length})`
            )
            .join(', ')
        : '_Planned_';
    lines.push(
      `| \`${domain.id}\` | ${domain.description.en} | ${statusCell} |`
    );
  }

  lines.push(
    '',
    '## Using with Obsidian',
    '',
    'This repository supports two Obsidian workflows:',
    '',
    '1. **Lightweight Mode (zero build step):** Open the `docs/` folder (or a single language folder like `docs/en/`) directly as an Obsidian vault. Every generated topic page includes YAML frontmatter (`title`, `domain`, `topic`, `lang`, `tags`) and standard relative Markdown links that work identically on GitHub and in Obsidian.',
    '2. **Atomic Vault Mode (Graph View & multi-language quick switcher):** Run `npm run build:obsidian` to generate an atomic-note vault under `vault/` (one note per term with `aliases` in English, Traditional Chinese, and Japanese for `Cmd+O` / `Ctrl+O` search, plus `[[wikilinks]]` for Graph View and Backlinks). Open `vault/` in Obsidian.',
    '',
    '## Repository Structure',
    '',
    '```text',
    'data/<domain>/<topic>.yaml   # Single source of truth (edit here)',
    'schemas/glossary.schema.json # JSON Schema (Draft 2020-12) for validation',
    'scripts/validate.mjs         # Validates schema, IDs, translations, and related links',
    'scripts/build-docs.mjs       # Compiles data/ -> docs/<lang>/ and root README.md',
    'scripts/build-obsidian.mjs   # Compiles data/ -> vault/ (gitignored atomic notes)',
    'docs/<lang>/<domain>/        # Generated GitHub + Obsidian-compatible Markdown docs',
    '```',
    '',
    '## Contributing',
    '',
    '1. Add or edit terms in `data/<domain>/<topic>.yaml` (never edit generated files in `docs/` directly).',
    '2. Include complete `en`, `zh-Hant`, and `ja` translations (`name`, `summary`, `prompt_example`).',
    '3. Validate and rebuild documentation before opening a pull request:',
    '',
    '```bash',
    'npm install',
    'npm run validate',
    'npm run build',
    '```',
    '',
    '4. Optionally generate the local Obsidian atomic vault:',
    '',
    '```bash',
    'npm run build:obsidian',
    '```',
    ''
  );

  return lines.join('\n');
}

function buildDocs() {
  const files = loadGlossaryFiles(DATA_DIR);
  const termMap = buildTermIndex(files);

  const filesByDomain = new Map();
  for (const file of files) {
    const domain = file.data.domain;
    if (!filesByDomain.has(domain)) {
      filesByDomain.set(domain, []);
    }
    filesByDomain.get(domain).push(file);
  }

  // Clean docs/ before regenerating
  fs.rmSync(DOCS_DIR, { recursive: true, force: true });
  fs.mkdirSync(DOCS_DIR, { recursive: true });

  let generatedPages = 0;

  for (const lang of LANGUAGES) {
    const langIndexPath = path.join(DOCS_DIR, lang, 'README.md');
    writeUtf8(langIndexPath, renderLangIndex(lang, filesByDomain));
    generatedPages += 1;

    for (const file of files) {
      const { domain, topic } = file.data;
      const outPath = path.join(DOCS_DIR, lang, domain, `${topic}.md`);
      writeUtf8(outPath, renderTopicPage(file, lang, termMap));
      generatedPages += 1;
    }
  }

  const rootReadmePath = path.join(ROOT_DIR, 'README.md');
  writeUtf8(rootReadmePath, renderRootReadme(filesByDomain, termMap.size));

  console.log(
    `Docs build complete: generated ${generatedPages} file(s) under docs/ and updated README.md.`
  );
}

buildDocs();
