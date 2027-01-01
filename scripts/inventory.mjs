import {
  DATA_DIR,
  DOMAINS,
  loadGlossaryFiles,
} from './lib/glossary.mjs';

function plural(count, singular, pluralForm = `${singular}s`) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

function runInventory() {
  const domainFilter = process.argv[2]?.trim();

  let files;
  try {
    files = loadGlossaryFiles(DATA_DIR);
  } catch (err) {
    console.error(`Failed to parse YAML files: ${err.message}`);
    process.exit(1);
  }

  if (files.length === 0) {
    console.error('No YAML files found under data/.');
    process.exit(1);
  }

  // Group files by domain
  const byDomain = new Map();
  for (const file of files) {
    const domain = file.data?.domain ?? file.expectedDomain;
    const topic = file.data?.topic ?? file.expectedTopic;
    const terms = Array.isArray(file.data?.terms) ? file.data.terms : [];

    if (!domain || !topic) continue;

    if (!byDomain.has(domain)) {
      byDomain.set(domain, []);
    }
    byDomain.get(domain).push({ topic, terms });
  }

  // Sort domains using canonical DOMAINS order, then alphabetically for any extras
  const domainOrder = new Map(DOMAINS.map((d, i) => [d.id, i]));
  const availableDomains = [...byDomain.keys()].sort((a, b) => {
    const idxA = domainOrder.has(a) ? domainOrder.get(a) : Number.MAX_SAFE_INTEGER;
    const idxB = domainOrder.has(b) ? domainOrder.get(b) : Number.MAX_SAFE_INTEGER;
    if (idxA !== idxB) return idxA - idxB;
    return a.localeCompare(b);
  });

  if (domainFilter && !byDomain.has(domainFilter)) {
    console.error(
      `Unknown domain "${domainFilter}". Available domains: ${availableDomains.join(', ')}`
    );
    process.exit(1);
  }

  const targetDomains = domainFilter ? [domainFilter] : availableDomains;

  let grandTotalTerms = 0;
  let grandTotalTopics = 0;
  const sections = [];

  for (const domain of targetDomains) {
    const topics = byDomain
      .get(domain)
      .slice()
      .sort((a, b) => a.topic.localeCompare(b.topic));

    const domainTermCount = topics.reduce((sum, t) => sum + t.terms.length, 0);
    grandTotalTerms += domainTermCount;
    grandTotalTopics += topics.length;

    const lines = [`## ${domain} (${plural(domainTermCount, 'term')})`];
    for (const { topic, terms } of topics) {
      lines.push(`### ${topic} (${terms.length})`);
      for (const entry of terms) {
        lines.push(`- ${entry.id}: ${entry.term}`);
      }
    }
    sections.push(lines.join('\n'));
  }

  console.log(sections.join('\n\n'));
  console.log('');

  if (domainFilter) {
    console.log(
      `Total: ${plural(grandTotalTerms, 'term')} across ${plural(grandTotalTopics, 'topic')}`
    );
  } else {
    console.log(
      `Total: ${plural(grandTotalTerms, 'term')} across ${plural(grandTotalTopics, 'topic')} in ${plural(targetDomains.length, 'domain')}`
    );
  }
}

runInventory();
