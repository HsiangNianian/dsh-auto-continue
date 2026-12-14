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
import { type SettingsCardKey } from './locales.ts';
import type { SettingsScope } from './dsh-store-compat.ts';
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
            owner: {
                children?: never;
            };
        };
        /** DSH 0.1.7's bundle configuration seat; only the owner props we consume. */
        'plugins.bundle.config': {
            kind: 'keyed';
            scope: 'root';
            owner: {
                readonly view: 'summary' | 'page';
            };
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
        settingsScope: {
            bind<T>(options: {
                namespace: string;
            }): SettingsScope<T>;
        };
    }
}
/** Settings services are injected separately: not every DSH cohort serves them. */
export declare const inject: string[];
export { pausedSessions, readTodayStats, readRecoveryAttempts, resetTodayStats, unpauseSession, } from './bridge.ts';
/**
 * Plugin body: settings card + host status bridge (notifications, stats,
 * paused sessions).
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
