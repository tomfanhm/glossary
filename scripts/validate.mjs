import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import {
  DATA_DIR,
  LANGUAGES,
  ROOT_DIR,
  SCHEMA_PATH,
  loadGlossaryFiles,
} from './lib/glossary.mjs';

function validateGlossary() {
  const errors = [];

  if (!fs.existsSync(SCHEMA_PATH)) {
    console.error(`Schema not found at ${SCHEMA_PATH}`);
    process.exit(1);
  }

  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);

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

  const seenIds = new Map();
  const validFiles = [];

  for (const file of files) {
    const { relPath, expectedDomain, expectedTopic, data } = file;

    if (!expectedDomain || !expectedTopic) {
      errors.push(
        `${relPath}: file must be placed at data/<domain>/<topic>.yaml (nested depth must be 2).`
      );
      continue;
    }

    const ok = validate(data);
    if (!ok) {
      for (const err of validate.errors ?? []) {
        const loc = err.instancePath || '(root)';
        errors.push(`${relPath} ${loc}: ${err.message}`);
      }
      continue;
    }

    if (data.domain !== expectedDomain) {
      errors.push(
        `${relPath}: "domain" ("${data.domain}") does not match folder name ("${expectedDomain}").`
      );
    }

    if (data.topic !== expectedTopic) {
      errors.push(
        `${relPath}: "topic" ("${data.topic}") does not match filename ("${expectedTopic}").`
      );
    }

    for (const lang of LANGUAGES) {
      if (!data.title[lang]?.trim()) {
        errors.push(`${relPath}: title.${lang} must be non-empty.`);
      }
      if (!data.description[lang]?.trim()) {
        errors.push(`${relPath}: description.${lang} must be non-empty.`);
      }
    }

    for (const term of data.terms) {
      if (seenIds.has(term.id)) {
        errors.push(
          `${relPath}: duplicate term id "${term.id}" (already defined in ${seenIds.get(term.id)}).`
        );
      } else {
        seenIds.set(term.id, relPath);
      }

      if (!term.term.trim()) {
        errors.push(`${relPath} (${term.id}): "term" must be non-empty.`);
      }

      if (term.diagram !== undefined) {
        if (typeof term.diagram !== 'string' || !term.diagram.trim()) {
          errors.push(
            `${relPath} (${term.id}): "diagram" must be a non-empty string.`
          );
        } else if (/```/i.test(term.diagram)) {
          errors.push(
            `${relPath} (${term.id}): "diagram" must contain raw Mermaid syntax without triple-backtick fences.`
          );
        }
      }

      if (term.image !== undefined) {
        if (typeof term.image !== 'string' || !term.image.trim()) {
          errors.push(
            `${relPath} (${term.id}): "image" must be a non-empty string.`
          );
        } else {
          const normalizedImage = term.image.trim().replace(/\\/g, '/');
          if (!/\.(svg|png)$/i.test(normalizedImage)) {
            errors.push(
              `${relPath} (${term.id}): "image" ("${term.image}") must end with .svg or .png.`
            );
          } else {
            const fullImagePath = path.resolve(ROOT_DIR, normalizedImage);
            if (!fs.existsSync(fullImagePath) || !fs.statSync(fullImagePath).isFile()) {
              errors.push(
                `${relPath} (${term.id}): referenced image file "${term.image}" does not exist on disk.`
              );
            }
          }
        }
      }

      for (const lang of LANGUAGES) {
        const tr = term.translations?.[lang];
        if (!tr) {
          errors.push(`${relPath} (${term.id}): missing translation "${lang}".`);
          continue;
        }
        for (const field of ['name', 'summary', 'prompt_example']) {
          if (typeof tr[field] !== 'string' || !tr[field].trim()) {
            errors.push(
              `${relPath} (${term.id}): translations.${lang}.${field} must be a non-empty string.`
            );
          }
        }
      }
    }

    validFiles.push(file);
  }

  // Second pass: verify all `related` IDs exist across the repository
  for (const file of validFiles) {
    const { relPath, data } = file;
    for (const term of data.terms) {
      for (const relatedId of term.related ?? []) {
        if (relatedId === term.id) {
          errors.push(
            `${relPath} (${term.id}): term cannot reference itself in "related".`
          );
        } else if (!seenIds.has(relatedId)) {
          errors.push(
            `${relPath} (${term.id}): related term id "${relatedId}" does not exist.`
          );
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Glossary validation failed with ${errors.length} error(s):\n`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const domainsCovered = new Set(validFiles.map((f) => f.data.domain));
  console.log(
    `Validation passed: ${validFiles.length} file(s), ${seenIds.size} term(s), ${domainsCovered.size} active domain(s).`
  );
}

validateGlossary();
