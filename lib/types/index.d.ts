/**
 * Host half of the auto-continue plugin.
 *
 * - Configuration is this entry's own Loader config: `apply(ctx, config)`
 *   injects it into the engine, where `resolveConfig` merges it with the
 *   schema defaults (the browser half's settings card writes the same values).
 * - Runs the single-instance auto-continue engine: listens to the session
 *   event firehose, sends via `agent.followup`, cancels via `agent.cancel`.
 * - Serves a status bridge the browser half subscribes to: notifications and
 *   runtime state (stats / pauses), plus an action endpoint for notification
 *   buttons.
 */
import type { Context } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
import { type EntrySettings, type LiveEntrySettings } from './host/settings-migration.ts';
/** Settings namespace of the auto-continue plugin (lowercase kebab-case). */
export declare const AUTO_CONTINUE_NS = "auto-continue";
export declare const AutoContinueSchema: z<Schemastery.ObjectS<NoInfer<{
    /** Active browser/UI locale mirrored by the client. */
    locale: z<string, string, "defined">;
    /** Send continue messages with the plugin source instead of the legacy user source. */
    usePluginSource: z<boolean, boolean, "defined">;
    /** Text automatically sent after an interruption. */
    continueText: z<string, string, "defined">;
    /** Text sent when the output token ceiling is reached (same placeholders as `continueText`). */
    continueTextMaxTokens: z<string, string, "defined">;
    /** Resume observed model activity that completes without visible output. */
    resumeSilentTurns: z<boolean, boolean, "defined">;
    /** Resume interrupted subagent sessions when their main conversation has auto-continue enabled. Subagents never enter the autonomous loop. */
    resumeSubagentSessions: z<boolean, boolean, "defined">;
    /** Autonomous mode: hand the thread back to the agent after every completed turn, looping until the user stops it. The consecutive-failure cap only throttles failures, never successful completions. */
    resumeCompletedTurns: z<boolean, boolean, "defined">;
    /** Text sent to resume a silent turn (same placeholders as `continueText`). */
    continueTextSilent: z<string, string, "defined">;
    /** Text sent for each autonomous-loop continuation (same placeholders as `continueText`). */
    continueTextLoop: z<string, string, "defined">;
    /** Text sent when a turn is recovered after a harness restart closed it as interrupted. */
    continueTextInterrupted: z<string, string, "defined">;
    /** Text sent instead of a continue text (and its guard note) while the user has not answered the last `ask_user_question`. */
    continueTextQuestion: z<string, string, "defined">;
    /** Idempotency guard: inspect the last tool call before resuming and steer the model. */
    guardTools: z<boolean, boolean, "defined">;
    /** Guard text appended when the last tool call has no confirmed result (it may have partially executed). */
    guardPendingText: z<string, string, "defined">;
    /** Guard text appended when the last tool call completed successfully (don't rerun it). */
    guardDoneText: z<string, string, "defined">;
    /** Grace period after an interruption before auto-sending (ms). */
    graceMs: z<number, number, "defined">;
    /** Minimum interval between two auto-continues per session (ms). */
    cooldownMs: z<number, number, "defined">;
    /** Max consecutive auto-continues per session before stopping. */
    maxConsecutive: z<number, number, "defined">;
    /** Recover delayed interrupted sessions during the host startup window. */
    scanOnBoot: z<boolean, boolean, "defined">;
    /** Max eligible recoveries per scan pass (most recently active first). */
    scanLimit: z<number, number, "defined">;
    /** Interruption freshness and duration of startup polling (ms). */
    freshMs: z<number, number, "defined">;
    /** Log `[auto-continue]` lines to the browser console. */
    verbose: z<boolean, boolean, "defined">;
    /** Classify failures: auto-continue transient errors only; permanent ones are skipped and notified. */
    classify: z<boolean, boolean, "defined">;
    /** Provider-specific message/code/status fragments that explicitly count as retryable, one literal per line. */
    retryableErrorPatterns: z<string, string, "defined">;
    /** Cooldown multiplier per consecutive failure (adaptive backoff). */
    backoffFactor: z<number, number, "defined">;
    /** Cap on the effective backoff interval (ms). */
    backoffMaxMs: z<number, number, "defined">;
    /** Show browser notifications for auto-continue events. */
    notify: z<boolean, boolean, "defined">;
    /** Globally pause auto-continue: no live or scan send. */
    paused: z<boolean, boolean, "defined">;
    /** Persist choices by session, including an explicit return to the profile default. */
    sessionModes: z<import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, "defined">;
    /** Show the session mode selector in the conversation composer. */
    showComposerToggle: z<boolean, boolean, "defined">;
    /** Loop guard: detect a running turn spinning in place and restart it. */
    loopGuard: z<boolean, boolean, "defined">;
    /** A model message shorter than this many chars counts as a short sentence (loop signal). */
    loopShortChars: z<number, number, "defined">;
    /** Consecutive short sentences within this window (ms) with no tool call in between trip the loop guard. */
    loopWindowMs: z<number, number, "defined">;
    /** Consecutive short sentences trip the loop guard. */
    loopShortCount: z<number, number, "defined">;
    /** Consecutive identical assistant messages trip the loop guard (strongest signal; also used for streamed intra-message repetition). */
    loopRepeatText: z<number, number, "defined">;
    /** Consecutive identical tool calls with identical arguments AND results trip the loop guard. */
    loopToolRepeat: z<number, number, "defined">;
    /** Text sent after the loop guard cancels and restarts a turn (supports {tool}). */
    loopText: z<string, string, "defined">;
    /** Recover child (subagent / Agent Teams) sessions a restart interrupted by waking their root session once. */
    resumeInterruptedChildren: z<boolean, boolean, "defined">;
    /** Re-arm a goal a restart left `active` but `disarmed`, when its own session is resumed. */
    resumeGoals: z<boolean, boolean, "defined">;
    /** Also resume goals the user explicitly paused. Off by default: pausing is a human decision. */
    resumePausedGoals: z<boolean, boolean, "defined">;
    /** Hold network-error recoveries while the host is offline; waiting does not consume the retry budget. */
    pauseWhenOffline: z<boolean, boolean, "defined">;
    /** How often (ms) a held recovery re-checks connectivity. */
    offlineCheckMs: z<number, number, "defined">;
    /** Autonomous-loop round cap per session; 0 means unlimited. */
    loopMaxIterations: z<number, number, "defined">;
    /** Stop the autonomous loop when a completed turn's visible text contains this marker (empty = never). */
    loopStopMarker: z<string, string, "defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    /** Active browser/UI locale mirrored by the client. */
    locale: z<string, string, "defined">;
    /** Send continue messages with the plugin source instead of the legacy user source. */
    usePluginSource: z<boolean, boolean, "defined">;
    /** Text automatically sent after an interruption. */
    continueText: z<string, string, "defined">;
    /** Text sent when the output token ceiling is reached (same placeholders as `continueText`). */
    continueTextMaxTokens: z<string, string, "defined">;
    /** Resume observed model activity that completes without visible output. */
    resumeSilentTurns: z<boolean, boolean, "defined">;
    /** Resume interrupted subagent sessions when their main conversation has auto-continue enabled. Subagents never enter the autonomous loop. */
    resumeSubagentSessions: z<boolean, boolean, "defined">;
    /** Autonomous mode: hand the thread back to the agent after every completed turn, looping until the user stops it. The consecutive-failure cap only throttles failures, never successful completions. */
    resumeCompletedTurns: z<boolean, boolean, "defined">;
    /** Text sent to resume a silent turn (same placeholders as `continueText`). */
    continueTextSilent: z<string, string, "defined">;
    /** Text sent for each autonomous-loop continuation (same placeholders as `continueText`). */
    continueTextLoop: z<string, string, "defined">;
    /** Text sent when a turn is recovered after a harness restart closed it as interrupted. */
    continueTextInterrupted: z<string, string, "defined">;
    /** Text sent instead of a continue text (and its guard note) while the user has not answered the last `ask_user_question`. */
    continueTextQuestion: z<string, string, "defined">;
    /** Idempotency guard: inspect the last tool call before resuming and steer the model. */
    guardTools: z<boolean, boolean, "defined">;
    /** Guard text appended when the last tool call has no confirmed result (it may have partially executed). */
    guardPendingText: z<string, string, "defined">;
    /** Guard text appended when the last tool call completed successfully (don't rerun it). */
    guardDoneText: z<string, string, "defined">;
    /** Grace period after an interruption before auto-sending (ms). */
    graceMs: z<number, number, "defined">;
    /** Minimum interval between two auto-continues per session (ms). */
    cooldownMs: z<number, number, "defined">;
    /** Max consecutive auto-continues per session before stopping. */
    maxConsecutive: z<number, number, "defined">;
    /** Recover delayed interrupted sessions during the host startup window. */
    scanOnBoot: z<boolean, boolean, "defined">;
    /** Max eligible recoveries per scan pass (most recently active first). */
    scanLimit: z<number, number, "defined">;
    /** Interruption freshness and duration of startup polling (ms). */
    freshMs: z<number, number, "defined">;
    /** Log `[auto-continue]` lines to the browser console. */
    verbose: z<boolean, boolean, "defined">;
    /** Classify failures: auto-continue transient errors only; permanent ones are skipped and notified. */
    classify: z<boolean, boolean, "defined">;
    /** Provider-specific message/code/status fragments that explicitly count as retryable, one literal per line. */
    retryableErrorPatterns: z<string, string, "defined">;
    /** Cooldown multiplier per consecutive failure (adaptive backoff). */
    backoffFactor: z<number, number, "defined">;
    /** Cap on the effective backoff interval (ms). */
    backoffMaxMs: z<number, number, "defined">;
    /** Show browser notifications for auto-continue events. */
    notify: z<boolean, boolean, "defined">;
    /** Globally pause auto-continue: no live or scan send. */
    paused: z<boolean, boolean, "defined">;
    /** Persist choices by session, including an explicit return to the profile default. */
    sessionModes: z<import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, "defined">;
    /** Show the session mode selector in the conversation composer. */
    showComposerToggle: z<boolean, boolean, "defined">;
    /** Loop guard: detect a running turn spinning in place and restart it. */
    loopGuard: z<boolean, boolean, "defined">;
    /** A model message shorter than this many chars counts as a short sentence (loop signal). */
    loopShortChars: z<number, number, "defined">;
    /** Consecutive short sentences within this window (ms) with no tool call in between trip the loop guard. */
    loopWindowMs: z<number, number, "defined">;
    /** Consecutive short sentences trip the loop guard. */
    loopShortCount: z<number, number, "defined">;
    /** Consecutive identical assistant messages trip the loop guard (strongest signal; also used for streamed intra-message repetition). */
    loopRepeatText: z<number, number, "defined">;
    /** Consecutive identical tool calls with identical arguments AND results trip the loop guard. */
    loopToolRepeat: z<number, number, "defined">;
    /** Text sent after the loop guard cancels and restarts a turn (supports {tool}). */
    loopText: z<string, string, "defined">;
    /** Recover child (subagent / Agent Teams) sessions a restart interrupted by waking their root session once. */
    resumeInterruptedChildren: z<boolean, boolean, "defined">;
    /** Re-arm a goal a restart left `active` but `disarmed`, when its own session is resumed. */
    resumeGoals: z<boolean, boolean, "defined">;
    /** Also resume goals the user explicitly paused. Off by default: pausing is a human decision. */
    resumePausedGoals: z<boolean, boolean, "defined">;
    /** Hold network-error recoveries while the host is offline; waiting does not consume the retry budget. */
    pauseWhenOffline: z<boolean, boolean, "defined">;
    /** How often (ms) a held recovery re-checks connectivity. */
    offlineCheckMs: z<number, number, "defined">;
    /** Autonomous-loop round cap per session; 0 means unlimited. */
    loopMaxIterations: z<number, number, "defined">;
    /** Stop the autonomous loop when a completed turn's visible text contains this marker (empty = never). */
    loopStopMarker: z<string, string, "defined">;
}>>, "plain">;
/** Loader config is a live reference on DSH 0.1.7, and a plain object on older hosts. */
export type AutoContinueEntryConfig = EntrySettings | LiveEntrySettings;
export declare const Config: z<NoInfer<Schemastery.ObjectS<NoInfer<{
    /** Active browser/UI locale mirrored by the client. */
    locale: z<string, string, "defined">;
    /** Send continue messages with the plugin source instead of the legacy user source. */
    usePluginSource: z<boolean, boolean, "defined">;
    /** Text automatically sent after an interruption. */
    continueText: z<string, string, "defined">;
    /** Text sent when the output token ceiling is reached (same placeholders as `continueText`). */
    continueTextMaxTokens: z<string, string, "defined">;
    /** Resume observed model activity that completes without visible output. */
    resumeSilentTurns: z<boolean, boolean, "defined">;
    /** Resume interrupted subagent sessions when their main conversation has auto-continue enabled. Subagents never enter the autonomous loop. */
    resumeSubagentSessions: z<boolean, boolean, "defined">;
    /** Autonomous mode: hand the thread back to the agent after every completed turn, looping until the user stops it. The consecutive-failure cap only throttles failures, never successful completions. */
    resumeCompletedTurns: z<boolean, boolean, "defined">;
    /** Text sent to resume a silent turn (same placeholders as `continueText`). */
    continueTextSilent: z<string, string, "defined">;
    /** Text sent for each autonomous-loop continuation (same placeholders as `continueText`). */
    continueTextLoop: z<string, string, "defined">;
    /** Text sent when a turn is recovered after a harness restart closed it as interrupted. */
    continueTextInterrupted: z<string, string, "defined">;
    /** Text sent instead of a continue text (and its guard note) while the user has not answered the last `ask_user_question`. */
    continueTextQuestion: z<string, string, "defined">;
    /** Idempotency guard: inspect the last tool call before resuming and steer the model. */
    guardTools: z<boolean, boolean, "defined">;
    /** Guard text appended when the last tool call has no confirmed result (it may have partially executed). */
    guardPendingText: z<string, string, "defined">;
    /** Guard text appended when the last tool call completed successfully (don't rerun it). */
    guardDoneText: z<string, string, "defined">;
    /** Grace period after an interruption before auto-sending (ms). */
    graceMs: z<number, number, "defined">;
    /** Minimum interval between two auto-continues per session (ms). */
    cooldownMs: z<number, number, "defined">;
    /** Max consecutive auto-continues per session before stopping. */
    maxConsecutive: z<number, number, "defined">;
    /** Recover delayed interrupted sessions during the host startup window. */
    scanOnBoot: z<boolean, boolean, "defined">;
    /** Max eligible recoveries per scan pass (most recently active first). */
    scanLimit: z<number, number, "defined">;
    /** Interruption freshness and duration of startup polling (ms). */
    freshMs: z<number, number, "defined">;
    /** Log `[auto-continue]` lines to the browser console. */
    verbose: z<boolean, boolean, "defined">;
    /** Classify failures: auto-continue transient errors only; permanent ones are skipped and notified. */
    classify: z<boolean, boolean, "defined">;
    /** Provider-specific message/code/status fragments that explicitly count as retryable, one literal per line. */
    retryableErrorPatterns: z<string, string, "defined">;
    /** Cooldown multiplier per consecutive failure (adaptive backoff). */
    backoffFactor: z<number, number, "defined">;
    /** Cap on the effective backoff interval (ms). */
    backoffMaxMs: z<number, number, "defined">;
    /** Show browser notifications for auto-continue events. */
    notify: z<boolean, boolean, "defined">;
    /** Globally pause auto-continue: no live or scan send. */
    paused: z<boolean, boolean, "defined">;
    /** Persist choices by session, including an explicit return to the profile default. */
    sessionModes: z<import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, "defined">;
    /** Show the session mode selector in the conversation composer. */
    showComposerToggle: z<boolean, boolean, "defined">;
    /** Loop guard: detect a running turn spinning in place and restart it. */
    loopGuard: z<boolean, boolean, "defined">;
    /** A model message shorter than this many chars counts as a short sentence (loop signal). */
    loopShortChars: z<number, number, "defined">;
    /** Consecutive short sentences within this window (ms) with no tool call in between trip the loop guard. */
    loopWindowMs: z<number, number, "defined">;
    /** Consecutive short sentences trip the loop guard. */
    loopShortCount: z<number, number, "defined">;
    /** Consecutive identical assistant messages trip the loop guard (strongest signal; also used for streamed intra-message repetition). */
    loopRepeatText: z<number, number, "defined">;
    /** Consecutive identical tool calls with identical arguments AND results trip the loop guard. */
    loopToolRepeat: z<number, number, "defined">;
    /** Text sent after the loop guard cancels and restarts a turn (supports {tool}). */
    loopText: z<string, string, "defined">;
    /** Recover child (subagent / Agent Teams) sessions a restart interrupted by waking their root session once. */
    resumeInterruptedChildren: z<boolean, boolean, "defined">;
    /** Re-arm a goal a restart left `active` but `disarmed`, when its own session is resumed. */
    resumeGoals: z<boolean, boolean, "defined">;
    /** Also resume goals the user explicitly paused. Off by default: pausing is a human decision. */
    resumePausedGoals: z<boolean, boolean, "defined">;
    /** Hold network-error recoveries while the host is offline; waiting does not consume the retry budget. */
    pauseWhenOffline: z<boolean, boolean, "defined">;
    /** How often (ms) a held recovery re-checks connectivity. */
    offlineCheckMs: z<number, number, "defined">;
    /** Autonomous-loop round cap per session; 0 means unlimited. */
    loopMaxIterations: z<number, number, "defined">;
    /** Stop the autonomous loop when a completed turn's visible text contains this marker (empty = never). */
    loopStopMarker: z<string, string, "defined">;
}>>>, NoInfer<Schemastery.ObjectT<NoInfer<{
    /** Active browser/UI locale mirrored by the client. */
    locale: z<string, string, "defined">;
    /** Send continue messages with the plugin source instead of the legacy user source. */
    usePluginSource: z<boolean, boolean, "defined">;
    /** Text automatically sent after an interruption. */
    continueText: z<string, string, "defined">;
    /** Text sent when the output token ceiling is reached (same placeholders as `continueText`). */
    continueTextMaxTokens: z<string, string, "defined">;
    /** Resume observed model activity that completes without visible output. */
    resumeSilentTurns: z<boolean, boolean, "defined">;
    /** Resume interrupted subagent sessions when their main conversation has auto-continue enabled. Subagents never enter the autonomous loop. */
    resumeSubagentSessions: z<boolean, boolean, "defined">;
    /** Autonomous mode: hand the thread back to the agent after every completed turn, looping until the user stops it. The consecutive-failure cap only throttles failures, never successful completions. */
    resumeCompletedTurns: z<boolean, boolean, "defined">;
    /** Text sent to resume a silent turn (same placeholders as `continueText`). */
    continueTextSilent: z<string, string, "defined">;
    /** Text sent for each autonomous-loop continuation (same placeholders as `continueText`). */
    continueTextLoop: z<string, string, "defined">;
    /** Text sent when a turn is recovered after a harness restart closed it as interrupted. */
    continueTextInterrupted: z<string, string, "defined">;
    /** Text sent instead of a continue text (and its guard note) while the user has not answered the last `ask_user_question`. */
    continueTextQuestion: z<string, string, "defined">;
    /** Idempotency guard: inspect the last tool call before resuming and steer the model. */
    guardTools: z<boolean, boolean, "defined">;
    /** Guard text appended when the last tool call has no confirmed result (it may have partially executed). */
    guardPendingText: z<string, string, "defined">;
    /** Guard text appended when the last tool call completed successfully (don't rerun it). */
    guardDoneText: z<string, string, "defined">;
    /** Grace period after an interruption before auto-sending (ms). */
    graceMs: z<number, number, "defined">;
    /** Minimum interval between two auto-continues per session (ms). */
    cooldownMs: z<number, number, "defined">;
    /** Max consecutive auto-continues per session before stopping. */
    maxConsecutive: z<number, number, "defined">;
    /** Recover delayed interrupted sessions during the host startup window. */
    scanOnBoot: z<boolean, boolean, "defined">;
    /** Max eligible recoveries per scan pass (most recently active first). */
    scanLimit: z<number, number, "defined">;
    /** Interruption freshness and duration of startup polling (ms). */
    freshMs: z<number, number, "defined">;
    /** Log `[auto-continue]` lines to the browser console. */
    verbose: z<boolean, boolean, "defined">;
    /** Classify failures: auto-continue transient errors only; permanent ones are skipped and notified. */
    classify: z<boolean, boolean, "defined">;
    /** Provider-specific message/code/status fragments that explicitly count as retryable, one literal per line. */
    retryableErrorPatterns: z<string, string, "defined">;
    /** Cooldown multiplier per consecutive failure (adaptive backoff). */
    backoffFactor: z<number, number, "defined">;
    /** Cap on the effective backoff interval (ms). */
    backoffMaxMs: z<number, number, "defined">;
    /** Show browser notifications for auto-continue events. */
    notify: z<boolean, boolean, "defined">;
    /** Globally pause auto-continue: no live or scan send. */
    paused: z<boolean, boolean, "defined">;
    /** Persist choices by session, including an explicit return to the profile default. */
    sessionModes: z<import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, import("@deepseek-ai/cosmokit").Dict<"default" | "off" | "recover" | "loop", string>, "defined">;
    /** Show the session mode selector in the conversation composer. */
    showComposerToggle: z<boolean, boolean, "defined">;
    /** Loop guard: detect a running turn spinning in place and restart it. */
    loopGuard: z<boolean, boolean, "defined">;
    /** A model message shorter than this many chars counts as a short sentence (loop signal). */
    loopShortChars: z<number, number, "defined">;
    /** Consecutive short sentences within this window (ms) with no tool call in between trip the loop guard. */
    loopWindowMs: z<number, number, "defined">;
    /** Consecutive short sentences trip the loop guard. */
    loopShortCount: z<number, number, "defined">;
    /** Consecutive identical assistant messages trip the loop guard (strongest signal; also used for streamed intra-message repetition). */
    loopRepeatText: z<number, number, "defined">;
    /** Consecutive identical tool calls with identical arguments AND results trip the loop guard. */
    loopToolRepeat: z<number, number, "defined">;
    /** Text sent after the loop guard cancels and restarts a turn (supports {tool}). */
    loopText: z<string, string, "defined">;
    /** Recover child (subagent / Agent Teams) sessions a restart interrupted by waking their root session once. */
    resumeInterruptedChildren: z<boolean, boolean, "defined">;
    /** Re-arm a goal a restart left `active` but `disarmed`, when its own session is resumed. */
    resumeGoals: z<boolean, boolean, "defined">;
    /** Also resume goals the user explicitly paused. Off by default: pausing is a human decision. */
    resumePausedGoals: z<boolean, boolean, "defined">;
    /** Hold network-error recoveries while the host is offline; waiting does not consume the retry budget. */
    pauseWhenOffline: z<boolean, boolean, "defined">;
    /** How often (ms) a held recovery re-checks connectivity. */
    offlineCheckMs: z<number, number, "defined">;
    /** Autonomous-loop round cap per session; 0 means unlimited. */
    loopMaxIterations: z<number, number, "defined">;
    /** Stop the autonomous loop when a completed turn's visible text contains this marker (empty = never). */
    loopStopMarker: z<string, string, "defined">;
}>>>, "volatile">;
/**
 * Plugin body: start the single-instance engine and serve the status bridge.
 *
 * Configuration comes from this entry's own Loader config (merged with the
 * schema defaults by `resolveConfig`); the current harness exposes entry
 * config through the settings service instead of the legacy `register`/`get`
 * namespace API this plugin was originally written against.
 * @param ctx - host plugin context.
 * @param config - this entry's config (may be partial / absent → defaults).
 */
export declare function apply(ctx: Context, config?: AutoContinueEntryConfig): void;
