/**
 * Auto-continue plugin, browser half (thin shell).
 *
 * Since 0.8.0 the auto-continue ENGINE runs inside the host process (single
 * instance — see src/host/engine.ts), so this half only:
 * - registers the `auto-continue` settings card in the available plugin UI,
 * - adds a per-session composer switch and mode menu backed by host settings,
 * - subscribes to the host status bridge (SSE) and shows browser
 *   notifications with action buttons (Resume now / Pause 1h) via the bridge
 *   action endpoint,
 * - feeds the card's stats / paused-sessions panels from the bridge state.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
// Type-only: the slot service is declared by the renderer in newer DSH SDKs.
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client';
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client';
// Type-only: pulls the configuration-form Context merge (ctx.configForms).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client';
import { resolveLocale, type AutoContinueSettings } from '../shared/core.ts';
import { en, ja, ru, zh, type SettingsCardKey } from './locales.ts';
import {
  AutoContinueSettingsCard,
  AutoContinueSettingsCardController,
  AutoContinueSettingsPage,
} from './settings-card.tsx';
import { startBridge } from './bridge.ts';
import { AutoContinueComposerToggle } from './composer-toggle.tsx';
import type { SettingsScope } from './dsh-store-compat.ts';
import { canWriteSettings } from './settings-form.ts';

/** Dictionary namespace owned by this plugin. */
const NS = 'auto-continue';

/** Settings namespace the settings card edits (the host engine reads it). */
const SETTINGS_NS = 'auto-continue';

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    /** Official compact composer tools; never occupy the resident single slot. */
    'conversation.input.left': {
      kind: 'list';
      scope: 'session';
    };
    /**
     * DSH 0.1.6 and earlier: one plugin's card in the settings page's plugin
     * section. Declared here because 0.3.0 no longer ships the package that typed it.
     */
    'settings.plugin.item': {
      kind: 'keyed';
      scope: 'root';
      owner: { children?: never };
    };
    /** DSH 0.1.7's bundle configuration seat; only the owner props we consume. */
    'plugins.bundle.config': {
      kind: 'keyed';
      scope: 'root';
      owner: { readonly view: 'summary' | 'page' };
    };
  }
  interface LocaleNamespaceMap {
    /** auto-continue settings-card copy. */
    'auto-continue': SettingsCardKey;
  }
}

/**
 * DSH 0.1.6 and earlier serve settings through `settingsScope`; 0.1.7 replaced it
 * with `configForms`. Typed here because 0.3.0 no longer ships its declaration.
 */
declare module '@deepseek-ai/cordis' {
  interface Context {
    settingsScope: { bind<T>(options: { namespace: string }): SettingsScope<T> };
  }
}

/** Settings services are injected separately: not every DSH cohort serves them. */
export const inject = ['slots', 'locale'];

// 浏览器侧辅助(设置卡片用): 桥状态读取与暂停解除。
export {
  pausedSessions,
  readTodayStats,
  readRecoveryAttempts,
  resetTodayStats,
  unpauseSession,
} from './bridge.ts';

/**
 * Plugin body: settings card + host status bridge (notifications, stats,
 * paused sessions).
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  // The base package types `register()` dictionaries as the built-in `zh`/`en`
  // pair only; further languages (here `ru` and `ja`, added by a locale plugin at
  // runtime) register one locale at a time, exactly as `addLanguage` allows.
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'auto-continue: dictionaries');
  ctx.effect(() => ctx.locale.register(NS, 'ru', ru), 'auto-continue: russian dictionary');
  ctx.effect(() => ctx.locale.register(NS, 'ja', ja), 'auto-continue: japanese dictionary');
  ctx.effect(() => startBridge(), 'auto-continue: host bridge');

  // Cordis waits for ALL top-level dependencies. `settingsScope` exists only on
  // DSH 0.1.6 and earlier, `configForms` only from 0.1.7: requiring either one at
  // the top level would leave the other cohorts pending forever. Separate child
  // fibers also follow late providers and their teardown.
  ctx.inject(['settingsScope'], (settingsCtx) => {
    mountSettings(settingsCtx, settingsCtx.settingsScope.bind<AutoContinueSettings>({ namespace: SETTINGS_NS }));
  });
  ctx.inject(['configForms'], (settingsCtx) => {
    mountSettings(settingsCtx, settingsCtx.configForms.get<AutoContinueSettings>(SETTINGS_NS));
  });
}

/** Attach this consumer's subscriptions and card to the provider's lifecycle. */
function mountSettings(ctx: ClientContext, scope: SettingsScope<AutoContinueSettings>): void {
  /**
   * Mirror the browser locale into the host config, with a hard per-page budget.
   *
   * The write is only needed while the stored value disagrees with the page, so
   * every notification re-checks the snapshot — but two unbounded writers hid in
   * that check, and both of them hammer `settings.yaml` until the host settings
   * write queue backs up (observed: ~1 write / 400 ms when a completed write does
   * not fold back before the next document tick, and a two-page ping-pong when
   * two pages with different UI languages keep overwriting each other).
   *
   * So: keep the subscription and the `locale/change` hook (a scope that is not
   * `ready` yet still mirrors once it is, and a real language switch still wins),
   * but cap this page at {@link MAX_MIRROR_ATTEMPTS} writes per active locale.
   *
   * The budget must NOT be reset by a matching snapshot. In the real
   * `SettingsScopeController`, a successful `set()` folds the mutation response
   * into the WRITING page's own mirror (`mirror.acceptView` -> scope `derive()` ->
   * subscriber), so under the two-page ping-pong each page first sees its own
   * accepted value — matching its active locale — and would hand itself a fresh
   * budget before the other page writes back. That is an unbounded loop again
   * (probed: 400+ host writes). Reset only when the browser's active locale
   * genuinely changes; a matching snapshot then simply needs no write.
   */
  const MAX_MIRROR_ATTEMPTS = 3;
  let mirroredLocale: string | undefined;
  let mirrorAttempts = 0;
  const syncLocale = (): void => {
    const active = ctx.locale.getLocale().active;
    const target = resolveLocale(active);
    const snapshot = scope.getSnapshot();
    if (!canWriteSettings(snapshot)) return;
    // A genuine language switch is the only thing that earns a fresh budget: the
    // attempt count must survive matching snapshots, because the writing page's
    // own acknowledgement arrives as a match (see above). Tracking `mirroredLocale`
    // on every pass is what lets a later real switch be recognised.
    if (mirroredLocale !== active) {
      mirroredLocale = active;
      mirrorAttempts = 0;
    }
    // Converged: nothing to write.
    if (snapshot.value?.locale === target) return;
    if (mirrorAttempts >= MAX_MIRROR_ATTEMPTS) return;
    mirrorAttempts += 1;
    void scope.set('locale', target);
  };
  ctx.effect(() => scope.subscribe(syncLocale), 'auto-continue: locale settings sync');
  ctx.on('locale/change', syncLocale);
  syncLocale();

  const controller = new AutoContinueSettingsCardController(scope, () => ctx.locale.getLocale().active);
  ctx.effect(() => () => controller.dispose(), 'auto-continue: settings form');

  ctx.slots.inject('conversation.input.left', () =>
    ctx.slots.register(
      {
        name: 'conversation.input.left',
        id: 'auto-continue',
        locale: NS,
        inject: (sessionId) => controller.injectComposer(sessionId),
      },
      AutoContinueComposerToggle,
    ),
  );

  // Slot injection waits for the matching UI declaration, so each seat only
  // mounts on the cohort that declares it: `settings.plugin.item` on DSH 0.1.6
  // and earlier, `plugins.bundle.config` from 0.1.7 (the only one left in 0.3.0).
  ctx.slots.inject('settings.plugin.item', () =>
    ctx.slots.register(
      {
        name: 'settings.plugin.item',
        key: SETTINGS_NS,
        locale: NS,
        inject: () => controller.inject(),
      },
      AutoContinueSettingsCard,
    ),
  );
  ctx.slots.inject('plugins.bundle.config', () =>
    ctx.slots.register(
      {
        name: 'plugins.bundle.config',
        key: 'dsh-client-auto-continue',
        locale: NS,
        inject: () => controller.inject(),
      },
      AutoContinueSettingsPage,
    ),
  );
}
