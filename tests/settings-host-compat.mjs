import assert from 'node:assert/strict';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const testsRoot = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(testsRoot, '..');
const fixtureRoot = mkdtempSync(join(tmpdir(), 'auto-continue-settings-compat-'));
// Without an argument the project's own (current) DSH packages are used. `0.1.2` runs
// against tests/fixtures/dsh-0.1.2, the last cohort whose dsh-settings publishes the
// legacy SettingsProvider, so the legacy-host half keeps running (test:runtime).
const cohort = process.argv[2];
const modulesRoot = cohort === undefined
  ? join(projectRoot, 'node_modules')
  : join(testsRoot, 'fixtures', `dsh-${cohort}`, 'node_modules');
const load = (name) => import(pathToFileURL(join(modulesRoot, '@deepseek-ai', name, 'lib', 'index.js')).href);

try {
  mkdirSync(join(fixtureRoot, 'pkg'), { recursive: true });
  mkdirSync(join(fixtureRoot, 'node_modules', '@deepseek-ai'), { recursive: true });

  for (const packageName of ['cordis', 'schemastery']) {
    // A Windows directory symlink needs SeCreateSymbolicLinkPrivilege; a junction
    // gives the same resolution without it, and the type is ignored on POSIX.
    symlinkSync(
      join(modulesRoot, '@deepseek-ai', packageName),
      join(fixtureRoot, 'node_modules', '@deepseek-ai', packageName),
      'junction',
    );
  }

  writeFileSync(join(fixtureRoot, 'package.json'), '{"type":"module"}\n');
  copyFileSync(join(projectRoot, 'lib', 'index.js'), join(fixtureRoot, 'pkg', 'index.js'));

  const loaded = await import(pathToFileURL(join(fixtureRoot, 'pkg', 'index.js')).href);
  assert.equal(typeof loaded.apply, 'function');
  console.log('Host bundle loads without a dependency on the legacy settings surface ✅');

  const { Context } = await load('cordis');
  // dsh-settings dropped the standalone SettingsProvider after 0.1.2 (the
  // Config-derived forms replace it), so the legacy-host half only runs where
  // that class is still published: pass `0.1.2` to run it.
  const { SettingsProvider } = await load('dsh-settings');
  if (SettingsProvider === undefined) {
    console.log('Legacy settings surface is not published by this dsh-settings; legacy-host checks run with `0.1.2` ✅');
  } else {
  const settingsFile = join(fixtureRoot, 'settings.json');
  writeFileSync(settingsFile, JSON.stringify({ 'auto-continue': { paused: true, verbose: false, scanOnBoot: false, graceMs: 5, cooldownMs: 0 } }));
  class FileSettings extends SettingsProvider {
    writable = true;
    async load() {
      return JSON.parse(readFileSync(settingsFile, 'utf8'));
    }
    async persist(ns, section) {
      const document = JSON.parse(readFileSync(settingsFile, 'utf8'));
      writeFileSync(settingsFile, JSON.stringify({ ...document, [ns]: section }));
    }
  }
  const ctx = new Context();
  const routes = new Map();
  const sent = [];
  const session = { id: 'legacy', header: {} };
  ctx.provide('agents', { list: () => [], get: () => ({ inbox: { nextTurn: [] }, followup: (message) => sent.push(message) }) });
  ctx.provide('webServer', {
    register(route) { routes.set(route.path, route); return () => routes.delete(route.path); },
  });
  try {
    await ctx.plugin(FileSettings);
    const fiber = ctx.plugin(loaded);
    await fiber;
    assert.equal(ctx.settings.get('auto-continue').paused, true, 'legacy stored settings are registered');
    const end = (turn) => ctx.emit('session/event', session, {
      type: 'turn/end', seq: turn * 10, time: Date.now(), data: { turn, reason: { kind: 'max-tokens' } },
    });
    end(1);
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.equal(sent.length, 0, 'the legacy pause still prevents sends');
    await ctx.settings.update('auto-continue', { paused: false, continueTextMaxTokens: 'Legacy text' });
    end(2);
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.equal(sent[0].content[0].text, 'Legacy text', 'legacy live updates reach the engine');
    const result = await new Promise(resolve => {
      const handlers = new Map();
      routes.get('/api/auto-continue-action').handler({ on(name, handler) { handlers.set(name, handler); } }, {
        writeHead() {}, end(body) { resolve(JSON.parse(body)); },
      });
      handlers.get('data')(Buffer.from(JSON.stringify({ action: 'set-session-mode', sessionId: 'legacy', mode: 'off' })));
      handlers.get('end')();
    });
    assert.equal(result.ok, true);
    assert.equal(JSON.parse(readFileSync(settingsFile, 'utf8'))['auto-continue'].sessionModes.legacy, 'off');
    await fiber.dispose();
    assert.equal(ctx.settings.get('auto-continue'), undefined);
    assert.equal(routes.size, 0);
    console.log('Legacy settings registration, live edits and teardown ✅');
  } finally {
    await ctx.fiber.dispose();
  }
  const restarted = new Context();
  restarted.provide('agents', { list: () => [], get: () => ({ inbox: { nextTurn: [] }, followup: () => assert.fail('off must survive restart') }) });
  restarted.provide('webServer', { register() { return () => {}; } });
  try {
    await restarted.plugin(FileSettings);
    await restarted.plugin(loaded);
    assert.equal(restarted.settings.get('auto-continue').sessionModes.legacy, 'off');
    restarted.emit('session/event', session, { type: 'turn/end', seq: 30, time: Date.now(), data: { turn: 3, reason: { kind: 'max-tokens' } } });
    await new Promise(resolve => setTimeout(resolve, 20));
    console.log('Legacy session mode persists to disk and survives a fresh host context ✅');
  } finally { await restarted.fiber.dispose(); }
  }
} finally {
  rmSync(fixtureRoot, { recursive: true, force: true });
}
