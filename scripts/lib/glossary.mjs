import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..', '..');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const DOCS_DIR = path.join(ROOT_DIR, 'docs');
export const VAULT_DIR = path.join(ROOT_DIR, 'vault');
export const SCHEMA_PATH = path.join(ROOT_DIR, 'schemas', 'glossary.schema.json');

export const LANGUAGES = ['en', 'zh-Hant', 'ja'];

export const LANGUAGE_LABELS = {
  en: 'English',
  'zh-Hant': '繁體中文',
  ja: '日本語',
};

export const DOMAINS = [
  {
    id: 'ui-ux',
    title: {
      en: 'UI / UX',
      'zh-Hant': 'UI / UX 設計',
      ja: 'UI / UX',
    },
    description: {
      en: 'Design, layout, interaction patterns, and design systems (technology-agnostic).',
      'zh-Hant': '設計、版面配置、互動模式與設計系統（不限技術棧）。',
      ja: 'デザイン、レイアウト、インタラクションパターン、デザインシステム（技術非依存）。',
    },
  },
  {
    id: 'frontend',
    title: {
      en: 'Frontend',
      'zh-Hant': '前端工程',
      ja: 'フロントエンド',
    },
    description: {
      en: 'Browser performance, state management, rendering, and accessibility engineering.',
      'zh-Hant': '瀏覽器效能、狀態管理、渲染最佳化與無障礙工程。',
      ja: 'ブラウザパフォーマンス、状態管理、レンダリング、アクセシビリティ設計。',
    },
  },
  {
    id: 'backend',
    title: {
      en: 'Backend',
      'zh-Hant': '後端工程',
      ja: 'バックエンド',
    },
    description: {
      en: 'API design, database modeling, system architecture, concurrency, and resilience.',
      'zh-Hant': 'API 設計、資料庫建模、系統架構、並發與系統韌性。',
      ja: 'API設計、データベースモデリング、システムアーキテクチャ、並行処理と耐障害性。',
    },
  },
  {
    id: 'testing',
    title: {
      en: 'Testing',
      'zh-Hant': '軟體測試',
      ja: 'テスト',
    },
    description: {
      en: 'Test strategies, mocking, contract and boundary testing, and reliability.',
      'zh-Hant': '測試策略、模擬替身、契約與邊界測試及系統可靠度。',
      ja: 'テスト戦略、モック、コントラクト・境界値テスト、信頼性検証。',
    },
  },
  {
    id: 'security',
    title: {
      en: 'Security',
      'zh-Hant': '資訊安全',
      ja: 'セキュリティ',
    },
    description: {
      en: 'Authentication, web/API defense, secrets, cryptography, and hardening.',
      'zh-Hant': '身份驗證、網頁與 API 防護、密鑰管理、密碼學與系統強化。',
      ja: '認証・認可、Web/API防御、シークレット管理、暗号技術、ハードニング。',
    },
  },
  {
    id: 'devops',
    title: {
      en: 'DevOps',
      'zh-Hant': 'DevOps 與維運',
      ja: 'DevOps',
    },
    description: {
      en: 'Deployment strategies, containers, CI/CD pipelines, and observability.',
      'zh-Hant': '部署策略、容器化、CI/CD 流程與系統可觀測性。',
      ja: 'デプロイ戦略、コンテナ、CI/CD、オブザーバビリティ。',
    },
  },
  {
    id: 'ai-engineering',
    title: {
      en: 'AI Engineering',
      'zh-Hant': 'AI 工程',
      ja: 'AIエンジニアリング',
    },
    description: {
      en: 'LLM integration, RAG, agent workflows, evaluation, and guardrails.',
      'zh-Hant': 'LLM 整合、RAG、代理人工作流、評測與護欄設計。',
      ja: 'LLM統合、RAG、エージェントワークフロー、評価とガードレール。',
    },
  },
  {
    id: 'game-dev',
    title: {
      en: 'Game Dev',
      'zh-Hant': '遊戲開發',
      ja: 'ゲーム開発',
    },
    description: {
      en: 'Game feel, physics, rendering optimization, and multiplayer networking.',
      'zh-Hant': '遊戲手感、物理機制、渲染最佳化與連線架構。',
      ja: 'ゲームフィール、物理演算、描画最適化、ネットワーク同期。',
    },
  },
];

export const DOMAIN_MAP = new Map(DOMAINS.map((d) => [d.id, d]));

export function walkYamlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];

  function walk(current) {
    const entries = fs.readdirSync(current, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && /\.ya?ml$/i.test(entry.name)) {
        results.push(fullPath);
      }
    }
  }

  walk(dir);
  return results;
}

export function loadGlossaryFiles(dataDir = DATA_DIR) {
  const filePaths = walkYamlFiles(dataDir);
  const files = [];

  for (const filePath of filePaths) {
    const relPath = path.relative(dataDir, filePath).split(path.sep).join('/');
    const parts = relPath.split('/');
    const expectedDomain = parts.length === 2 ? parts[0] : null;
    const expectedTopic =
      parts.length === 2 ? parts[1].replace(/\.ya?ml$/i, '') : null;

    const raw = fs.readFileSync(filePath, 'utf8');
    const data = yaml.load(raw);
    files.push({
      filePath,
      relPath: `data/${relPath}`,
      expectedDomain,
      expectedTopic,
      data,
    });
  }

  return files;
}

export function buildTermIndex(files) {
  const termMap = new Map();
  for (const file of files) {
    const { domain, topic, terms } = file.data;
    for (const term of terms) {
      termMap.set(term.id, {
        ...term,
        domain,
        topic,
        file: file.relPath,
      });
    }
  }
  return termMap;
}

export function formatTermHeading(termEntry, lang) {
  const localizedName = termEntry.translations[lang].name;
  if (lang === 'en' || localizedName.toLowerCase() === termEntry.term.toLowerCase()) {
    return localizedName;
  }
  return `${localizedName} (${termEntry.term})`;
}

/**
 * Generates a GitHub-compatible Markdown heading anchor slug.
 */
export function githubSlug(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

export function yamlString(value) {
  return JSON.stringify(String(value));
}

export function sanitizeFilename(name) {
  return name.replace(/[<>:"/\\|?*]/g, '-').trim();
}
