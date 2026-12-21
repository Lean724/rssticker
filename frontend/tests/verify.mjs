import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');
const bundlePath = path.resolve(
  frontendDir,
  '..',
  'custom_components',
  'rssticker',
  'www',
  'rssticker-card.js',
);

console.log('--- RUNNING RSSTICKER-CARD VERIFICATION ---');

// 1. Bundle check
assert.ok(fs.existsSync(bundlePath), `Missing built bundle: ${bundlePath}`);
const bundleText = fs.readFileSync(bundlePath, 'utf8');
assert.ok(bundleText.length > 5000, 'Built bundle unexpectedly small');
assert.ok(bundleText.includes('rssticker-card'), 'Missing rssticker-card element');
assert.ok(bundleText.includes('rssticker-card-editor'), 'Missing rssticker-card-editor element');
assert.ok(bundleText.includes('getConfigElement'), 'Missing getConfigElement');
assert.ok(bundleText.includes('getGridOptions'), 'Missing getGridOptions');
assert.ok(bundleText.includes('hass-action'), 'Missing hass-action dispatch');
assert.ok(bundleText.includes('ui_action'), 'Missing ui_action selector');
console.log(`✓ Built bundle verified (${bundleText.length} bytes).`);

// 2. Compile and check 10 mandatory languages & parity
async function loadTsModule(relPath) {
  const src = fs.readFileSync(path.join(frontendDir, relPath), 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2021 },
  });
  const tmpFile = path.join(os.tmpdir(), `rssticker-${path.basename(relPath)}-${Date.now()}.mjs`);
  fs.writeFileSync(tmpFile, compiled.outputText, 'utf8');
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

function collectNestedKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectNestedKeys(v, p));
    } else {
      keys.push(p);
    }
  }
  return keys.sort();
}

const { SUPPORTED_LANGUAGES, TRANSLATIONS, localize, resolveLanguage } = await loadTsModule('src/localize.ts');
const expectedLangs = ['en', 'es', 'zh-Hans', 'de', 'it', 'fr', 'pt', 'ru', 'pl', 'nl'];
assert.deepEqual([...SUPPORTED_LANGUAGES], expectedLangs);
const baseKeys = collectNestedKeys(TRANSLATIONS.en);
for (const lang of expectedLangs) {
  assert.deepEqual(collectNestedKeys(TRANSLATIONS[lang]), baseKeys, `Key mismatch in ${lang}`);
  for (const key of baseKeys) {
    const val = localize(key, lang);
    assert.ok(typeof val === 'string' && val.trim().length > 0, `Empty key: ${lang}.${key}`);
  }
}
assert.equal(resolveLanguage('es-AR'), 'es');
assert.equal(resolveLanguage('zh-CN'), 'zh-Hans');
assert.equal(resolveLanguage('pt-BR'), 'pt');
assert.equal(resolveLanguage('nl-BE'), 'nl');
assert.equal(resolveLanguage('unknown-XX'), 'en');
console.log(`✓ All 10 mandatory languages verified (${baseKeys.length} keys each, 100% parity).`);

// 3. Action helpers
const { hasAnyAction } = await loadTsModule('src/action-gesture-controller.ts');
assert.equal(
  hasAnyAction({
    tap_action: { action: 'none' },
    double_tap_action: { action: 'none' },
    hold_action: { action: 'none' },
  }),
  false,
);
assert.equal(hasAnyAction({ tap_action: { action: 'more-info' } }), true);
assert.equal(hasAnyAction({ double_tap_action: { action: 'navigate', navigation_path: '/lovelace' } }), true);
assert.equal(hasAnyAction({ hold_action: { action: 'toggle' } }), true);
console.log('✓ ActionGestureController helpers verified.');

console.log('--- ALL RSSTICKER-CARD CHECKS PASSED ---');
