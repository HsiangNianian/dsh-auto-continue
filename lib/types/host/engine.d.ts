/**
 * Auto-continue engine — host half core (single instance).
 *
 * Runs inside the dsh host process, so there is exactly ONE engine regardless
 * of how many browser tabs are open — the multi-tab duplicate-send class of
 * bugs (issue #13) cannot exist by construction. Listens to the session event
 * firehose (`session/event`), sends through the agent registry
 * (`agent.followup`), cancels through `agent.cancel`, and reads configuration
 * injected by the entry (`apply`'s config argument, merged with schema
 * defaults by `resolveConfig`).
 *
 * All behavior is driven by the `auto-continue` entry config; every knob below
 * is user-configurable there.
 */
import type { Context } from '@deepseek-ai/cordis';
import type { SessionId } from '@deepseek-ai/dsh-session/types';
import { type AutoContinueConfig, type DayStats, type RecoveryAttempt, type SessionMode, type NotifyAction } from '../shared/core.ts';
import { type ConnectivityProbe } from './connectivity.ts';
/**
 * The completion marker counts only when the model writes it as a line of its
 * own, outside a fenced code block. Content the agent reads could otherwise be
 * echoed back verbatim — a quoted marker in prose or in a fenced snippet must
 * not be able to end the loop before the work is done.
 */
export declare function stopMarkerReported(text: string, marker: string): boolean;
/** 通知桥事件: host 引擎产生, browser 侧订阅展示(Notification / 动作按钮)。 */
export interface HostNotice {
    /** 稳定标识(供 browser 去重)。 */
    id: string;
    title: string;
    body: string;
    /** 会话 id(通知按钮「立即续跑 / 暂停该会话」作用于它)。 */
    sessionId: SessionId;
    actions: NotifyAction[];
    /** 产生时间。 */
    at: number;
}
export declare class AutoContinueRunner {
    private readonly ctx;
    private readonly getConfig;
    private readonly probe;
    private readonly states;
    /** Cached subagent lineage: session id -> direct parent id (undefined when the header has none). */
    private readonly parents;
    /** Sessions already identified as subagents, including event views without header metadata. */
    private readonly subagentSessions;
    private readonly pauseUntil;
    private dayStats;
    private readonly recoveryAttempts;
    private readonly notices;
    private readonly noticeListeners;
    private readonly stateListeners;
    private readonly prioritizedFollowups;
    /**
     * The last continuation this plugin queued per session. A host that fails a turn
     * before recording its user message puts that message back in the next-turn
     * queue; a later retry would otherwise leave it there to start a second turn
     * after recovery succeeds (#111). Matched by ID, never by text.
     */
    private readonly lastContinuation;
    /** In-flight cold-resume calls, aborted when the plugin unloads. */
    private readonly reviveControllers;
    /** Hand-offs waiting for a live main conversation: parent -> child -> text. */
    private readonly deferredHandoffs;
    private readonly disposeSessionEvents;
    private readonly disposeAssistantStreams;
    private readonly disposeInboxEvents;
    private disposed;
    private readonly bootScannedSessions;
    /** Also bound diagnostics when even an agent's session getter is unavailable. */
    private readonly bootScanErrors;
    /** 存储扫描已裁决的会话 id, 避免每轮重复冷读大日志。 */
    private readonly storedSwept;
    /** 子会话裁决独立记账: storedSwept 在 origin 判断之前就已标记, 不能复用。 */
    private readonly childSwept;
    /** 本轮已花掉的子会话观察配额(每轮重置, 子会话日志与主会话同等昂贵)。 */
    private childScanned;
    /** 本轮收集到的子会话中断, 按 root 主会话 id 归组。 */
    private readonly childInterrupts;
    /** 已唤醒过的 root 会话 → 上次唤醒覆盖的子会话签名, 防止每轮重复催同一批。 */
    private readonly childWoken;
    /** 已打印过「父链不可解析」的子会话, 避免 15 分钟扫描窗口内每轮重扫把日志刷爆。 */
    private readonly childDirtyLogged;
    /** 存储会话的连续观察/物化失败次数, 触达 SWEEP_MAX_FAILURES 后不再重试。 */
    private readonly storedSweepFailures;
    private storedSweepAnnounced;
    /** 本次启动已花掉的存储会话冷读配额(跨轮累计, 启动扫描窗口内不再重置)。 */
    private readonly storedReadIds;
    private storedBudgetLogged;
    private bootScanTimer;
    private wakeBootScan;
    private storedSweep;
    /**
     * 上一轮存储扫描已把所有会话裁决完(没有待重试的失败、配额外的子会话或待唤醒的 root)。
     * 之后不再每 3 秒重新列出全部存储会话——会话一多, 光列表就能把 CPU 顶满(issue #99)。
     * 设置变化或手动解除暂停会让被跳过的会话重新有资格, 那时清掉它再扫一轮。
     */
    private storedSweepSettled;
    /** 本轮扫描是否留下了要下一轮处理的会话。 */
    private storedSweepRetry;
    private readonly stopStoredSweep;
    /** 并发的断网挂起共用同一次连通性检测。 */
    private connectivityCheck;
    /**
     * Before a new continuation goes out, take this plugin's previous one off the
     * next-turn queue if it is still there: one recovery keeps one effective
     * continuation (#111). Only that message ID is removed; user messages stay,
     * whatever their text.
     */
    private dropStaleContinuation;
    /**
     * @param ctx - host plugin context (agents registry, session events).
     * @param getConfig - read the current resolved configuration (entry config).
     */
    constructor(ctx: Context, getConfig: () => AutoContinueConfig, probe?: ConnectivityProbe);
    private log;
    /** 对外(状态桥): 今日统计快照。 */
    todayStats(): DayStats;
    recentRecoveryAttempts(): RecoveryAttempt[];
    /** 对外(状态桥): 当前生效的会话级暂停列表。 */
    activePauses(): {
        sessionId: SessionId;
        until: number;
    }[];
    /** 对外(状态桥): 订阅通知事件(SSE 端点推送)。 */
    subscribeNotices(listener: () => void): () => void;
    /** 对外(状态桥): 订阅运行时状态变化(统计/暂停列表)。 */
    subscribeState(listener: () => void): () => void;
    private emitState;
    private sessionConfig;
    /**
     * The session's own mode, ignoring subagent inheritance. The stored-session
     * sweep and the restart hand-off (`resumeInterruptedChildren`) use this, so
     * turning live subagent recovery off never silently disables them.
     */
    private ownSessionConfig;
    configurationChanged(): void;
    /** 对外(状态桥): 消费待展示的通知。 */
    drainNotices(): HostNotice[];
    /** 通知动作(browser 通知按钮回传): 立即续跑 / 暂停该会话 / 解除暂停 / 清零统计。 */
    handleNoticeAction(sessionId: SessionId | undefined, action: string): void;
    dispose(): void;
    private state;
    /** Record a subagent session's lineage and its parent id when the header carries one. */
    private noteSubagent;
    /** Read durable origin from the live agent for direct action paths as well. */
    private isSubagent;
    /** Header origin, cached set or state flag; for paths that only have the session id. */
    private isSubagentSession;
    /**
     * Direct subagent parent id. DSH stores fork lineage in the same
     * `header.parentSession` field, so only a session whose header origin is
     * `subagent` may be followed upward: an ordinary ancestor (the visible main
     * conversation, even a forked one) is the top of the recovery lineage.
     */
    private parentOf;
    /** Explicit session mode stored for this exact id, if the user gave one. */
    private explicitMode;
    /**
     * A subagent's effective mode, or `undefined` when the lineage cannot be
     * verified. An intermediate parent that is no longer live (and was never seen
     * here) used to stop the walk early, fall back to the profile default and
     * resume a child whose main conversation is Off; refusing the send is safe.
     */
    private resolveSubagentMode;
    /** Whether the setting and the inherited main-chat mode allow live recovery for this child. */
    private subagentRecoveryEnabled;
    /** Modes children inherit from their main conversation, for the composer's display. */
    inheritedSubagentModes(): Record<string, SessionMode>;
    /**
     * Keep the lineage caches bounded on long-lived hosts. Once the cache grows,
     * entries for sessions that are no longer loaded are dropped; they are re-read
     * from the live header if the session comes back.
     */
    private pruneLineage;
    /** Mark a child session; drop only queued sends that its effective policy no longer allows. */
    private markSubagent;
    /** Pause deadline, including the parents' "pause this session 1h" for subagents. */
    private effectivePauseUntil;
    /** Whether this session sits below `ancestorId` in the subagent lineage (never fork lineage). */
    private isDescendantOf;
    /**
     * 事件入口(host 单实例): 预处理工具调用/结果/模型消息(护栏与循环信号),
     * 然后交给回合状态机。
     */
    private onHostEvent;
    private tracksOutput;
    private chunkVisible;
    /** Treat unknown block kinds conservatively: only reasoning and blank text are silent. */
    private hasVisibleContent;
    /** 从 assistant/message 事件提取纯文本。 */
    private assistantText;
    /** Check each text block of one assistant message independently so multi-step messages and unclosed code fences never bleed across boundaries. */
    private messageReportsStopMarker;
    /** Whether the user already queued a next-turn message while this turn was running. */
    private hasQueuedUserMessage;
    private assistantChunkText;
    private normalizedSegment;
    private isNearDuplicateSegment;
    private withinEditDistance;
    private noteStreamSegment;
    /**
     * 滚动窗口唯一率: 不看段长, 也不要求相邻, 所以短行交替复读(A/B/A/B)和短行
     * 连续复读都能命中。没有字母数字的段(分隔线、代码围栏、括号)不进窗口。
     * 返回 true 表示已打断。
     */
    private noteStreamWindow;
    /**
     * Live chunk path (0.3.0): mirrors the persisted `assistant/chunk` branch so
     * output tracking and the intra-message stream guard see the same frames.
     */
    private onStreamChunk;
    private onAssistantChunk;
    /** 记录相同文本期间的一次工具调用; 返回它是否是本轮没见过的新动作。 */
    private isNewSameTextCall;
    private onAssistantMessage;
    /** 两个循环信号的公共检查; 命中且本回合未打断过则打断。 */
    private checkLoop;
    /**
     * 打断运行中的回合: cancel(带来源标记)+ 进冷却。
     * 只有随后持久化的 turn/end 精确携带专属 hook cause 时,
     * 才会用 loopText 重启回合——DSH 的 first-cause 语义保证用户 Stop 优先。
     */
    private interruptLoop;
    private onSessionEvent;
    private onTurnFailure;
    /** 通知操作按钮与回调(「立即续跑」/「暂停该会话 1 小时」)。 */
    private notifyOptions;
    private onNotifyAction;
    /** 内存统计(host 单实例): 按今日桶累计。 */
    private bumpStat;
    /** 通知桥: 产生一条通知事件, SSE 端点推给 browser 侧展示。 */
    private notify;
    /** 恢复结果记账: 自动发送后窗口内的回合结束, 判定恢复成功或失败。 */
    private noteRecovery;
    /** 立即为该会话发送一次自动继续(无视冷却与连续上限; 由通知按钮触发)。 */
    resumeNow(sessionId: SessionId): Promise<void>;
    /** 本会话当前生效的冷却间隔(自适应退避)。 */
    private cooldownFor;
    private schedule;
    /**
     * 冷却期内的恢复: 等到冷却结束再重新调度。
     * 直接丢弃会让一次瞬时失败把会话搁置, 直到用户手动发消息才恢复。
     */
    private deferCooldownRetry;
    /** 按调度原因选择续跑模板: loop 重启、无输出回合、max-tokens、自主循环, 其余用通用继续文本。 */
    private templateFor;
    private cancelPending;
    /** Host-service facade used to cold-resume a disposed direct child. */
    private subagentPromptProvider;
    /** Attach the loader-provided subagent service; it may load after this plugin. */
    setSubagentPromptProvider(provider: (() => unknown) | undefined): void;
    private subagentPrompts;
    /** Copy for one child hand-off, built once so a deferred delivery matches. */
    private handoffText;
    /**
     * Revive a disposed child through the host's cold resume and deliver the
     * continuation to it. Falls back to the main-conversation hand-off when the
     * host cannot resume (no persistence, no live parent, not a direct child).
     * The child's own recovery mode decides; the parent only has to be alive to
     * authorize the call.
     */
    private reviveChild;
    /** Existing state of a session, without materializing one just to read it. */
    private parentState;
    /** Whether this session already has a continuation on the way. */
    private hasPendingSend;
    /**
     * Ask the child's main conversation to take over a failure the plugin cannot
     * repair itself: the child handle is gone, so only the root can continue it.
     * The main conversation's Off is respected because this writes a user message
     * into it; a child's own mode is never overridden by that Off for cold resume.
     */
    private handOffToParent;
    /**
     * Post a hand-off into the main conversation the same way a continuation is
     * sent: with the configured message source, and registered as our own echo so
     * the parent does not read it as the user stepping in (which would reset its
     * retry and loop counters and cancel whatever it had queued).
     */
    private sendHandoff;
    /** Keep one hand-off until its main conversation has a live agent again. */
    private deferHandoff;
    /** Deliver queued hand-offs once their main conversation is live again. */
    private flushDeferredHandoffs;
    private fire;
    private resetLoopIterations;
    /** 自主循环轮数上限: 触顶后静默停下, 每次触顶只提示一次。 */
    private loopCapReached;
    private checkConnectivity;
    /**
     * 网络类失败的续跑先过连通性检测: 断网时发出去必然再失败一次, 白白吃掉连续上限,
     * 等网络恢复时预算已耗尽。挂起期间不计次数, 每 offlineCheckMs 复检一次, 恢复后
     * 重新走 schedule(宽限、冷却照常)。手动续跑和非网络原因不受影响。
     */
    private fireWhenOnline;
    /**
     * 组装本次续跑消息: 模板填充 + 幂等护栏。
     * 护栏依据上一步工具调用的执行状态附加指引, 防止重跑副作用操作:
     * - 结果未确认(可能已部分执行)→ 提示先确认状态、不要重复执行
     * - 已确认成功 → 提示已完成、不要重复执行
     * - 已失败 → 不加护栏(重试工具本来就是目的)
     */
    private buildContinueText;
    /** 上一步工具调用的护栏状态(实时路径, 由 mux 帧维护)。 */
    private currentGuard;
    private bootScanLoop;
    /** Inspect newly available sessions; process each settled startup history once. */
    private scanInterrupted;
    /** Bound cold reads even if a backend ignores cancellation; release late leases. */
    private readStored;
    /**
     * 存储扫描: 枚举持久化会话, 把尾部命中恢复谓词的未加载会话物化为
     * live agent。宿主重启后 agent 仅在客户端打开会话时才懒加载, 不物化
     * 则启动扫描永远看不到它们; 谓词与上方扫描一致, 仅失败类原因。
     */
    /** 设置或暂停状态变了: 之前跳过的会话可能重新有资格, 允许存储扫描再跑一轮。 */
    private reopenStoredSweep;
    /** 扫一轮存储会话; 返回本轮是否走完(中途因截止、暂停或物化失败退出为 false)。 */
    private sweepStoredSessions;
    /** The optional projection checkpoint cache; absent on hosts that do not ship it. */
    private projectionCache;
    /**
     * 冷读排序提示: 投影检查点里的最近活动时间, 没有检查点时回退到会话创建时间。
     * 检查点只会落后于日志、不会超前, 所以这个数只用来排序, 不用来跳过会话。
     */
    private storedRecency;
    /**
     * 子会话裁决。子会话本身永不直接续跑(父代理权威, 见 README), 但启动扫描要
     * 知道它是否在重启时被打断, 才能在自己的 root 会话上补一次带清单的唤醒。
     * 独立 `childSwept` 记账与独立配额: 主扫描的 `storedSwept` 在 origin 判断
     * 之前就已标记, 复用它会让子会话永远扫不到, 也会吃掉主扫描的观察预算。
     */
    private sweepChild;
    /** 把本轮收集到的子会话中断转成 root 会话上的一次唤醒(同一批只催一次)。 */
    private wakeInterruptedChildren;
    /**
     * 在 root 会话上唤醒一次。只有在 root 自己是"干净终态"时才动手: 它若被打断,
     * 主扫描本来就会续跑它; 它若被用户手动停止, 唤醒就是幽灵回合。
     */
    private wakeRoot;
    /** 父会话只在"干净结束"或"被宿主关闭"时接受唤醒; 用户手动停止的绝不复活。 */
    private rootAcceptsWake;
    /** 发送需要 live agent; 存储会话沿既有物化路径拉起, 复用 preset 与模型回装。 */
    private ensureLiveAgent;
    /** 唤醒文本必须带会话级证据: 否则父会话看不到任何状态, 只会白跑一轮再回一句"都结束了"。 */
    private buildChildResumeText;
    /**
     * 重启会把 active goal 置为 disarmed(宿主卸载驱动的正常动作), 只有人类授权的
     * resume 能重新 arm; paused 则是人类的显式决定。两者都默认关闭。
     */
    private rearmGoal;
    private goals;
    /**
     * A paused or blocked goal is a decision to stop and wait; a continue sent anyway reads as the
     * user resuming it. `resumePausedGoals` is the user's standing permission to resume paused
     * goals, so it lets those through.
     */
    private heldGoalPhase;
    private goalHold;
    /** `heldGoalPhase` for a session without a live agent, read from its stored goal projection. */
    private storedGoalHold;
    /**
     * Continuations this plugin sent since the last message from the user, manual stop or turn
     * with visible output, read from the log so the consecutive cap survives a host restart.
     * Mirrors the in-memory count: a continuation right after a visible completion is a loop
     * round and does not count. With `usePluginSource` off a continuation is a `user` message
     * matching one of the configured continue texts, so a user message identical to one of them
     * is counted too; that can only stop recovery earlier, never later.
     */
    private continuationsInLog;
    /**
     * 按会话记录的 preset 组合把存储会话恢复为 live agent(镜像会话控制
     * 器的 adopt 路径: preset 挂载 + 会话已记录的模型选择回装)。模型选择
     * 以日志记录的 request-header 播种 agentOptions——{{model}}/{{provider}}
     * 提示变量与首次请求路由都读它, 驱动器还会因路由吻合而自行回装日志
     * 记录的 effort; 无落点(从未发过请求的会话)回落宿主默认。恢复时追
     * 加的合成 turn/end(`interrupted`)随后由常规扫描按既有关卡恢复。
     */
    private materializeStored;
    /** Captured identity only: even session.id can throw when the header is damaged. */
    private logBootScanFailure;
    /** 从历史事件恢复上一步工具调用状态(扫描路径的幂等护栏)。 */
    private applyGuardFromEvents;
}
