window.__ModuleLoader__.load({
	id: "dsh-client-auto-continue",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  pausedSessions: () => pausedSessions,
  readRecoveryAttempts: () => readRecoveryAttempts,
  readTodayStats: () => readTodayStats,
  resetTodayStats: () => resetTodayStats,
  unpauseSession: () => unpauseSession
});
module.exports = __toCommonJS(index_exports);

// src/shared/core.ts
function resolveLocale(locale) {
  if (typeof locale !== "string") return "en";
  if (/^zh(?:-|$)/i.test(locale)) return "zh";
  if (/^ru(?:-|$)/i.test(locale)) return "ru";
  if (/^ja(?:-|$)/i.test(locale)) return "ja";
  return "en";
}
var isSessionMode = (value) => value === "default" || value === "off" || value === "recover" || value === "loop";
function sessionMode(modes, sessionId) {
  return Object.prototype.hasOwnProperty.call(modes, sessionId) && isSessionMode(modes[sessionId]) ? modes[sessionId] : "default";
}
var LOCALIZED_TEXT_DEFAULTS = {
  zh: {
    continueText: "继续",
    continueTextMaxTokens: "继续",
    continueTextSilent: "继续。你上一轮只输出了内部推理, 既没有回复也没有调用工具, 用户什么都没看到。每一轮都要以工具调用或可见回复结束。",
    continueTextLoop: "继续",
    continueTextInterrupted: "继续。宿主在你上一轮运行期间重启了; 重启时未完成的工具调用已按「结果未知」收尾。从中断处继续, 重试可能有副作用的操作前先核实外部状态。",
    continueTextQuestion: "这是宿主重启后插件自动发送的消息, 不是用户的回复。你上一步向用户提出的问题因重启中断, 用户还没有回答。请重新提出同一个问题并等待回答, 不要替用户做决定。",
    guardPendingText: "(上一步工具「{tool}」可能未完成, 先确认状态再继续, 不要重复执行)",
    guardDoneText: "(上一步工具「{tool}」已完成, 结果: {result}; 不要重复执行, 直接继续)",
    loopText: "(检测到你可能陷入循环, 请停止重复刚才的动作, 换一种方式继续)"
  },
  en: {
    continueText: "Continue",
    continueTextMaxTokens: "Continue",
    continueTextSilent: "Continue. Your previous turn ended with internal reasoning only, with no message and no tool call, so nothing reached the user. Always finish a turn with a tool call or a visible answer.",
    continueTextLoop: "Continue",
    continueTextInterrupted: "Continue. The harness was restarted while your previous turn was still running; tool calls pending at the restart are recorded with unknown outcomes. Resume where you left off, verifying external state before retrying anything that may have side effects.",
    continueTextQuestion: "This message was sent automatically by the plugin after a harness restart; it is not the user's reply. The question you asked the user was cut off by the restart and has not been answered. Ask the same question again and wait for the answer; do not decide for the user.",
    guardPendingText: '(The previous tool "{tool}" may not have completed. Check its state before continuing and do not run it again.)',
    guardDoneText: '(The previous tool "{tool}" completed successfully. Result: {result}; do not run it again. Continue from there.)',
    loopText: "(You may be stuck in a loop. Stop repeating the last action and continue with a different approach.)"
  },
  ru: {
    continueText: "Продолжай",
    continueTextMaxTokens: "Продолжай",
    continueTextSilent: "Продолжай. Предыдущий ход закончился только внутренним рассуждением: ни ответа, ни вызова инструмента, поэтому пользователь ничего не увидел. Каждый ход должен заканчиваться вызовом инструмента или видимым ответом.",
    continueTextLoop: "Продолжай",
    continueTextInterrupted: "Продолжай. Хост перезапустился, пока предыдущий ход ещё выполнялся; вызовы инструментов, незавершённые на момент перезапуска, записаны с неизвестным результатом. Продолжай с места остановки, проверяя внешнее состояние перед повтором действий с возможными побочными эффектами.",
    continueTextQuestion: "Это сообщение плагин отправил автоматически после перезапуска хоста, это не ответ пользователя. Вопрос, который ты задал пользователю, прервался из-за перезапуска, и ответа на него ещё нет. Задай тот же вопрос снова и дождись ответа, не принимай решение за пользователя.",
    guardPendingText: "(Предыдущий инструмент «{tool}», возможно, не завершился. Проверь его состояние перед продолжением и не запускай его повторно.)",
    guardDoneText: "(Предыдущий инструмент «{tool}» завершился успешно. Результат: {result}; не запускай его повторно, продолжай с этого места.)",
    loopText: "(Похоже, ты застрял в цикле. Перестань повторять последнее действие и продолжай другим способом.)"
  },
  ja: {
    continueText: "続けて",
    continueTextMaxTokens: "続けて",
    continueTextSilent: "続けて。前のターンは内部の推論だけで終わり、返信もツール呼び出しもなかったため、ユーザーには何も表示されていません。ターンは必ずツール呼び出しか目に見える返信で終えてください。",
    continueTextLoop: "続けて",
    continueTextInterrupted: "続けて。前のターンの実行中にホストが再起動しました。再起動時に未完了だったツール呼び出しは「結果不明」として記録されています。中断したところから再開し、副作用のある操作をやり直す前に外部の状態を確認してください。",
    continueTextQuestion: "これはホストの再起動後にプラグインが自動で送ったメッセージで、ユーザーの返答ではありません。あなたがユーザーにした質問は再起動で中断され、まだ答えがありません。同じ質問をもう一度して、答えを待ってください。ユーザーの代わりに決めないでください。",
    guardPendingText: "(前のツール「{tool}」は完了していない可能性があります。続ける前に状態を確認し、再実行しないでください)",
    guardDoneText: "(前のツール「{tool}」は正常に完了しました。結果: {result}。再実行せず、そこから続けてください)",
    loopText: "(ループに陥っている可能性があります。直前の動作を繰り返すのをやめ、別の方法で続けてください)"
  }
};
var DEFAULT_CONFIG = {
  locale: "en",
  ...LOCALIZED_TEXT_DEFAULTS.en,
  usePluginSource: true,
  resumeSilentTurns: true,
  resumeSubagentSessions: false,
  resumeCompletedTurns: false,
  continueTextLoop: "",
  guardTools: true,
  graceMs: 3e3,
  cooldownMs: 2e4,
  maxConsecutive: 3,
  scanOnBoot: true,
  scanLimit: 8,
  freshMs: 15 * 60 * 1e3,
  verbose: true,
  classify: true,
  retryableErrorPatterns: "",
  backoffFactor: 2,
  backoffMaxMs: 3e5,
  notify: false,
  paused: false,
  sessionModes: {},
  showComposerToggle: true,
  loopGuard: true,
  loopShortChars: 40,
  loopWindowMs: 3e4,
  loopShortCount: 12,
  loopRepeatText: 4,
  loopToolRepeat: 5,
  resumeInterruptedChildren: false,
  resumeGoals: false,
  resumePausedGoals: false,
  pauseWhenOffline: true,
  offlineCheckMs: 15e3,
  loopMaxIterations: 0,
  loopStopMarker: ""
};
var RECOVERY_WINDOW_MS = 10 * 60 * 1e3;
var ECHO_WINDOW_MS = 10 * 60 * 1e3;

// src/client/locales.ts
var zh = {
  "chrome.saved": "所有更改已保存",
  "notification.title": "自动继续设置",
  "notification.enabled": "设置已保存，浏览器通知已开启。",
  "notification.disabled": "设置已保存，浏览器通知已关闭。",
  "notification.saved": "自动继续的设置已保存。",
  "notification.blocked": "设置已保存，但浏览器尚未允许通知。请在此网站的权限设置中允许通知。",
  "notification.unsupported": "设置已保存，当前浏览器不支持通知。",
  "notification.failed": "设置已保存，但浏览器通知未能发出。请检查网站和系统的通知权限。",
  "chrome.categories": "设置类别",
  "repo.star": "觉得好用的话，点个 Star 吧",
  "repo.link": "GitHub 仓库",
  "repo.aria": "在新标签页打开 HsiangNianian/dsh-auto-continue 的 GitHub 仓库",
  "category.general.title": "常规",
  "category.general.description": "控制自动继续的启停、显示和通知。",
  "category.recovery.title": "重试策略",
  "category.recovery.description": "设置等待时间、次数上限和错误分类。",
  "category.startup.title": "启动恢复",
  "category.startup.description": "DSH 重启后，找回最近中断的会话。",
  "category.prompts.title": "继续文本",
  "category.prompts.description": "留空使用内置文案，跟随 DSH 的界面语言。",
  "category.safety.title": "安全保护",
  "category.safety.description": "避免重复执行工具，识别并打断无效循环。",
  "category.status.title": "状态与日志",
  "category.status.description": "查看活动记录与暂停的会话。",
  "field.paused": "全局启用自动继续",
  "field.showComposerToggle": "在会话区显示自动继续开关",
  "field.showComposerToggleHint": "默认显示。隐藏控件不会改变会话模式；点击保存后生效。",
  "field.usePluginSource": "以插件来源发送继续消息",
  "field.usePluginSourceHint": "默认开启，标记为本插件来源，插件能可靠地认出自己的继续消息；关闭则沿用旧版用户消息来源。点击保存后生效。",
  "composer.label": "自动继续",
  "composer.mode": "自动继续模式",
  "composer.scope": "只控制当前会话，立即保存并同步到其他标签页。关闭后也不再自动打断循环。",
  "composer.default": "跟随默认",
  "composer.off": "关闭",
  "composer.recover": "仅故障恢复",
  "composer.loop": "自主循环",
  "composer.paused": "全局已暂停",
  "composer.unavailable": "等待宿主连接",
  "composer.reconnecting": "正在重新连接状态桥…当前显示的是上次的设置，重连后才能修改。",
  "composer.saving": "正在保存自动继续设置…",
  "composer.saveFailed": "保存失败，请重试",
  "field.pausedHint": "恢复意外中断的会话。关闭并保存后，全局暂停恢复并取消已排队的继续。循环守卫独立运行；如需停止自动打断，请同时关闭循环守卫。",
  "field.continueText": "继续文本",
  "field.continueTextHint": "中断后自动发送的消息内容。",
  "default.continueText": LOCALIZED_TEXT_DEFAULTS.zh.continueText,
  "field.continueTextMaxTokens": "超限时的继续文本",
  "field.continueTextMaxTokensHint": "达到输出 token 上限时自动发送的文本, 支持与继续文本相同的占位符。",
  "default.continueTextMaxTokens": LOCALIZED_TEXT_DEFAULTS.zh.continueTextMaxTokens,
  "field.resumeSilentTurns": "续跑无输出回合",
  "field.resumeSilentTurnsHint": "已观察到模型活动但没有可见输出时续跑；不把空回合、图片或扩展内容误判为静默，冷却与连续上限照常生效。",
  "field.resumeSubagentSessions": "续跑子代理会话",
  "field.resumeSubagentSessionsHint": "当子代理所属主会话启用自动继续时，自动续跑其中断的子代理会话。子代理不会进入自主循环、不会被循环守卫重启，也不会由启动扫描恢复。默认关闭。DSH 已释放子代理时，引擎会通过宿主的子代理服务从持久化会话冷恢复它；宿主无法恢复时，把失败交给主会话处理，并在主会话自行恢复期间保持安静。",
  "field.resumeCompletedTurns": "默认会话模式",
  "field.resumeCompletedTurnsHint": "用于未单独设置模式的会话。仅故障恢复继续中断和无输出回合；自主循环还会在正常完成后继续。无输出和失败回合仍计入连续重试次数。",
  "field.resumeInterruptedChildren": "重启后唤醒子代理会话",
  "field.resumeInterruptedChildrenHint": "DSH 重启后，将中断的子代理或团队成员会话清单发送给根会话，由其决定继续或收尾。默认关闭；你手动停止的根会话保持停止。",
  "field.resumeGoals": "重新武装被重启失活的 goal",
  "field.resumeGoalsHint": "会话被自动续跑时，把被宿主 disarm 的 active goal 重新 arm，让 goal 的自动继续轮能转起来。注意：这等于代替你做了授权，所以默认关闭。",
  "field.resumePausedGoals": "恢复被暂停的 goal",
  "field.resumePausedGoalsHint": "连你手动 pause 的 goal 也一并恢复（需同时开启「重新武装被重启失活的 goal」）。暂停通常是人的明确决定，非必要别开。",
  "field.pauseWhenOffline": "断网时暂停续跑",
  "field.pauseWhenOfflineHint": "网络类错误(连不上、DNS 失败、传输超时)续跑前先检测宿主是否联网；断网时挂起，不消耗连续次数，联网后自动继续。设了 HTTP(S)_PROXY 时只检查网卡。",
  "field.offlineCheckMs": "断网复检间隔 (ms)",
  "field.offlineCheckMsHint": "挂起期间多久重新检测一次网络，最小 1000。",
  "field.loopMaxIterations": "自主循环轮数上限",
  "field.loopMaxIterationsHint": "每个会话自主续跑的最多轮数，0 为不限制。到达上限后停下并提示一次；你发消息或重新开启循环后重新计数。",
  "field.loopStopMarker": "自主循环完成标记",
  "field.loopStopMarkerHint": "完成回合把这段文字单独写成一行时停止自主循环（留空则从不停止）。夹在句子里或代码块中的引用不算；模型按继续文本的要求在完成时原样写出该标记。",
  "field.continueTextLoop": "自主循环的继续文本",
  "field.continueTextLoopHint": "自主循环每次续跑时发送的文本。",
  "default.continueTextLoop": LOCALIZED_TEXT_DEFAULTS.zh.continueTextLoop,
  "field.continueTextSilent": "无输出回合的继续文本",
  "field.continueTextSilentHint": "回合只输出推理就结束时自动发送的文本, 支持与继续文本相同的占位符。",
  "default.continueTextSilent": LOCALIZED_TEXT_DEFAULTS.zh.continueTextSilent,
  "field.continueTextInterrupted": "宿主重启后恢复的继续文本",
  "field.continueTextInterruptedHint": "DSH 重启后恢复中断会话时发送的文本。",
  "default.continueTextInterrupted": LOCALIZED_TEXT_DEFAULTS.zh.continueTextInterrupted,
  "field.continueTextQuestion": "提问未获回答时的继续文本",
  "field.continueTextQuestionHint": "被打断的上一步是向用户提问(ask_user_question)且用户还没回答时, 改发这段文本, 不附护栏提示, 让模型重新提问并等待回答。",
  "default.continueTextQuestion": LOCALIZED_TEXT_DEFAULTS.zh.continueTextQuestion,
  "field.guardTools": "幂等护栏",
  "field.guardToolsHint": "继续前，工具结果未确认时提醒模型核实状态，已成功时提醒跳过该操作。",
  "field.guardPendingText": "结果未确认时的护栏文本",
  "field.guardPendingTextHint": "上一步工具可能已部分执行时附加到继续文本之后, 支持 {tool} 占位符。",
  "default.guardPendingText": LOCALIZED_TEXT_DEFAULTS.zh.guardPendingText,
  "field.guardDoneText": "工具已成功时的护栏文本",
  "field.guardDoneTextHint": "上一步工具已确认成功时附加到继续文本之后, 支持 {tool} 与 {result}(结果摘要)占位符。",
  "default.guardDoneText": LOCALIZED_TEXT_DEFAULTS.zh.guardDoneText,
  "field.graceMs": "宽限期 (ms)",
  "field.graceMsHint": "检测到中断后等待的时长; 期间宿主自行恢复则取消。",
  "field.cooldownMs": "冷却时间 (ms)",
  "field.cooldownMsHint": "同一会话两次恢复尝试的最小间隔。冷却期间失败会先等待冷却结束，再进入宽限期；正常完成后的自主循环不受此限制。",
  "field.maxConsecutive": "最大连续次数",
  "field.maxConsecutiveHint": "连续恢复尝试的上限；用户介入或回合成功且有可见输出后清零。正常完成后的自主循环不计入。",
  "field.scanOnBoot": "启动恢复扫描",
  "field.scanOnBootHint": "DSH 启动后，在扫描时间窗内查找并恢复近期中断的会话，包括当前未打开的会话。",
  "field.scanLimit": "扫描会话数",
  "field.scanLimitHint": "每次扫描最多恢复多少个符合条件的会话，优先最近活动的会话。",
  "field.freshMs": "扫描时间窗 (ms)",
  "field.freshMsHint": "恢复此时长内中断的会话；启动扫描也在此时长后结束。",
  "field.verbose": "详细日志",
  "field.verboseHint": "在 DSH 日志中记录自动继续活动，前缀为 [auto-continue]；使用 CLI 时可在运行 DSH 的终端查看。",
  "field.classify": "错误分类",
  "field.classifyHint": "仅自动恢复临时性错误(网络/超时/5xx 等); 认证/余额/模型不存在等永久性错误跳过并通知。",
  "field.retryableErrorPatterns": "自定义可恢复错误",
  "field.retryableErrorPatternsHint": "每行填写一个具体文本片段，忽略大小写。匹配错误码、HTTP 状态或消息后允许重试；宽泛片段也会重试认证、余额等原本跳过的错误。",
  "field.retryableErrorPatternsPlaceholder": "例如：Upstream rejected the request as invalid",
  "field.backoffFactor": "退避系数",
  "field.backoffFactorHint": "连续失败时冷却间隔的倍率(如 2 表示 20s→40s→80s 递增)。",
  "field.backoffMaxMs": "最大退避间隔 (ms)",
  "field.backoffMaxMsHint": "连续失败时，冷却间隔增长到此值后不再增加。",
  "field.notify": "浏览器通知",
  "field.notifyHint": "开启后，自动继续活动和设置保存成功时会通知；关闭并保存时也会收到确认。首次开启需允许浏览器通知。",
  "stats.title": "今日统计",
  "stats.sent": "自动继续",
  "stats.skipped": "跳过(永久错误)",
  "stats.recovered": "恢复成功",
  "stats.failed": "继续后仍失败",
  "stats.gaveUp": "停止(达上限)",
  "stats.looped": "循环打断",
  "field.loopGuard": "循环守卫",
  "field.loopGuardHint": "回合连续输出短句且无工具调用、重复文本或重复相同工具调用时，按以下阈值自动打断，并用循环提示文本重启。",
  "field.loopShortChars": "短句长度上限 (字符)",
  "field.loopShortCharsHint": "模型消息文本短于此值时计为一条短句。",
  "field.loopWindowMs": "短句时间窗 (ms)",
  "field.loopWindowMsHint": "仅统计此时间窗内的连续短句。",
  "field.loopShortCount": "连续短句阈值",
  "field.loopShortCountHint": "时间窗内连续多少条短句且期间无工具调用时判定空转循环。",
  "field.loopRepeatText": "相同消息重复次数",
  "field.loopRepeatTextHint": "连续输出相同消息达到此次数时打断，不限消息长度；也适用于单条流式消息内的重复段落。",
  "field.loopToolRepeat": "同工具重复次数",
  "field.loopToolRepeatHint": "工具、参数和结果均相同的连续调用达到此次数时打断。",
  "field.loopText": "循环提示文本",
  "field.loopTextHint": "打断后重启回合时发送的文本, 支持 {tool} 占位符。",
  "default.loopText": LOCALIZED_TEXT_DEFAULTS.zh.loopText,
  "stats.byCode": "按错误码统计",
  "stats.empty": "今天还没有自动继续记录。",
  "stats.reset": "清零",
  "recovery.title": "近期恢复尝试",
  "recovery.hint": "按会话汇总当前 DSH 最近 20 次恢复尝试，插件重启后清空，不含正常自主续跑。",
  "recovery.empty": "尚无恢复尝试。",
  "recovery.count": "窗口内尝试",
  "recovery.consecutive": "最近发送时连续次数",
  "recovery.latest": "最近原因",
  "recovery.reason.error": "请求错误",
  "recovery.reason.max-tokens": "输出上限",
  "recovery.reason.silent": "无可见输出",
  "recovery.reason.interrupted": "宿主重启中断",
  "recovery.reason.loop-guard": "循环守卫",
  "recovery.reason.manual": "手动立即续跑",
  "pause.title": "已暂停会话",
  "pause.none": "没有暂停中的会话。",
  "pause.clearAll": "全部解除",
  "pause.unpause": "解除",
  "pause.minutes": "分钟",
  "chrome.collapse": "收起设置",
  "chrome.expand": "展开设置",
  "chrome.unsaved": "未保存",
  "chrome.readOnly": "设置为只读，无法修改。",
  "chrome.unavailable": "设置暂不可用。",
  "chrome.saveFailed": "保存失败，修改已保留。请检查后重试。",
  "chrome.discard": "放弃",
  "chrome.saving": "保存中…",
  "chrome.save": "保存",
  "chrome.overridden": "已覆盖",
  "chrome.reset": "恢复默认",
  "chrome.invalidNumber": "请输入数字, 留空则使用默认值。",
  "chrome.inherit": "继承",
  "chrome.on": "开",
  "chrome.off": "关"
};
var en = {
  "chrome.saved": "All changes saved",
  "notification.title": "Auto-continue settings",
  "notification.enabled": "Settings saved. Browser notifications are on.",
  "notification.disabled": "Settings saved. Browser notifications are off.",
  "notification.saved": "Your auto-continue settings have been saved.",
  "notification.blocked": "Settings saved, but browser notifications are not allowed. Allow notifications in this site’s permissions.",
  "notification.unsupported": "Settings saved. This browser does not support notifications.",
  "notification.failed": "Settings saved, but the notification could not be sent. Check notification permissions for this site and your system.",
  "chrome.categories": "Settings categories",
  "repo.star": "Finding it useful? Leave a Star",
  "repo.link": "GitHub repo",
  "repo.aria": "Open HsiangNianian/dsh-auto-continue on GitHub in a new tab",
  "category.general.title": "General",
  "category.general.description": "Control automatic recovery, visibility, and notifications.",
  "category.recovery.title": "Retry strategy",
  "category.recovery.description": "Set wait times, retry limits, and error classification.",
  "category.startup.title": "Startup recovery",
  "category.startup.description": "Find recently interrupted sessions when DSH restarts.",
  "category.prompts.title": "Continue text",
  "category.prompts.description": "Leave blank for built-in text in the current DSH language.",
  "category.safety.title": "Safety",
  "category.safety.description": "Avoid duplicate tool actions and break unproductive loops.",
  "category.status.title": "Status and logs",
  "category.status.description": "View activity and paused sessions.",
  "field.paused": "Enable auto-continue globally",
  "field.showComposerToggle": "Show auto-continue switch in the composer",
  "field.showComposerToggleHint": "Shown by default. Hiding the control does not change session modes. Click Save to apply.",
  "field.usePluginSource": "Send continue messages with plugin source",
  "field.usePluginSourceHint": "On by default: messages are marked as coming from this plugin, so it reliably recognizes its own continues. Turn off to use the legacy user-message source. Click Save to apply.",
  "composer.label": "Auto-continue",
  "composer.mode": "Auto-continue mode",
  "composer.scope": "Only affects this session. Saved immediately and synced across tabs. Off also disables loop-guard interruptions here.",
  "composer.default": "Follow default",
  "composer.off": "Off",
  "composer.recover": "Recovery only",
  "composer.loop": "Autonomous loop",
  "composer.paused": "Globally paused",
  "composer.unavailable": "Waiting for host",
  "composer.reconnecting": "Reconnecting to the host… Showing the last known setting; changes are available again once reconnected.",
  "composer.saving": "Saving auto-continue setting…",
  "composer.saveFailed": "Could not save. Try again.",
  "field.pausedHint": "Resume interrupted sessions. Turn off and save to pause recovery globally and cancel queued continuations. The loop guard stays active; turn it off separately to stop automatic interruptions.",
  "field.continueText": "Continue text",
  "field.continueTextHint": "Message automatically sent after an interruption.",
  "default.continueText": LOCALIZED_TEXT_DEFAULTS.en.continueText,
  "field.continueTextMaxTokens": "Continue text (max tokens)",
  "field.continueTextMaxTokensHint": "Text sent when the output token ceiling is reached; same placeholders as the continue text.",
  "default.continueTextMaxTokens": LOCALIZED_TEXT_DEFAULTS.en.continueTextMaxTokens,
  "field.resumeSilentTurns": "Resume silent turns",
  "field.resumeSilentTurnsHint": "Resume observed model activity without visible output. No-op turns, images and extension blocks are not treated as silent; cooldown and retry limits still apply.",
  "field.resumeSubagentSessions": "Resume subagent sessions",
  "field.resumeSubagentSessionsHint": "Auto-continue interrupted subagent sessions when their main conversation has auto-continue enabled. Subagents never start the autonomous loop, are never loop-guard restarted, and are not recovered by the startup scan. Off by default. When DSH already disposed the subagent, the engine cold-resumes it from its persisted session through the host subagent service; if the host cannot resume it, the failure is handed to the main conversation, staying silent while that conversation recovers itself.",
  "field.resumeCompletedTurns": "Default session mode",
  "field.resumeCompletedTurnsHint": "Applies to sessions without their own mode. Recovery only resumes interruptions and silent turns; autonomous loop also continues after normal completions. Silent and failed turns still count toward the consecutive retry limit.",
  "field.resumeInterruptedChildren": "Wake child sessions after restart",
  "field.resumeInterruptedChildrenHint": "After DSH restarts, send the root session a list of interrupted subagent or team-member sessions so it can continue or wrap up their work. Off by default; root sessions you stopped manually stay stopped.",
  "field.resumeGoals": "Re-arm goals disarmed by a restart",
  "field.resumeGoalsHint": "When a session is auto-continued, re-arm an active goal that the host disarmed so its continuation rounds can run again. This authorizes on your behalf, so it is off by default.",
  "field.resumePausedGoals": "Resume paused goals",
  "field.resumePausedGoalsHint": "Also resume goals you paused by hand (requires “Re-arm goals disarmed by a restart” to be on as well). Pausing is normally a deliberate human decision; leave this off unless you want it.",
  "field.pauseWhenOffline": "Pause while offline",
  "field.pauseWhenOfflineHint": "Before retrying a network error (unreachable host, DNS failure, transport timeout), check that the host is online. While offline the retry waits without using up consecutive attempts, then continues once the network is back. With HTTP(S)_PROXY set, only network interfaces are checked.",
  "field.offlineCheckMs": "Offline re-check interval (ms)",
  "field.offlineCheckMsHint": "How often a held retry checks the network again. Minimum 1000.",
  "field.loopMaxIterations": "Autonomous loop round limit",
  "field.loopMaxIterationsHint": "Maximum autonomous rounds per session; 0 means no limit. When reached, the loop stops and tells you once; sending a message or turning the loop back on starts the count over.",
  "field.loopStopMarker": "Autonomous loop stop marker",
  "field.loopStopMarkerHint": "Stop the autonomous loop when a completed turn writes this literal on a line of its own (empty never stops). A marker that is only quoted — mid-sentence or inside a fenced code block — does not count. The model writes the marker verbatim when it considers the task done, as the continue text instructs.",
  "field.continueTextLoop": "Continue text (autonomous loop)",
  "field.continueTextLoopHint": "Text sent on each autonomous-loop continuation.",
  "default.continueTextLoop": LOCALIZED_TEXT_DEFAULTS.en.continueTextLoop,
  "field.continueTextSilent": "Continue text (silent turn)",
  "field.continueTextSilentHint": "Text sent when a turn ends with reasoning only; same placeholders as the continue text.",
  "default.continueTextSilent": LOCALIZED_TEXT_DEFAULTS.en.continueTextSilent,
  "field.continueTextInterrupted": "Continue text (after harness restart)",
  "field.continueTextInterruptedHint": "Text sent when resuming an interrupted session after DSH restarts.",
  "default.continueTextInterrupted": LOCALIZED_TEXT_DEFAULTS.en.continueTextInterrupted,
  "field.continueTextQuestion": "Continue text (unanswered question)",
  "field.continueTextQuestionHint": "Sent instead, without a guard note, when the interrupted step was a question to the user (ask_user_question) that has not been answered, so the model asks again and waits.",
  "default.continueTextQuestion": LOCALIZED_TEXT_DEFAULTS.en.continueTextQuestion,
  "field.guardTools": "Idempotency guard",
  "field.guardToolsHint": "Before resuming, remind the model to check unconfirmed tool results or skip an action that already succeeded.",
  "field.guardPendingText": "Guard text (unconfirmed result)",
  "field.guardPendingTextHint": "Appended when the last tool may have partially executed; supports the {tool} placeholder.",
  "default.guardPendingText": LOCALIZED_TEXT_DEFAULTS.en.guardPendingText,
  "field.guardDoneText": "Guard text (tool succeeded)",
  "field.guardDoneTextHint": "Appended when the last tool is confirmed done; supports {tool} and {result} (result excerpt).",
  "default.guardDoneText": LOCALIZED_TEXT_DEFAULTS.en.guardDoneText,
  "field.graceMs": "Grace period (ms)",
  "field.graceMsHint": "Wait after an interruption; cancelled if the host recovers on its own.",
  "field.cooldownMs": "Cooldown (ms)",
  "field.cooldownMsHint": "Minimum interval between recovery attempts in the same session. Failures during cooldown wait until it ends, then enter the grace period. Autonomous continuations after normal completions are exempt.",
  "field.maxConsecutive": "Max consecutive",
  "field.maxConsecutiveHint": "Limit on consecutive recovery attempts. Resets on user intervention or a successful turn with visible output. Autonomous continuations after normal completions do not count.",
  "field.scanOnBoot": "Scan on host startup",
  "field.scanOnBootHint": "When DSH starts, find and resume recently interrupted sessions within the scan window, including sessions that are not currently open.",
  "field.scanLimit": "Scan limit",
  "field.scanLimitHint": "Maximum eligible sessions to recover per pass, most recently active first.",
  "field.freshMs": "Scan window (ms)",
  "field.freshMsHint": "Resume sessions interrupted within this duration. The startup scan also ends after this duration.",
  "field.verbose": "Verbose logs",
  "field.verboseHint": "Record auto-continue activity in DSH logs with the [auto-continue] prefix. CLI users can view them in the terminal running DSH.",
  "field.classify": "Classify errors",
  "field.classifyHint": "Auto-resume transient failures only (network/timeout/5xx…); auth, balance and model errors are skipped and notified.",
  "field.retryableErrorPatterns": "Custom retryable errors",
  "field.retryableErrorPatternsHint": "Enter one specific text fragment per line, ignoring case. A match in the error code, HTTP status, or message allows a retry. Broad fragments can also retry normally skipped authentication or balance errors.",
  "field.retryableErrorPatternsPlaceholder": "For example: Upstream rejected the request as invalid",
  "field.backoffFactor": "Backoff factor",
  "field.backoffFactorHint": "Cooldown multiplier per consecutive failure (2 = 20s→40s→80s…).",
  "field.backoffMaxMs": "Max backoff (ms)",
  "field.backoffMaxMsHint": "Cooldown stops increasing at this value after consecutive failures.",
  "field.notify": "Browser notifications",
  "field.notifyHint": "When enabled, notify about auto-continue activity and successful settings saves. Turning this off and saving also sends a confirmation. Allow browser notifications when first enabling it.",
  "stats.title": "Today's stats",
  "stats.sent": "Auto-continued",
  "stats.skipped": "Skipped (permanent)",
  "stats.recovered": "Recovered",
  "stats.failed": "Failed after",
  "stats.gaveUp": "Gave up (cap)",
  "stats.looped": "Loops broken",
  "field.loopGuard": "Loop guard",
  "field.loopGuardHint": "Interrupt turns that produce consecutive short sentences without tool calls, repeat text, or repeat identical tool calls at the thresholds below. Restart with the loop text.",
  "field.loopShortChars": "Short-sentence max (chars)",
  "field.loopShortCharsHint": "A model message shorter than this counts as a short sentence.",
  "field.loopWindowMs": "Short-sentence window (ms)",
  "field.loopWindowMsHint": "Count consecutive short sentences only within this window.",
  "field.loopShortCount": "Short-sentence threshold",
  "field.loopShortCountHint": "How many consecutive short sentences inside the window, with no tool call, trip the loop guard.",
  "field.loopRepeatText": "Identical message count",
  "field.loopRepeatTextHint": "Interrupt after this many consecutive identical messages, regardless of length. Also applies to repeated paragraphs within a single streamed message.",
  "field.loopToolRepeat": "Same-tool repeat count",
  "field.loopToolRepeatHint": "Interrupt after this many consecutive calls with the same tool, arguments, and results.",
  "field.loopText": "Loop text",
  "field.loopTextHint": "Text sent after the loop guard restarts a turn; supports the {tool} placeholder.",
  "default.loopText": LOCALIZED_TEXT_DEFAULTS.en.loopText,
  "stats.byCode": "By error code",
  "stats.empty": "No auto-continue activity today.",
  "stats.reset": "Reset",
  "recovery.title": "Recent recovery attempts",
  "recovery.hint": "The last 20 recovery attempts for this DSH instance, grouped by session. Cleared when the plugin restarts; normal autonomous continuations are excluded.",
  "recovery.empty": "No recovery attempts yet.",
  "recovery.count": "Attempts in window",
  "recovery.consecutive": "Consecutive at last send",
  "recovery.latest": "Latest reason",
  "recovery.reason.error": "Request error",
  "recovery.reason.max-tokens": "Output limit",
  "recovery.reason.silent": "No visible output",
  "recovery.reason.interrupted": "Host restart interruption",
  "recovery.reason.loop-guard": "Loop guard",
  "recovery.reason.manual": "Manual resume",
  "pause.title": "Paused sessions",
  "pause.none": "No sessions paused.",
  "pause.clearAll": "Clear all",
  "pause.unpause": "Resume",
  "pause.minutes": "min",
  "chrome.collapse": "Hide settings",
  "chrome.expand": "Show settings",
  "chrome.unsaved": "Unsaved",
  "chrome.readOnly": "Settings are read-only.",
  "chrome.unavailable": "Settings are unavailable.",
  "chrome.saveFailed": "Could not save. Your edits are still here; review them and try again.",
  "chrome.discard": "Discard",
  "chrome.saving": "Saving…",
  "chrome.save": "Save",
  "chrome.overridden": "Overridden",
  "chrome.reset": "Reset to default",
  "chrome.invalidNumber": "Enter a number, or leave blank to use the default.",
  "chrome.inherit": "Inherit",
  "chrome.on": "On",
  "chrome.off": "Off"
};
var ru = {
  "chrome.saved": "Все изменения сохранены",
  "notification.title": "Настройки авто-продолжения",
  "notification.enabled": "Настройки сохранены. Уведомления браузера включены.",
  "notification.disabled": "Настройки сохранены. Уведомления браузера выключены.",
  "notification.saved": "Настройки авто-продолжения сохранены.",
  "notification.blocked": "Настройки сохранены, но браузер не разрешает уведомления. Разрешите уведомления в настройках этого сайта.",
  "notification.unsupported": "Настройки сохранены. Этот браузер не поддерживает уведомления.",
  "notification.failed": "Настройки сохранены, но уведомление не удалось отправить. Проверьте разрешения на уведомления для сайта и в системе.",
  "chrome.categories": "Категории настроек",
  "repo.star": "Понравилось? Поставьте звезду",
  "repo.link": "Репозиторий GitHub",
  "repo.aria": "Открыть HsiangNianian/dsh-auto-continue на GitHub в новой вкладке",
  "category.general.title": "Общие",
  "category.general.description": "Управление запуском, отображением и уведомлениями авто-продолжения.",
  "category.recovery.title": "Стратегия повторов",
  "category.recovery.description": "Время ожидания, лимиты повторов и классификация ошибок.",
  "category.startup.title": "Восстановление при запуске",
  "category.startup.description": "Поиск недавно прерванных сессий после перезапуска DSH.",
  "category.prompts.title": "Текст продолжения",
  "category.prompts.description": "Оставьте пустым, чтобы использовать встроенный текст на текущем языке DSH.",
  "category.safety.title": "Защита",
  "category.safety.description": "Защита от повторного выполнения инструментов и разрыв холостых циклов.",
  "category.status.title": "Состояние и журнал",
  "category.status.description": "Активность и приостановленные сессии.",
  "field.paused": "Включить авто-продолжение глобально",
  "field.showComposerToggle": "Показывать переключатель авто-продолжения в поле ввода",
  "field.showComposerToggleHint": "Показывается по умолчанию. Скрытие не меняет режимы сессий. Применится после нажатия «Сохранить».",
  "composer.label": "Авто-продолжение",
  "composer.mode": "Режим авто-продолжения",
  "composer.scope": "Действует только на эту сессию: сохраняется сразу и синхронизируется между вкладками. «Выключено» также отключает здесь прерывания защитой от циклов.",
  "composer.default": "Как по умолчанию",
  "composer.off": "Выключено",
  "composer.recover": "Только восстановление",
  "composer.loop": "Автономный цикл",
  "composer.paused": "Приостановлено глобально",
  "composer.unavailable": "Ожидание хоста",
  "composer.reconnecting": "Переподключение к хосту… Показана последняя известная настройка; изменить её можно после переподключения.",
  "composer.saving": "Сохранение авто-продолжения…",
  "composer.saveFailed": "Не удалось сохранить. Повторите попытку.",
  "field.pausedHint": "Восстанавливать прерванные сессии. Выключите и сохраните, чтобы приостановить восстановление глобально и отменить запланированные продолжения. Защита от циклов продолжает работать; чтобы остановить автоматические прерывания, отключите её отдельно.",
  "field.continueText": "Текст продолжения",
  "field.continueTextHint": "Сообщение, автоматически отправляемое после прерывания.",
  "default.continueText": LOCALIZED_TEXT_DEFAULTS.ru.continueText,
  "field.continueTextMaxTokens": "Текст продолжения (лимит токенов)",
  "field.continueTextMaxTokensHint": "Отправляется при достижении лимита выходных токенов; те же подстановки, что и в тексте продолжения.",
  "default.continueTextMaxTokens": LOCALIZED_TEXT_DEFAULTS.ru.continueTextMaxTokens,
  "field.resumeSilentTurns": "Продолжать ходы без вывода",
  "field.resumeSilentTurnsHint": "Продолжать при наблюдаемой активности модели без видимого вывода. Пустые ходы, изображения и блоки расширений тихими не считаются; задержка и лимиты повторов действуют.",
  "field.resumeSubagentSessions": "Продолжать сессии субагентов",
  "field.resumeSubagentSessionsHint": "Автоматически продолжать прерванные сессии субагентов, если в их основном диалоге включено авто-продолжение. Субагенты не запускают автономный цикл, не перезапускаются защитой от циклов и не восстанавливаются сканированием при запуске. По умолчанию выключено. Если DSH уже освободил субагент, движок холодно поднимает его из сохранённой сессии через сервис субагентов хоста; когда хост не может его поднять, сбой передаётся основному диалогу, и пока тот восстанавливается сам, передача молчит.",
  "field.resumeCompletedTurns": "Режим сессии по умолчанию",
  "field.resumeCompletedTurnsHint": "Для сессий без собственного режима. «Только восстановление» не трогает обычные завершения; «Автономный цикл» продолжает после них. Тихие и неудачные ходы по-прежнему расходуют бюджет повторов.",
  "field.continueTextLoop": "Текст продолжения (автономный цикл)",
  "field.continueTextLoopHint": "Текст, отправляемый при каждом продолжении автономного цикла.",
  "default.continueTextLoop": LOCALIZED_TEXT_DEFAULTS.ru.continueTextLoop,
  "field.continueTextSilent": "Текст продолжения (ход без вывода)",
  "field.continueTextSilentHint": "Текст, отправляемый, когда ход заканчивается только рассуждениями; те же подстановки, что и в тексте продолжения.",
  "default.continueTextSilent": LOCALIZED_TEXT_DEFAULTS.ru.continueTextSilent,
  "field.continueTextInterrupted": "Текст продолжения (после перезапуска хоста)",
  "field.continueTextInterruptedHint": "Текст, отправляемый, когда сканирование при запуске продолжает сессию, прерванную перезапуском; по умолчанию объясняет перезапуск и просит сверять состояние перед повтором.",
  "default.continueTextInterrupted": LOCALIZED_TEXT_DEFAULTS.ru.continueTextInterrupted,
  "field.continueTextQuestion": "Текст продолжения (вопрос без ответа)",
  "field.continueTextQuestionHint": "Отправляется вместо обычного текста и без заметки защиты, если прерванным шагом был вопрос пользователю (ask_user_question), на который ещё нет ответа: модель задаёт вопрос снова и ждёт ответа.",
  "default.continueTextQuestion": LOCALIZED_TEXT_DEFAULTS.ru.continueTextQuestion,
  "field.guardTools": "Защита от повторного выполнения",
  "field.guardToolsHint": "Перед продолжением проверяет последний вызов инструмента: если результат не подтверждён, просит сначала проверить состояние; если вызов успешен — не повторять его. Помогает не дублировать коммиты и вызовы API.",
  "field.guardPendingText": "Текст защиты (результат не подтверждён)",
  "field.guardPendingTextHint": "Добавляется, если последний инструмент мог выполниться частично; поддерживает подстановку {tool}.",
  "default.guardPendingText": LOCALIZED_TEXT_DEFAULTS.ru.guardPendingText,
  "field.guardDoneText": "Текст защиты (инструмент выполнен)",
  "field.guardDoneTextHint": "Добавляется, если последний инструмент подтверждённо выполнен; поддерживает подстановки {tool} и {result} (фрагмент результата).",
  "default.guardDoneText": LOCALIZED_TEXT_DEFAULTS.ru.guardDoneText,
  "field.graceMs": "Период ожидания (мс)",
  "field.graceMsHint": "Пауза после прерывания; отменяется, если хост восстановится сам.",
  "field.cooldownMs": "Задержка перед повтором (мс)",
  "field.cooldownMsHint": "Минимальный интервал между попытками восстановления; сбои в этот период ждут остаток интервала, затем — период ожидания. Обычные передачи автономного цикла от этого освобождены.",
  "field.maxConsecutive": "Максимум подряд",
  "field.maxConsecutiveHint": "Лимит последовательных попыток восстановления; сбрасывается при вмешательстве пользователя или завершении хода с видимым выводом. Обычные передачи автономного цикла не считаются.",
  "field.scanOnBoot": "Сканирование при запуске хоста",
  "field.scanOnBootHint": "Ждать поздно загружаемые прерванные сессии в окне сканирования при запуске; сохранённые сессии, которые хост не перезагрузил, тоже материализуются и проверяются; каждая готовая сессия проверяется один раз.",
  "field.scanLimit": "Лимит сканирования",
  "field.scanLimitHint": "Сколько подходящих сессий восстанавливать за проход; сначала самые недавно активные.",
  "field.freshMs": "Окно сканирования (мс)",
  "field.freshMsHint": "Учитываются только прерывания в этом окне; опрос при запуске тоже прекращается по его истечении.",
  "field.verbose": "Подробный журнал",
  "field.verboseHint": "Записывать активность движка в журнал хоста DSH с префиксом [auto-continue]; при работе через CLI эти строки видны в терминале, где запущен DSH.",
  "field.classify": "Классификация ошибок",
  "field.classifyHint": "Автоматически восстанавливать только временные сбои (сеть, тайм-аут, 5xx…); ошибки авторизации, баланса и модели пропускаются с уведомлением.",
  "field.retryableErrorPatterns": "Свои восстанавливаемые ошибки",
  "field.retryableErrorPatternsHint": "По одному литеральному фрагменту на строку без учёта регистра. Совпадение с кодом ошибки, HTTP-статусом или сообщением переопределяет встроенную классификацию. Указывайте только стабильный текст провайдера; широкие совпадения также запускают повтор для обычно пропускаемых ошибок аутентификации и баланса.",
  "field.retryableErrorPatternsPlaceholder": "Например: Upstream rejected the request as invalid",
  "field.backoffFactor": "Коэффициент задержки",
  "field.backoffFactorHint": "Множитель задержки при повторных сбоях (2 = 20 с → 40 с → 80 с…).",
  "field.backoffMaxMs": "Максимальная задержка (мс)",
  "field.backoffMaxMsHint": "Верхняя граница адаптивной задержки.",
  "field.notify": "Уведомления браузера",
  "field.notifyHint": "Уведомлять о событиях авто-продолжения и успешном сохранении настроек. Сохранение изменения этого параметра тоже подтверждает его состояние. При первом включении нужно разрешить уведомления в браузере.",
  "stats.title": "Статистика за сегодня",
  "stats.sent": "Авто-продолжений",
  "stats.skipped": "Пропущено (постоянные)",
  "stats.recovered": "Восстановлено",
  "stats.failed": "Сбоев после продолжения",
  "stats.gaveUp": "Остановлено (лимит)",
  "stats.looped": "Разорвано циклов",
  "field.loopGuard": "Защита от циклов",
  "field.loopGuardHint": "Распознаёт холостой ход: много коротких фраз без вызовов инструментов, повторяющиеся абзацы в одном потоковом сообщении или повтор одного инструмента — затем отменяет ход и перезапускает его с текстом цикла.",
  "field.loopShortChars": "Макс. длина короткой фразы (символов)",
  "field.loopShortCharsHint": "Сообщение модели короче этого значения считается короткой фразой (признак холостого хода).",
  "field.loopWindowMs": "Окно коротких фраз (мс)",
  "field.loopWindowMsHint": "Короткие фразы должны идти подряд внутри этого окна; обычные рассуждения, растянутые во времени, не считаются.",
  "field.loopShortCount": "Порог коротких фраз",
  "field.loopShortCountHint": "Сколько коротких фраз подряд в окне без вызова инструмента запускают защиту от циклов.",
  "field.loopRepeatText": "Порог одинаковых сообщений",
  "field.loopRepeatTextHint": "Сколько одинаковых сообщений подряд запускают защиту (сильнейший признак, любая длина; также используется для повторяющихся абзацев внутри одного потокового сообщения).",
  "field.loopToolRepeat": "Порог повторов инструмента",
  "field.loopToolRepeatHint": "Сколько вызовов одного инструмента с одинаковыми аргументами и результатом подряд запускают защиту; изменение аргументов или результата считается прогрессом.",
  "field.loopText": "Текст цикла",
  "field.loopTextHint": "Отправляется после перезапуска хода защитой от циклов; поддерживает подстановку {tool}.",
  "default.loopText": LOCALIZED_TEXT_DEFAULTS.ru.loopText,
  "stats.byCode": "По коду ошибки",
  "stats.empty": "Сегодня ещё не было авто-продолжений.",
  "stats.reset": "Сбросить",
  "recovery.title": "Недавние попытки восстановления",
  "recovery.hint": "Счётчики по сессиям для последних 20 подсказок восстановления на этом хосте; очищаются при перезапуске плагина. Обычные автономные продолжения не учитываются. Отправленная подсказка не означает завершения задачи. Если восстановление повторяется, проверьте диалог и подумайте о передаче в новую сессию.",
  "recovery.empty": "Попыток восстановления пока нет.",
  "recovery.count": "Попыток в окне",
  "recovery.consecutive": "Подряд при последней отправке",
  "recovery.latest": "Последняя причина",
  "recovery.reason.error": "Ошибка запроса",
  "recovery.reason.max-tokens": "Лимит вывода",
  "recovery.reason.silent": "Нет видимого вывода",
  "recovery.reason.interrupted": "Прерывание при перезапуске хоста",
  "recovery.reason.loop-guard": "Защита от циклов",
  "recovery.reason.manual": "Ручное продолжение",
  "pause.title": "Приостановленные сессии",
  "pause.none": "Нет приостановленных сессий.",
  "pause.clearAll": "Снять все",
  "pause.unpause": "Продолжить",
  "pause.minutes": "мин",
  "chrome.collapse": "Скрыть настройки",
  "chrome.expand": "Показать настройки",
  "chrome.unsaved": "Не сохранено",
  "chrome.readOnly": "В этом развёртывании настройки доступны только для чтения.",
  "chrome.unavailable": "Настройки недоступны.",
  "chrome.saveFailed": "Развёртывание не приняло эти значения; они оставлены, чтобы вы их исправили.",
  "chrome.discard": "Отменить",
  "chrome.saving": "Сохранение…",
  "chrome.save": "Сохранить",
  "chrome.overridden": "Изменено",
  "chrome.reset": "Сбросить",
  "chrome.invalidNumber": "Введите число или оставьте поле пустым, чтобы использовать значение по умолчанию.",
  "chrome.inherit": "Наследовать",
  "chrome.on": "Вкл",
  "chrome.off": "Выкл",
  "field.usePluginSource": "Отправлять сообщения автопродолжения с меткой плагина",
  "field.usePluginSourceHint": "По умолчанию включено: сообщения помечаются как пришедшие от плагина, и он надёжно узнаёт свои продолжения. Выключите, чтобы вернуть обычный источник «сообщение пользователя». Нажмите «Сохранить», чтобы применить.",
  "field.resumeInterruptedChildren": "Будить дочерние сессии после перезапуска",
  "field.resumeInterruptedChildrenHint": "Когда стартовый скан находит сессию субагента или участника команды, прерванную перезапуском, родительской сессии отправляется одно сообщение со списком таких детей, чтобы родитель мог продолжить или завершить их. Пропускается, если родитель завершился штатно или был остановлен вручную. По умолчанию выключено.",
  "field.resumeGoals": "Перевзводить цели, снятые перезапуском",
  "field.resumeGoalsHint": "Когда сессия автопродолжается, активная цель, снятая хостом при перезапуске, снова взводится, чтобы её раунды продолжения могли выполняться. Это действует от вашего имени, поэтому по умолчанию выключено.",
  "field.resumePausedGoals": "Возобновлять приостановленные цели",
  "field.resumePausedGoalsHint": "Также возобновлять цели, приостановленные вами вручную (требует включённого «Перевзводить цели, снятые перезапуском»). Пауза обычно осознанное решение — оставляйте выключенным, если не нужно.",
  "field.pauseWhenOffline": "Пауза при отсутствии сети",
  "field.pauseWhenOfflineHint": "Перед повтором сетевой ошибки (недоступный хост, сбой DNS, таймаут транспорта) проверять, что хост в сети. Пока сети нет, повтор ждёт, не расходуя попытки, и продолжается, когда сеть вернулась. При заданном HTTP(S)_PROXY проверяются только сетевые интерфейсы.",
  "field.offlineCheckMs": "Интервал повторной проверки сети (мс)",
  "field.offlineCheckMsHint": "Как часто отложенный повтор снова проверяет сеть. Минимум 1000.",
  "field.loopMaxIterations": "Лимит раундов автономного цикла",
  "field.loopMaxIterationsHint": "Максимум автономных раундов на сессию; 0 — без лимита. По достижении цикл останавливается и сообщает об этом один раз; отправка сообщения или повторное включение цикла начинают счёт заново.",
  "field.loopStopMarker": "Маркер завершения автономного цикла",
  "field.loopStopMarkerHint": "Останавливает автономный цикл, если завершённый ход написал эту строку отдельной строкой (пусто — не останавливать). Маркер, который только цитируется — внутри предложения или блока кода — не считается. Модель пишет маркер дословно, когда считает задачу выполненной, как требует текст продолжения."
};
var ja = {
  "chrome.saved": "すべての変更を保存しました",
  "notification.title": "自動続行の設定",
  "notification.enabled": "設定を保存しました。ブラウザ通知はオンです。",
  "notification.disabled": "設定を保存しました。ブラウザ通知はオフです。",
  "notification.saved": "自動続行の設定を保存しました。",
  "notification.blocked": "設定を保存しましたが、ブラウザ通知が許可されていません。このサイトの権限で通知を許可してください。",
  "notification.unsupported": "設定を保存しました。このブラウザは通知に対応していません。",
  "notification.failed": "設定を保存しましたが、通知を送れませんでした。このサイトとシステムの通知権限を確認してください。",
  "chrome.categories": "設定カテゴリ",
  "repo.star": "役に立ったら Star をお願いします",
  "repo.link": "GitHub リポジトリ",
  "repo.aria": "HsiangNianian/dsh-auto-continue の GitHub を新しいタブで開く",
  "category.general.title": "一般",
  "category.general.description": "自動復旧、表示、通知を設定します。",
  "category.recovery.title": "再試行の方針",
  "category.recovery.description": "待ち時間、再試行の上限、エラーの分類を設定します。",
  "category.startup.title": "起動時の復旧",
  "category.startup.description": "DSH の再起動時に、最近中断されたセッションを探します。",
  "category.prompts.title": "続行テキスト",
  "category.prompts.description": "空欄にすると、現在の DSH の言語の組み込みテキストを使います。",
  "category.safety.title": "安全対策",
  "category.safety.description": "ツール操作の重複を防ぎ、進まないループを断ち切ります。",
  "category.status.title": "状態とログ",
  "category.status.description": "アクティビティと一時停止中のセッションを表示します。",
  "field.paused": "自動続行を全体で有効にする",
  "field.showComposerToggle": "入力欄に自動続行スイッチを表示",
  "field.showComposerToggleHint": "既定で表示されます。非表示にしてもセッションのモードは変わりません。「保存」で反映されます。",
  "field.usePluginSource": "プラグインを送信元として続行メッセージを送る",
  "field.usePluginSourceHint": "既定ではオンで、このプラグインからのメッセージとして印を付けるため、自分の続行メッセージを確実に見分けられます。オフにすると従来どおりユーザーメッセージとして送ります。「保存」で反映されます。",
  "composer.label": "自動続行",
  "composer.mode": "自動続行モード",
  "composer.scope": "このセッションだけに適用されます。すぐに保存され、タブ間で同期されます。オフにすると、ここではループガードによる中断も止まります。",
  "composer.default": "既定に従う",
  "composer.off": "オフ",
  "composer.recover": "復旧のみ",
  "composer.loop": "自律ループ",
  "composer.paused": "全体で一時停止中",
  "composer.unavailable": "ホストを待機中",
  "composer.reconnecting": "ホストに再接続しています… 最後に確認した設定を表示しています。再接続すると変更できるようになります。",
  "composer.saving": "自動続行の設定を保存しています…",
  "composer.saveFailed": "保存できませんでした。もう一度お試しください。",
  "field.pausedHint": "中断されたセッションを再開します。オフにして保存すると、全体で復旧を止め、待機中の続行を取り消します。ループガードは動き続けるので、自動の中断も止めたい場合は別にオフにしてください。",
  "field.continueText": "続行テキスト",
  "field.continueTextHint": "中断後に自動で送るメッセージです。",
  "default.continueText": LOCALIZED_TEXT_DEFAULTS.ja.continueText,
  "field.continueTextMaxTokens": "続行テキスト(出力上限)",
  "field.continueTextMaxTokensHint": "出力トークンの上限に達したときに送るテキストです。プレースホルダーは続行テキストと同じです。",
  "default.continueTextMaxTokens": LOCALIZED_TEXT_DEFAULTS.ja.continueTextMaxTokens,
  "field.resumeSilentTurns": "無出力のターンを再開",
  "field.resumeSilentTurnsHint": "モデルが動いていたのに目に見える出力がなかったターンを再開します。何もしないターン、画像、拡張ブロックは無出力として扱いません。クールダウンと再試行の上限は引き続き適用されます。",
  "field.resumeSubagentSessions": "サブエージェントのセッションを再開",
  "field.resumeSubagentSessionsHint": "メインの会話で自動続行が有効なとき、中断されたサブエージェントのセッションも自動で続行します。サブエージェントは自律ループを始めず、ループガードによる再起動もされず、起動時のスキャンでも復旧されません。既定ではオフです。DSH がサブエージェントをすでに破棄している場合は、ホストのサブエージェントサービスを通じて保存済みのセッションからコールド再開します。ホストが再開できない場合は失敗をメインの会話に引き渡し、その会話が自分で復旧している間は何もしません。",
  "field.resumeCompletedTurns": "セッションの既定モード",
  "field.resumeCompletedTurnsHint": "個別のモードを持たないセッションに適用されます。「復旧のみ」は中断と無出力のターンだけを再開し、「自律ループ」は正常に完了したターンの後も続けます。無出力や失敗のターンは引き続き連続再試行の上限に数えられます。",
  "field.resumeInterruptedChildren": "再起動後に子セッションを起こす",
  "field.resumeInterruptedChildrenHint": "DSH の再起動後、中断されたサブエージェントやチームメンバーのセッションの一覧をルートセッションに送り、作業を続けるか締めくくれるようにします。既定ではオフです。手動で止めたルートセッションは止まったままです。",
  "field.resumeGoals": "再起動で解除されたゴールを再設定",
  "field.resumeGoalsHint": "セッションを自動続行するとき、ホストが解除した active のゴールを再設定し、続行ラウンドが再び動くようにします。あなたの代わりに許可を出すことになるため、既定ではオフです。",
  "field.resumePausedGoals": "一時停止したゴールを再開",
  "field.resumePausedGoalsHint": "手動で一時停止したゴールも再開します(「再起動で解除されたゴールを再設定」もオンにする必要があります)。一時停止はふつう人が意図して決めたことなので、必要な場合以外はオフのままにしてください。",
  "field.pauseWhenOffline": "オフラインの間は一時停止",
  "field.pauseWhenOfflineHint": "ネットワークエラー(ホストに到達できない、DNS の失敗、通信のタイムアウト)を再試行する前に、ホストがオンラインか確認します。オフラインの間は連続試行の回数を消費せずに待ち、ネットワークが戻ったら続けます。HTTP(S)_PROXY を設定している場合は、ネットワークインターフェースだけを確認します。",
  "field.offlineCheckMs": "オフラインの再確認間隔(ms)",
  "field.offlineCheckMsHint": "保留中の再試行がネットワークを確認し直す間隔です。最小 1000。",
  "field.loopMaxIterations": "自律ループのラウンド上限",
  "field.loopMaxIterationsHint": "セッションごとの自律ラウンドの最大数です。0 は無制限です。上限に達するとループが止まり、一度だけ通知します。メッセージを送るかループをもう一度オンにすると、数え直します。",
  "field.loopStopMarker": "自律ループの完了マーカー",
  "field.loopStopMarkerHint": "完了したターンがこの文字列を単独の行に書いたら、自律ループを止めます(空欄なら止めません)。文中やコードブロック内で引用されただけのマーカーは数えません。モデルは、続行テキストの指示に従って、作業が終わったと判断したときにマーカーをそのまま書きます。",
  "field.continueTextLoop": "続行テキスト(自律ループ)",
  "field.continueTextLoopHint": "自律ループで続行するたびに送るテキストです。",
  "default.continueTextLoop": LOCALIZED_TEXT_DEFAULTS.ja.continueTextLoop,
  "field.continueTextSilent": "続行テキスト(無出力のターン)",
  "field.continueTextSilentHint": "ターンが推論だけで終わったときに送るテキストです。プレースホルダーは続行テキストと同じです。",
  "default.continueTextSilent": LOCALIZED_TEXT_DEFAULTS.ja.continueTextSilent,
  "field.continueTextInterrupted": "続行テキスト(ホスト再起動後)",
  "field.continueTextInterruptedHint": "DSH の再起動後に、中断されたセッションを再開するときに送るテキストです。",
  "default.continueTextInterrupted": LOCALIZED_TEXT_DEFAULTS.ja.continueTextInterrupted,
  "field.continueTextQuestion": "続行テキスト(未回答の質問)",
  "field.continueTextQuestionHint": "中断されたステップがユーザーへのまだ答えのない質問(ask_user_question)だったときに、ガードの注記なしで代わりに送ります。モデルはもう一度質問して答えを待ちます。",
  "default.continueTextQuestion": LOCALIZED_TEXT_DEFAULTS.ja.continueTextQuestion,
  "field.guardTools": "冪等性ガード",
  "field.guardToolsHint": "再開する前に、結果が未確認のツールを確かめるか、すでに成功した操作を飛ばすようモデルに伝えます。",
  "field.guardPendingText": "ガードテキスト(結果未確認)",
  "field.guardPendingTextHint": "最後のツールが途中までしか実行されていない可能性があるときに追加します。{tool} プレースホルダーが使えます。",
  "default.guardPendingText": LOCALIZED_TEXT_DEFAULTS.ja.guardPendingText,
  "field.guardDoneText": "ガードテキスト(ツール成功)",
  "field.guardDoneTextHint": "最後のツールの完了が確認できたときに追加します。{tool} と {result}(結果の抜粋)が使えます。",
  "default.guardDoneText": LOCALIZED_TEXT_DEFAULTS.ja.guardDoneText,
  "field.graceMs": "猶予時間(ms)",
  "field.graceMsHint": "中断の後に待つ時間です。その間にホストが自力で復旧したら取り消します。",
  "field.cooldownMs": "クールダウン(ms)",
  "field.cooldownMsHint": "同じセッションで復旧を試みる最小の間隔です。クールダウン中の失敗は終わるまで待ってから猶予時間に入ります。正常に完了した後の自律ループの続行は対象外です。",
  "field.maxConsecutive": "連続試行の上限",
  "field.maxConsecutiveHint": "復旧を連続で試みる回数の上限です。ユーザーの介入か、目に見える出力のある成功したターンでリセットされます。正常に完了した後の自律ループの続行は数えません。",
  "field.scanOnBoot": "ホスト起動時にスキャン",
  "field.scanOnBootHint": "DSH の起動時に、スキャン範囲内で最近中断されたセッションを探して再開します。いま開いていないセッションも対象です。",
  "field.scanLimit": "スキャン件数の上限",
  "field.scanLimitHint": "1 回のスキャンで復旧する対象セッションの最大数です。最近アクティブだったものから順に処理します。",
  "field.freshMs": "スキャン範囲(ms)",
  "field.freshMsHint": "この時間内に中断されたセッションを再開します。起動時のスキャンもこの時間が過ぎると終わります。",
  "field.verbose": "詳細ログ",
  "field.verboseHint": "自動続行の動作を [auto-continue] の接頭辞付きで DSH のログに記録します。CLI では DSH を実行しているターミナルで確認できます。",
  "field.classify": "エラーを分類",
  "field.classifyHint": "一時的な失敗(ネットワーク、タイムアウト、5xx など)だけを自動で再開します。認証、残高、モデルのエラーは飛ばして通知します。",
  "field.retryableErrorPatterns": "再試行するエラー(カスタム)",
  "field.retryableErrorPatternsHint": "具体的な文字列を 1 行に 1 つ入力します。大文字と小文字は区別しません。エラーコード、HTTP ステータス、メッセージのどれかに一致すると再試行します。範囲の広い文字列だと、ふだん飛ばす認証や残高のエラーまで再試行することがあります。",
  "field.retryableErrorPatternsPlaceholder": "例: Upstream rejected the request as invalid",
  "field.backoffFactor": "バックオフ倍率",
  "field.backoffFactorHint": "連続して失敗するたびにクールダウンに掛ける倍率です(2 なら 20s→40s→80s…)。",
  "field.backoffMaxMs": "バックオフの上限(ms)",
  "field.backoffMaxMsHint": "連続して失敗しても、クールダウンはこの値より長くなりません。",
  "field.notify": "ブラウザ通知",
  "field.notifyHint": "オンにすると、自動続行の動作と設定の保存成功を通知します。オフにして保存したときも確認の通知を送ります。初めてオンにするときはブラウザ通知を許可してください。",
  "stats.title": "今日の統計",
  "stats.sent": "自動続行",
  "stats.skipped": "スキップ(恒久的なエラー)",
  "stats.recovered": "復旧",
  "stats.failed": "続行後に失敗",
  "stats.gaveUp": "断念(上限)",
  "stats.looped": "断ち切ったループ",
  "field.loopGuard": "ループガード",
  "field.loopGuardHint": "ツール呼び出しのない短い文が続く、同じテキストを繰り返す、同じツール呼び出しを繰り返す、のいずれかが下のしきい値に達したらターンを中断し、ループテキストで再開します。",
  "field.loopShortChars": "短い文の最大文字数",
  "field.loopShortCharsHint": "これより短いモデルのメッセージを短い文として数えます。",
  "field.loopWindowMs": "短い文の判定期間(ms)",
  "field.loopWindowMsHint": "この期間内の連続した短い文だけを数えます。",
  "field.loopShortCount": "短い文のしきい値",
  "field.loopShortCountHint": "判定期間内にツール呼び出しなしで短い文がいくつ続いたらループガードを発動するかです。",
  "field.loopRepeatText": "同一メッセージの回数",
  "field.loopRepeatTextHint": "長さに関係なく、同じメッセージがこの回数続いたら中断します。1 つのストリーミングメッセージ内で繰り返される段落にも適用されます。",
  "field.loopToolRepeat": "同一ツールの繰り返し回数",
  "field.loopToolRepeatHint": "ツール、引数、結果がすべて同じ呼び出しがこの回数続いたら中断します。",
  "field.loopText": "ループテキスト",
  "field.loopTextHint": "ループガードがターンを再開した後に送るテキストです。{tool} プレースホルダーが使えます。",
  "default.loopText": LOCALIZED_TEXT_DEFAULTS.ja.loopText,
  "stats.byCode": "エラーコード別",
  "stats.empty": "今日は自動続行の動作がありません。",
  "stats.reset": "リセット",
  "recovery.title": "最近の復旧の試み",
  "recovery.hint": "この DSH インスタンスでの直近 20 回の復旧の試みを、セッションごとにまとめています。プラグインの再起動で消えます。通常の自律ループの続行は含みません。",
  "recovery.empty": "まだ復旧の試みはありません。",
  "recovery.count": "期間内の試行回数",
  "recovery.consecutive": "最後の送信時の連続回数",
  "recovery.latest": "直近の理由",
  "recovery.reason.error": "リクエストエラー",
  "recovery.reason.max-tokens": "出力上限",
  "recovery.reason.silent": "目に見える出力なし",
  "recovery.reason.interrupted": "ホスト再起動による中断",
  "recovery.reason.loop-guard": "ループガード",
  "recovery.reason.manual": "手動で再開",
  "pause.title": "一時停止中のセッション",
  "pause.none": "一時停止中のセッションはありません。",
  "pause.clearAll": "すべて解除",
  "pause.unpause": "再開",
  "pause.minutes": "分",
  "chrome.collapse": "設定を隠す",
  "chrome.expand": "設定を表示",
  "chrome.unsaved": "未保存",
  "chrome.readOnly": "設定は読み取り専用です。",
  "chrome.unavailable": "設定を利用できません。",
  "chrome.saveFailed": "保存できませんでした。編集内容は残っているので、確認してからもう一度お試しください。",
  "chrome.discard": "破棄",
  "chrome.saving": "保存中…",
  "chrome.save": "保存",
  "chrome.overridden": "変更あり",
  "chrome.reset": "既定に戻す",
  "chrome.invalidNumber": "数値を入力するか、空欄にして既定値を使ってください。",
  "chrome.inherit": "継承",
  "chrome.on": "オン",
  "chrome.off": "オフ"
};

// src/client/settings-card.tsx
var import_react = require("react");

// src/client/native-switch.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function legacySwitch(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      role: "switch",
      className: "dshAcSwitch",
      "aria-checked": props.checked,
      "aria-label": props.label,
      disabled: props.disabled,
      title: props.title,
      onClick: () => props.onChange(!props.checked),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
    }
  );
}
function resolveSwitch() {
  try {
    const { Switch } = require("@deepseek-ai/dsh-client-ui-primitives");
    if (typeof Switch === "function") return Switch;
  } catch {
  }
  return legacySwitch;
}
var NativeSwitch = resolveSwitch();

// src/client/dsh-store-compat.ts
function resolveSnapshotStore() {
  const current = ["@deepseek-ai/dsh-client", "-store"].join("");
  const legacy = ["@deepseek-ai/dsh-client-runtime", "/client"].join("");
  try {
    return require(current);
  } catch {
    return require(legacy);
  }
}
var { createSnapshotStore } = resolveSnapshotStore();

// src/client/bridge.ts
var EMPTY_STATS = {
  date: "",
  sent: 0,
  skipped: 0,
  recovered: 0,
  failed: 0,
  gaveUp: 0,
  looped: 0,
  byCode: {}
};
var state = { stats: EMPTY_STATS, paused: [], recoveryAttempts: [], connected: false };
var listeners = /* @__PURE__ */ new Set();
function pausedSessions() {
  return state.paused;
}
function readTodayStats() {
  return state.stats;
}
function readRecoveryAttempts() {
  return state.recoveryAttempts;
}
function readSessionPolicy() {
  return state.sessionPolicy;
}
function isBridgeConnected() {
  return state.connected;
}
async function setSessionMode(sessionId, mode) {
  if (!state.connected || !state.sessionPolicy?.writable) throw new Error("Session settings are unavailable");
  const response = await fetch("/api/auto-continue-action", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "set-session-mode", sessionId, mode })
  });
  const result = await response.json();
  if (!response.ok || result?.ok !== true || result.sessionId !== sessionId || result.mode !== mode) {
    throw new Error("Session mode was not saved");
  }
}
function resetTodayStats() {
  void postAction({ action: "reset-stats" });
}
function unpauseSession(sessionId) {
  void postAction({ action: "unpause", sessionId });
}
function subscribeBridge(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
async function postAction(payload) {
  try {
    await fetch("/api/auto-continue-action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch {
  }
}
function handleEvent(event) {
  if (event.type === "state") {
    const policy = event.sessionPolicy;
    state = {
      stats: event.stats ?? EMPTY_STATS,
      paused: event.paused ?? [],
      recoveryAttempts: event.recoveryAttempts ?? [],
      sessionPolicy: policy && typeof policy.modes === "object" && policy.modes !== null && !Array.isArray(policy.modes) && (policy.defaultMode === "recover" || policy.defaultMode === "loop") && typeof policy.paused === "boolean" && typeof policy.writable === "boolean" ? policy : void 0,
      connected: true
    };
    for (const listener of listeners) listener();
  } else if (event.type === "notice" && event.notice !== void 0) {
    showNotification(event.notice);
  }
}
function showNotification(notice) {
  try {
    const N = globalThis.Notification;
    if (typeof N === "undefined") return;
    const permission = N.permission;
    const create = () => {
      const instance = new N(notice.title, {
        body: notice.body,
        ...notice.actions.length > 0 ? { actions: notice.actions } : {}
      });
      const target = instance;
      target.onclick = () => {
        try {
          globalThis.focus?.();
        } catch {
        }
      };
      target.onaction = (event) => {
        if (notice.sessionId !== void 0) {
          void postAction({ action: event.action, sessionId: notice.sessionId });
        }
      };
    };
    if (permission === "granted") {
      create();
    } else if (permission === "default") {
      void N.requestPermission?.().then((result) => {
        if (result === "granted") create();
      }).catch(() => {
      });
    }
  } catch {
  }
}
function startBridge() {
  let stopped = false;
  let controller;
  const disconnected = () => {
    if (!state.connected) return;
    state = { ...state, connected: false };
    for (const listener of listeners) listener();
  };
  const reset = () => {
    state = { ...state, sessionPolicy: void 0, connected: false };
    for (const listener of listeners) listener();
  };
  reset();
  let failures = 0;
  const loop = async () => {
    while (!stopped) {
      controller = new AbortController();
      try {
        const response = await fetch("/api/auto-continue-bridge", { signal: controller.signal });
        if (!response.ok || response.body === null) throw new Error(`bridge HTTP ${response.status}`);
        failures = 0;
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (; ; ) {
          const { done, value } = await reader.read();
          if (done || stopped) break;
          buffer += decoder.decode(value, { stream: true });
          let idx = buffer.indexOf("\n\n");
          while (idx !== -1) {
            const chunk = buffer.slice(0, idx);
            buffer = buffer.slice(idx + 2);
            for (const line of chunk.split("\n")) {
              if (line.startsWith("data: ")) {
                try {
                  handleEvent(JSON.parse(line.slice(6)));
                } catch {
                }
              }
            }
            idx = buffer.indexOf("\n\n");
          }
        }
      } catch {
      }
      if (!stopped) {
        disconnected();
        const delay = failures === 0 ? 500 : 3e3;
        failures += 1;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  };
  void loop();
  return () => {
    stopped = true;
    controller?.abort();
    reset();
  };
}

// src/client/settings-form.ts
function canWriteSettings(snapshot) {
  return snapshot.status === "ready" && snapshot.writable && (snapshot.mode === void 0 || snapshot.mode === "host");
}
function numberField(field, min = 0) {
  return {
    field,
    format: (value) => typeof value === "number" ? String(value) : "",
    parse: (text) => {
      const trimmed = text.trim();
      if (trimmed === "") return { kind: "clear" };
      const parsed = Number(trimmed);
      if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < min) return void 0;
      return { kind: "set", value: parsed };
    }
  };
}
function textField(field) {
  return {
    field,
    format: (value) => typeof value === "string" ? value : "",
    parse: (text) => {
      const trimmed = text.trim();
      return trimmed === "" ? { kind: "clear" } : { kind: "set", value: trimmed };
    }
  };
}
function booleanField(field) {
  return {
    field,
    format: (value) => typeof value === "boolean" ? String(value) : "",
    parse: (text) => {
      const trimmed = text.trim();
      if (trimmed === "") return { kind: "clear" };
      if (trimmed === "true") return { kind: "set", value: true };
      if (trimmed === "false") return { kind: "set", value: false };
      return void 0;
    }
  };
}
var CardForm = class {
  /**
   * @param scope - the bound settings scope for this card's namespace.
   * @param specs - the section fields this card edits.
   */
  constructor(scope, specs) {
    this.scope = scope;
    this.staged = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
    this.saving = false;
    this.failed = false;
    this.specs = new Map(specs.map((spec) => [spec.field, spec]));
    this.unsubscribe = this.scope.subscribe(() => this.publish());
  }
  /** Release this editor's listeners without disposing the provider's shared form. */
  dispose() {
    this.unsubscribe();
    this.listeners.clear();
  }
  /** Publish a projection of this form, rebuilt whenever the scope or a draft changes. */
  bind(project, createStore) {
    const store = createStore(project());
    this.listeners.add(() => store.set(project()));
    return store;
  }
  /** Read the card-level state: what the Host serves, and what a save would do. */
  shell() {
    const snapshot = this.scope.getSnapshot();
    return {
      available: snapshot.status === "ready",
      writable: canWriteSettings(snapshot),
      dirty: this.plan().length > 0,
      invalid: this.plan().some((item) => item.run === void 0),
      saving: this.saving,
      failed: this.failed
    };
  }
  /** Read one field's state from the effective section and its staged draft. */
  field(field) {
    const spec = this.specOf(field);
    const staged = this.staged.get(field);
    if (staged === void 0) {
      return {
        text: spec.format(this.sectionValue(field)),
        overridden: this.stored(field),
        invalid: false
      };
    }
    const write = staged.clear ? { kind: "clear" } : spec.parse(staged.text);
    return {
      text: staged.text,
      overridden: write?.kind === "set",
      invalid: write === void 0
    };
  }
  /** The actions the card's slot registration injects. */
  actions() {
    return {
      edit: (field, text) => this.stage(field, { text, clear: false }),
      resetField: (field) => {
        this.stage(field, { text: this.specOf(field).format(this.baseValue(field)), clear: true });
      },
      save: () => void this.save(),
      discard: () => {
        if (this.staged.size === 0 && !this.failed) return;
        this.staged.clear();
        this.failed = false;
        this.publish();
      }
    };
  }
  /**
   * Write every staged edit, then re-seed from what the Host accepted.
   * @returns true only when a non-empty save was accepted and read back.
   */
  async save() {
    const plan = this.plan();
    const writes = plan.flatMap((item) => item.run === void 0 ? [] : [item.run]);
    const snapshot = this.scope.getSnapshot();
    if (plan.length === 0 || this.saving || writes.length !== plan.length || !canWriteSettings(snapshot)) return false;
    const edits = plan.map(({ field, staged }) => ({ field, staged }));
    this.saving = true;
    this.failed = false;
    this.publish();
    let landed = true;
    try {
      for (const write of writes) {
        landed = await write() && landed;
      }
    } catch {
      landed = false;
    }
    if (landed) {
      for (const { field, staged } of edits) {
        if (this.staged.get(field) === staged) this.staged.delete(field);
      }
    }
    this.saving = false;
    this.failed = !landed;
    this.publish();
    return landed;
  }
  /**
   * Every staged edit a save would write. An entry whose draft is not a value
   * its field accepts carries no write: the form is still dirty, and the save
   * refuses rather than dropping the edit. A staged edit that matches the
   * effective section is not a write at all.
   */
  plan() {
    const plan = [];
    for (const [field, staged] of this.staged) {
      const spec = this.specOf(field);
      if (staged.clear) {
        if (this.stored(field)) plan.push({ field, staged, run: () => this.clear(field) });
        continue;
      }
      if (staged.text === spec.format(this.sectionValue(field))) continue;
      const write = spec.parse(staged.text);
      if (write === void 0) plan.push({ field, staged, run: void 0 });
      else if (write.kind === "clear") plan.push({ field, staged, run: () => this.clear(field) });
      else plan.push({ field, staged, run: () => this.store(field, write.value) });
    }
    return plan;
  }
  async clear(field) {
    const accepted = await this.scope.unset(field);
    return accepted !== false && !this.stored(field);
  }
  async store(field, value) {
    const accepted = await this.scope.set(field, value);
    return accepted !== false && this.userLayer()?.[field] === value;
  }
  stage(field, edit) {
    this.staged.set(field, edit);
    this.failed = false;
    this.publish();
  }
  specOf(field) {
    const spec = this.specs.get(field);
    if (spec === void 0) throw new Error(`settings card has no field ${field}`);
    return spec;
  }
  sectionValue(field) {
    return this.scope.getSnapshot().value?.[field];
  }
  baseValue(field) {
    return this.scope.getSnapshot().base?.[field];
  }
  userLayer() {
    return this.scope.getSnapshot().user;
  }
  stored(field) {
    const user = this.userLayer();
    return user !== void 0 && Object.prototype.hasOwnProperty.call(user, field);
  }
  publish() {
    for (const listener of this.listeners) listener();
  }
};

// src/client/styles.ts
var css = `
.dshAcComposer { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; min-height: 28px; max-width: 100%; font: inherit; }
.dshAcComposerCore { display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; }
.dshAcComposerCore > span { min-width: 0; }
.dshAcModeTrigger { display: inline-flex; align-items: center; gap: 3px; min-width: 0; max-width: 132px; height: 28px; margin-left: -1px; padding: 0 4px 0 7px; border: 0; border-radius: var(--dsw-radius-sm, 6px); background: none; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; font-weight: 500; line-height: 20px; cursor: pointer; }
.dshAcModeTrigger:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dshAcModeTrigger:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
.dshAcModeTrigger:disabled { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); cursor: default; }
.dshAcModeTriggerLabel { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshAcModeChevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary)); transition: transform .12s ease; }
.dshAcModeChevron > svg { display: block; width: 14px; height: 14px; }
.dshAcModeChevronFallback { fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.dshAcModeChevron[data-open=true] { transform: rotate(180deg); }
.dshAcModeMenu { position: relative; display: inline-flex; align-items: center; gap: 3px; min-width: 0; max-width: 132px; height: 28px; margin-left: -1px; padding: 0 4px 0 7px; border-radius: var(--dsw-radius-sm, 6px); color: var(--dsw-alias-label-secondary); font-size: 13px; font-weight: 500; line-height: 20px; }
.dshAcModeMenu:hover:not([data-disabled=true]) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
.dshAcModeMenu[data-disabled=true] { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); }
.dshAcComposerSelect { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; }
.dshAcComposerSelect:disabled { cursor: default; }
/* Settings-card select (default session mode); kept scoped so the composer's
   invisible overlay cannot stretch it over the whole app. */
.dshAcCard .dshAcMode { min-height: 32px; max-width: 100%; padding: 4px 6px; border: 1px solid var(--dsh-ac-line); border-radius: 6px; background: var(--dsh-ac-bg); color: var(--dsh-ac-text); font: inherit; font-size: 12px; }
.dshAcCard .dshAcMode:disabled { opacity: .5; }
.dshAcCard .dshAcMode:focus-visible { outline: 2px solid var(--dsh-ac-text); outline-offset: 3px; }
.dshAcComposerLabel { display: inline-flex; align-items: center; gap: 5px; flex: none; color: var(--dsw-alias-label-secondary); font-size: 12px; white-space: nowrap; }
.dshAcIconBtn { position: relative; display: inline-grid; place-items: center; flex: none; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 999px; background-color: transparent; color: var(--dsw-alias-label-secondary, inherit); opacity: .9; cursor: pointer; transition: opacity .15s ease, background-color .15s ease, color .15s ease; }
.dshAcIconBtn > svg { display: block; width: 14px; height: 14px; }
.dshAcIconBtn[data-state="on"] { color: var(--dsw-alias-brand-primary, #4d8cff); opacity: 1; background-color: rgba(77, 140, 255, .14); background-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d8cff) 14%, transparent); }
.dshAcIconBtn[data-state="on"]:hover:not(:disabled) { background-color: rgba(77, 140, 255, .22); background-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4d8cff) 22%, transparent); }
.dshAcIconBtn[data-state="off"] { opacity: .5; }
.dshAcIconBtn[data-state="off"]:hover:not(:disabled) { opacity: .8; background: var(--dsw-alias-interactive-bg-hover); }
.dshAcIconBtn:disabled { cursor: default; opacity: .4; }
/* Reconnecting keeps the last known state visible, just dimmed. */
.dshAcIconBtn[data-stale="true"]:disabled { opacity: .65; }
.dshAcIconBtn:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); }
.dshAcGlyph { fill: none; stroke: currentColor; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; }
.dshAcIconBtn[data-state="on"] > .dshAcGlyph { stroke-width: 1.6; }
/* In the composer the mode name moves into the menu and tooltip; only the chevron stays. */
.dshAcComposer .dshAcModeTriggerLabel { display: none; }
.dshAcComposer .dshAcModeTrigger, .dshAcComposer .dshAcModeMenu { max-width: 28px; margin-left: -4px; padding: 0 2px; }
.dshAcSwitchTarget { display: inline-flex; align-items: center; flex: none; min-height: 32px; }
.dshAcSwitchTarget > button { position: relative; }
.dshAcSwitchTarget > button::before { content: ''; position: absolute; inset: -4px; }
.dshAcComposerError { color: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-secondary)); font-size: 12px; max-width: 160px; }
.dshAcComposerError:empty { display: none; }
.dshAcToastIcon { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.dshAcSwitch { position: relative; box-sizing: border-box; flex: none; width: 36px; height: 20px; padding: 2px; border: 0; border-radius: 999px; background: var(--dsw-alias-border-l3); cursor: pointer; }
.dshAcSwitch[aria-checked='true'] { background: var(--dsw-alias-brand-primary); }
.dshAcSwitch > span { display: block; width: 16px; height: 16px; border-radius: 50%; background: var(--dsw-alias-label-primary-foreground); }
.dshAcSwitch[aria-checked='true'] > span { transform: translateX(16px); }
.dshAcSwitch[aria-checked='false'] > span { background: var(--dsw-alias-switch-thumb, var(--dsw-alias-label-primary-foreground)); }
.dshAcSwitch:disabled { opacity: .5; cursor: default; }
.dshAcSwitch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshAcCard {
  --dsh-ac-bg: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-2));
  --dsh-ac-line: var(--dsw-alias-border-l2);
  --dsh-ac-text: var(--dsw-alias-label-primary);
  --dsh-ac-muted: var(--dsw-alias-label-tertiary);
  container: auto-continue-settings / inline-size;
  color: var(--dsh-ac-text);
  font: inherit;
  font-size: 13px;
  line-height: 1.5;
  list-style: none;
  padding: 0;
}
.dshAcCard *, .dshAcCard *::before, .dshAcCard *::after { box-sizing: border-box; }
.dshAcCard :is(h2,h3,p) { margin: 0; }
.dshAcCard :is(button,input,textarea) { font: inherit; }
.dshAcCard button { cursor: pointer; }
.dshAcCard button:disabled { opacity: .4; cursor: default; }
.dshAcCard :is(a,button,input,textarea):focus-visible { outline: 2px solid var(--dsh-ac-text); outline-offset: 3px; }
.dshAcInvite { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin: 0 0 18px; color: var(--dsh-ac-muted); font-size: 12px; line-height: 1.6; }
.dshAcInviteStar { color: #e9be6d; font-size: 13px; line-height: 1; }
.dshAcRepoLink { display: inline-flex; align-items: center; gap: 5px; color: var(--dsh-ac-text); text-decoration: none; }
.dshAcRepoLink:hover { text-decoration: underline; }
.dshAcRepoLink > svg:first-child { width: 14px; height: 14px; fill: currentColor; }
.dshAcRepoLink > svg.dshAcExternal { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.dshAcNativeFields { display: flex; flex-direction: column; min-width: 0; }
.dshAcNativeField { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 12px 0; }
.dshAcNativeHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.dshAcNativeLabel { color: var(--dsh-ac-text); font-size: 13px; font-weight: 500; line-height: 19.5px; }
.dshAcNativeHint { color: var(--dsh-ac-muted); font-size: 12px; line-height: 18px; }
.dshAcNativeToggleRow { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-width: 0; }
.dshAcNativeActions { display: inline-flex; align-items: center; flex: none; gap: 10px; }
.dshAcNativeReset { padding: 0; border: 0; background: none; color: var(--dsh-ac-muted); font-size: 11px; white-space: nowrap; }
.dshAcNativeReset:hover:not(:disabled) { color: var(--dsh-ac-text); text-decoration: underline; }
.dshAcNativeSegment { display: block; min-width: 0; }
.dshAcNativeSegment[data-disabled=true] { opacity: .5; pointer-events: none; }
.dshAcNativeTextarea { box-sizing: border-box; width: 100%; min-height: 66px; resize: vertical; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; background: var(--dsw-alias-bg-layer-2, #353638); color: var(--dsh-ac-text); font: inherit; font-size: 13px; line-height: 19.5px; }
.dshAcNativeTextarea::placeholder { color: var(--dsh-ac-muted); opacity: .7; }
.dshAcNativeTextarea[aria-invalid=true] { border-color: var(--dsw-alias-state-error-primary); }
.dshAcReadOnly { padding: 10px 0; color: var(--dsh-ac-muted); }
.dshAcLayout { display: grid; grid-template-columns: 164px minmax(0, 1fr); min-height: 462px; }
.dshAcNav { display: flex; flex-direction: column; gap: 4px; padding: 16px 18px 16px 0; position: sticky; top: 16px; align-self: start; }
.dshAcNav > button { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 37px; padding: 8px 11px; border: 0; border-radius: 6px; text-align: left; background: none; color: var(--dsw-alias-label-secondary); }
.dshAcNav > button:hover, .dshAcNav > button[aria-selected=true] { color: var(--dsh-ac-text); background: var(--dsw-alias-interactive-bg-hover); }
.dshAcNav > button[aria-selected=true] { font-weight: 600; }
.dshAcInvalidMark { color: var(--dsw-alias-state-error-primary); font-weight: 600; }
.dshAcCategory { min-width: 0; padding: 20px 0 16px 26px; border-left: 1px solid var(--dsh-ac-line); }
.dshAcCategoryHeading { padding-bottom: 14px; }
.dshAcCategoryHeading h3 { font-size: 15px; font-weight: 620; }
.dshAcCategoryHeading p { color: var(--dsh-ac-muted); font-size: 12px; margin-top: 3px; }
.dshAcField { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px 24px; padding: 18px 0; border-bottom: 1px solid var(--dsh-ac-line); }
.dshAcField:last-child { border-bottom: 0; }
.dshAcFieldCopy { min-width: 0; }
.dshAcLabel { display: block; font-size: 14px; font-weight: 480; color: var(--dsh-ac-text); }
.dshAcHint { color: var(--dsh-ac-muted); font-size: 12px; line-height: 1.6; }
.dshAcFieldCopy p { margin-top: 4px; }
.dshAcFieldControl { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }
.dshAcReset { padding: 0; border: 0; background: none; color: var(--dsh-ac-muted); font-size: 11px !important; white-space: nowrap; }
.dshAcReset:hover:not(:disabled) { color: var(--dsh-ac-text); text-decoration: underline; }
.dshAcInput { border: 1px solid var(--dsh-ac-line); border-radius: 6px; background: var(--dsh-ac-bg); color: var(--dsh-ac-text); padding: 8px 11px; }
.dshAcInput::placeholder { color: var(--dsh-ac-muted); opacity: .7; }
.dshAcInput[aria-invalid=true] { border-color: var(--dsw-alias-state-error-primary); }
.dshAcNumber { width: 132px; min-width: 0; font-variant-numeric: tabular-nums; }
.dshAcFieldText { display: block; }
.dshAcFieldText .dshAcFieldControl { margin-top: 10px; flex-direction: column-reverse; align-items: flex-end; gap: 6px; }
.dshAcTextArea { display: block; width: 100%; min-height: 66px; resize: vertical; line-height: 1.6; }
.dshAcInvalid, .dshAcFailed { color: var(--dsw-alias-state-error-primary); font-size: 12px; }
.dshAcFooter { display: flex; justify-content: space-between; align-items: center; gap: 14px; margin-top: 24px; padding: 13px 0; border-top: 1px solid var(--dsh-ac-line); background: var(--dsh-ac-bg); }
.dshAcFooter[data-dirty=true] { position: sticky; z-index: 8; bottom: 0; }
.dshAcFooter > div { display: flex; align-items: center; gap: 8px; }
.dshAcDiscard, .dshAcSave { padding: 7px 13px; border: 1px solid var(--dsh-ac-line); border-radius: 6px; font-size: 12px !important; background: var(--dsh-ac-bg); color: var(--dsh-ac-text); white-space: nowrap; }
.dshAcSave { background: var(--dsh-ac-text); color: var(--dsh-ac-bg); border-color: var(--dsh-ac-text); }
.dshAcDiscard:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.dshAcSave:hover:not(:disabled) { opacity: .85; }
.dshAcPanel { padding: 20px 0; border-top: 1px solid var(--dsh-ac-line); }
.dshAcPanelHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.dshAcPanelTitle { font-weight: 550; }
.dshAcStats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: 18px 0; }
.dshAcStats dt { font-size: 11px; color: var(--dsh-ac-muted); }
.dshAcStats dd { margin: 4px 0 0; font-size: 19px; font-weight: 550; font-variant-numeric: tabular-nums; }
.dshAcCodes { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dshAcCode { font: 11px ui-monospace, SFMono-Regular, monospace; border: 1px solid var(--dsh-ac-line); border-radius: 4px; padding: 3px 6px; }
.dshAcPauseList { list-style: none; margin: 0; padding: 0; }
.dshAcPauseList li { display: flex; align-items: center; gap: 12px; padding: 10px 0; }
.dshAcPauseId { flex: 1; font: 12px ui-monospace, SFMono-Regular, monospace; }
.dshAcRecovery { display: grid; gap: 4px; min-width: 0; overflow-wrap: anywhere; }
@container auto-continue-settings (max-width: 760px) {
  .dshAcLayout { grid-template-columns: 136px minmax(0, 1fr); }
  .dshAcCategory { padding-left: 20px; }
  .dshAcFieldControl { flex-direction: column-reverse; align-items: flex-end; gap: 6px; }
}
@container auto-continue-settings (max-width: 560px) {
  .dshAcLayout { display: block; min-height: 0; }
  .dshAcNav { flex-direction: row; overflow-x: auto; position: static; padding: 12px 0; border-bottom: 1px solid var(--dsh-ac-line); }
  .dshAcNav > button { flex: none; font-size: 12px; min-height: 34px; padding: 7px 10px; }
  .dshAcCategory { border-left: 0; padding: 20px 0; }
  .dshAcField { gap: 8px 14px; }
  .dshAcLabel { font-size: 13px; }
  .dshAcNumber { width: 98px; }
  .dshAcFooter { align-items: flex-start; flex-direction: column; gap: 10px; }
  .dshAcFooter > div { width: 100%; justify-content: flex-end; }
}
/* DS-Bot can remove the query container with display: contents. */
@media (max-width: 640px) {
  .dshAcComposer { flex-direction: column; align-items: flex-start; width: min-content; }
  .dshAcComposer > .dshAcComposerLabel { white-space: normal; }
}

`;
function injectStyles() {
  if (typeof document === "undefined") return;
  if (document.querySelector('style[data-plugin-css="auto-continue/card"]') !== null) return;
  const tag = document.createElement("style");
  tag.dataset.plugin = "dsh-client-auto-continue";
  tag.dataset.pluginCss = "auto-continue/card";
  tag.textContent = css;
  document.head.appendChild(tag);
}

// src/client/settings-notifications.ts
var pendingPermission;
function prepareSettingsNotification(enabled) {
  try {
    if (typeof Notification === "undefined") return Promise.resolve("unsupported");
    if (!enabled || Notification.permission !== "default") return Promise.resolve(Notification.permission);
    if (!pendingPermission) {
      pendingPermission = Notification.requestPermission().catch(() => "failed").finally(() => {
        pendingPermission = void 0;
      });
    }
    return pendingPermission;
  } catch {
    return Promise.resolve("failed");
  }
}
function showSettingsNotification(notice, locale, permission) {
  const message = `notification.${notice}`;
  if (permission !== "granted") {
    if (notice === "disabled") return message;
    return permission === "unsupported" ? "notification.unsupported" : permission === "failed" ? "notification.failed" : "notification.blocked";
  }
  try {
    const resolved = resolveLocale(locale);
    const copy = resolved === "zh" ? zh : resolved === "ru" ? ru : resolved === "ja" ? ja : en;
    const notification = new Notification(copy["notification.title"], { body: copy[message] });
    notification.onclick = () => {
      try {
        globalThis.focus?.();
      } catch {
      }
    };
    return message;
  } catch {
    return notice === "disabled" ? message : "notification.failed";
  }
}

// src/client/settings-card.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
injectStyles();
var nativeSettings = (() => {
  try {
    return require("@deepseek-ai/dsh-client-ui-primitives");
  } catch {
    return {};
  }
})();
var NativeSettingsForm = nativeSettings.SettingsForm;
var NativeValueField = nativeSettings.SettingsValueField;
var NativeSegmentedControl = nativeSettings.SegmentedControl;
var hasNativeSettings = typeof NativeSettingsForm === "function" && typeof NativeValueField === "function";
var AutoContinueSettingsCardController = class {
  /**
   * @param scope - the bound settings scope for the `auto-continue` namespace.
   */
  constructor(scope, getLocale) {
    this.scope = scope;
    this.getLocale = getLocale;
    this.composerSaving = /* @__PURE__ */ new Set();
    this.composerFailed = /* @__PURE__ */ new Set();
    this.disposed = false;
    this.saveSequence = 0;
    this.form = new CardForm(scope, [
      booleanField("paused"),
      booleanField("showComposerToggle"),
      booleanField("usePluginSource"),
      textField("continueText"),
      textField("continueTextMaxTokens"),
      booleanField("resumeSilentTurns"),
      booleanField("resumeSubagentSessions"),
      booleanField("resumeCompletedTurns"),
      booleanField("resumeInterruptedChildren"),
      booleanField("resumeGoals"),
      booleanField("resumePausedGoals"),
      booleanField("pauseWhenOffline"),
      numberField("offlineCheckMs", 1e3),
      numberField("loopMaxIterations", 0),
      textField("loopStopMarker"),
      textField("continueTextLoop"),
      textField("continueTextSilent"),
      textField("continueTextInterrupted"),
      textField("continueTextQuestion"),
      booleanField("guardTools"),
      textField("guardPendingText"),
      textField("guardDoneText"),
      numberField("graceMs", 0),
      numberField("cooldownMs", 0),
      numberField("maxConsecutive", 1),
      booleanField("scanOnBoot"),
      numberField("scanLimit", 1),
      numberField("freshMs", 0),
      booleanField("verbose"),
      booleanField("classify"),
      textField("retryableErrorPatterns"),
      numberField("backoffFactor", 1),
      numberField("backoffMaxMs", 0),
      booleanField("notify"),
      booleanField("loopGuard"),
      numberField("loopShortChars", 1),
      numberField("loopWindowMs", 1e3),
      numberField("loopShortCount", 2),
      numberField("loopRepeatText", 2),
      numberField("loopToolRepeat", 2),
      textField("loopText")
    ]);
    this.store = this.form.bind(() => this.projection(), createSnapshotStore);
    this.composer = this.form.bind(() => this.composerProjection(), createSnapshotStore);
    this.stopComposer = subscribeBridge(() => this.composer.set(this.composerProjection()));
  }
  projection() {
    return {
      ...this.form.shell(),
      enabled: !(this.scope.getSnapshot().value?.paused ?? DEFAULT_CONFIG.paused),
      notificationFeedback: this.notificationFeedback,
      paused: this.form.field("paused"),
      showComposerToggle: this.form.field("showComposerToggle"),
      usePluginSource: this.form.field("usePluginSource"),
      continueText: this.form.field("continueText"),
      continueTextMaxTokens: this.form.field("continueTextMaxTokens"),
      resumeSilentTurns: this.form.field("resumeSilentTurns"),
      resumeSubagentSessions: this.form.field("resumeSubagentSessions"),
      resumeCompletedTurns: this.form.field("resumeCompletedTurns"),
      resumeInterruptedChildren: this.form.field("resumeInterruptedChildren"),
      resumeGoals: this.form.field("resumeGoals"),
      resumePausedGoals: this.form.field("resumePausedGoals"),
      pauseWhenOffline: this.form.field("pauseWhenOffline"),
      offlineCheckMs: this.form.field("offlineCheckMs"),
      loopMaxIterations: this.form.field("loopMaxIterations"),
      loopStopMarker: this.form.field("loopStopMarker"),
      continueTextLoop: this.form.field("continueTextLoop"),
      continueTextSilent: this.form.field("continueTextSilent"),
      continueTextInterrupted: this.form.field("continueTextInterrupted"),
      continueTextQuestion: this.form.field("continueTextQuestion"),
      guardTools: this.form.field("guardTools"),
      guardPendingText: this.form.field("guardPendingText"),
      guardDoneText: this.form.field("guardDoneText"),
      graceMs: this.form.field("graceMs"),
      cooldownMs: this.form.field("cooldownMs"),
      maxConsecutive: this.form.field("maxConsecutive"),
      scanOnBoot: this.form.field("scanOnBoot"),
      scanLimit: this.form.field("scanLimit"),
      freshMs: this.form.field("freshMs"),
      verbose: this.form.field("verbose"),
      classify: this.form.field("classify"),
      retryableErrorPatterns: this.form.field("retryableErrorPatterns"),
      backoffFactor: this.form.field("backoffFactor"),
      backoffMaxMs: this.form.field("backoffMaxMs"),
      notify: this.form.field("notify"),
      loopGuard: this.form.field("loopGuard"),
      loopShortChars: this.form.field("loopShortChars"),
      loopWindowMs: this.form.field("loopWindowMs"),
      loopShortCount: this.form.field("loopShortCount"),
      loopRepeatText: this.form.field("loopRepeatText"),
      loopToolRepeat: this.form.field("loopToolRepeat"),
      loopText: this.form.field("loopText")
    };
  }
  /**
   * Build the face the card's slot registration injects.
   * @returns the card's snapshot and its form actions.
   */
  inject() {
    return { hooks: { autoContinueSettingsCard: this.store }, ...this.form.actions(), save: () => void this.save() };
  }
  async save() {
    const state2 = this.form.shell();
    const snapshot = this.scope.getSnapshot();
    if (this.disposed || !state2.available || !state2.writable || !state2.dirty || state2.invalid || state2.saving) return;
    const sequence = ++this.saveSequence;
    const before = snapshot.value?.notify ?? DEFAULT_CONFIG.notify;
    const target = this.form.field("notify").text;
    const permission = prepareSettingsNotification(target === "" ? DEFAULT_CONFIG.notify : target === "true");
    this.notificationFeedback = void 0;
    if (!await this.form.save() || this.disposed) return;
    const after = this.scope.getSnapshot().value?.notify ?? DEFAULT_CONFIG.notify;
    if (!before && !after) return;
    const result = await permission;
    if (this.disposed || sequence !== this.saveSequence || (this.scope.getSnapshot().value?.notify ?? DEFAULT_CONFIG.notify) !== after) return;
    this.notificationFeedback = showSettingsNotification(before === after ? "saved" : after ? "enabled" : "disabled", this.getLocale(), result);
    this.store.set(this.projection());
  }
  injectComposer(sessionId) {
    return { hooks: { autoContinueComposer: this.composer }, sessionId, setMode: (mode) => void this.setMode(sessionId, mode) };
  }
  composerProjection() {
    const snapshot = this.scope.getSnapshot();
    const policy = readSessionPolicy();
    const connected = isBridgeConnected();
    return {
      visible: snapshot.status === "ready" && (snapshot.value?.showComposerToggle ?? DEFAULT_CONFIG.showComposerToggle),
      policy,
      reconnecting: policy !== void 0 && !connected,
      writable: connected && canWriteSettings(snapshot) && policy?.writable === true,
      saving: new Set(this.composerSaving),
      failed: new Set(this.composerFailed)
    };
  }
  async setMode(sessionId, mode) {
    if (this.disposed || !sessionId || this.composerSaving.has(sessionId) || !this.composerProjection().writable) return;
    this.composerSaving.add(sessionId);
    this.composerFailed.delete(sessionId);
    this.composer.set(this.composerProjection());
    try {
      await setSessionMode(sessionId, mode);
    } catch {
      this.composerFailed.add(sessionId);
    } finally {
      this.composerSaving.delete(sessionId);
      if (!this.disposed) this.composer.set(this.composerProjection());
    }
  }
  /** Release this card's subscription to the provider-owned settings form. */
  dispose() {
    this.disposed = true;
    this.stopComposer();
    this.form.dispose();
  }
};
function AutoContinueSettingsPage(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { style: { listStyle: "none", margin: 0, padding: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AutoContinueSettingsCard, { ...props }) });
}
var groups = [
  { id: "general", fields: ["paused", "showComposerToggle", "usePluginSource", "resumeSilentTurns", "resumeSubagentSessions", "resumeCompletedTurns", "loopMaxIterations", "loopStopMarker", "notify"] },
  { id: "recovery", fields: ["graceMs", "cooldownMs", "maxConsecutive", "classify", "retryableErrorPatterns", "backoffFactor", "backoffMaxMs", "pauseWhenOffline", "offlineCheckMs", "resumeGoals", "resumePausedGoals"] },
  { id: "startup", fields: ["scanOnBoot", "resumeInterruptedChildren", "scanLimit", "freshMs"] },
  { id: "prompts", fields: ["continueText", "continueTextMaxTokens", "continueTextSilent", "continueTextInterrupted", "continueTextQuestion", "continueTextLoop", "guardPendingText", "guardDoneText", "loopText"] },
  { id: "safety", fields: ["guardTools", "loopGuard", "loopShortChars", "loopWindowMs", "loopShortCount", "loopRepeatText", "loopToolRepeat"] },
  { id: "status", fields: ["verbose"] }
];
var textDefaults = {
  continueText: "default.continueText",
  continueTextMaxTokens: "default.continueTextMaxTokens",
  continueTextSilent: "default.continueTextSilent",
  continueTextLoop: "default.continueTextLoop",
  continueTextInterrupted: "default.continueTextInterrupted",
  continueTextQuestion: "default.continueTextQuestion",
  guardPendingText: "default.guardPendingText",
  guardDoneText: "default.guardDoneText",
  loopText: "default.loopText"
};
var REPOSITORY_URL = "https://github.com/HsiangNianian/dsh-auto-continue";
function RepositoryInvite({ t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "dshAcInvite", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcInviteStar", "aria-hidden": "true", children: "★" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("repo.star") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "dshAcRepoLink", href: REPOSITORY_URL, target: "_blank", rel: "noopener noreferrer", "aria-label": t("repo.aria"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 2.4a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.6 4.9.4.3.7.9.7 1.8V21c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.4Z" }) }),
      t("repo.link"),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { className: "dshAcExternal", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 3h7v7M13 3 7 9M11 9v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3" }) })
    ] })
  ] });
}
function SettingField({ name, id, state: state2, actions, disabled, t }) {
  const boolean = typeof DEFAULT_CONFIG[name] === "boolean";
  const numeric = typeof DEFAULT_CONFIG[name] === "number";
  const label = t(`field.${name}`);
  const hint = t(`field.${name}Hint`);
  const value = state2.text === "" ? DEFAULT_CONFIG[name] : state2.text === "true";
  const placeholderKey = textDefaults[name];
  const placeholder = placeholderKey ? t(placeholderKey) : name === "retryableErrorPatterns" ? t("field.retryableErrorPatternsPlaceholder") : String(DEFAULT_CONFIG[name]);
  const common = { id, disabled, "aria-describedby": `${id}-hint`, "aria-invalid": state2.invalid || void 0, value: state2.text, onChange: (event) => actions.edit(name, event.target.value) };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `dshAcField${!boolean && !numeric ? " dshAcFieldText" : ""}`, "data-field": name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcFieldCopy", children: [
      boolean ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcLabel", children: label }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "dshAcLabel", htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: state2.invalid ? "dshAcInvalid" : "dshAcHint", id: `${id}-hint`, children: state2.invalid ? t("chrome.invalidNumber") : hint })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcFieldControl", children: [
      state2.overridden && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "dshAcReset", disabled, "aria-label": `${t("chrome.reset")}: ${label}`, onClick: () => actions.resetField(name), children: t("chrome.reset") }),
      name === "resumeCompletedTurns" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "select",
        {
          id,
          className: "dshAcMode",
          "aria-label": label,
          "aria-describedby": `${id}-hint`,
          disabled,
          value: String(value),
          onChange: (event) => actions.edit(name, event.target.value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "false", children: t("composer.recover") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "true", children: t("composer.loop") })
          ]
        }
      ) : boolean ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcSwitchTarget", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        NativeSwitch,
        {
          label,
          title: hint,
          disabled,
          checked: name === "paused" ? !value : Boolean(value),
          onChange: (checked) => actions.edit(name, String(name === "paused" ? !checked : checked))
        }
      ) }) : numeric ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { ...common, className: "dshAcInput dshAcNumber", type: "text", inputMode: "numeric", placeholder }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { ...common, className: "dshAcInput dshAcTextArea", rows: name === "retryableErrorPatterns" ? 3 : 2, placeholder })
    ] })
  ] });
}
function NativeSettingField({ name, id, state: state2, actions, disabled, t }) {
  const boolean = typeof DEFAULT_CONFIG[name] === "boolean";
  const numeric = typeof DEFAULT_CONFIG[name] === "number";
  const label = t(`field.${name}`);
  const hint = t(`field.${name}Hint`);
  const value = state2.text === "" ? DEFAULT_CONFIG[name] : state2.text === "true";
  const placeholderKey = textDefaults[name];
  const placeholder = placeholderKey ? t(placeholderKey) : name === "retryableErrorPatterns" ? t("field.retryableErrorPatternsPlaceholder") : String(DEFAULT_CONFIG[name]);
  const reset = state2.overridden ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "dshAcNativeReset", disabled, "aria-label": `${t("chrome.reset")}: ${label}`, onClick: () => actions.resetField(name), children: t("chrome.reset") }) : null;
  if (name === "resumeCompletedTurns") {
    const items = [{ value: "false", label: t("composer.recover") }, { value: "true", label: t("composer.loop") }];
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeField", "data-field": name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeHead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "dshAcNativeLabel", htmlFor: id, children: label }),
        reset
      ] }),
      NativeSegmentedControl ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(NativeSegmentedControl, { id, options: items, value: value ? "true" : "false", onChange: (next) => actions.edit(name, next), label, disabled }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { id, className: "dshAcMode", "aria-label": label, disabled, value: String(value), onChange: (event) => actions.edit(name, event.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "false", children: t("composer.recover") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "true", children: t("composer.loop") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcNativeHint", id: `${id}-hint`, children: hint })
    ] });
  }
  if (boolean) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeField", "data-field": name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeToggleRow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "dshAcNativeLabel", htmlFor: id, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dshAcNativeActions", children: [
          reset,
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            NativeSwitch,
            {
              label,
              title: hint,
              disabled,
              checked: name === "paused" ? !value : Boolean(value),
              onChange: (checked) => actions.edit(name, String(name === "paused" ? !checked : checked))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcNativeHint", id: `${id}-hint`, children: hint })
    ] });
  }
  if (numeric) {
    const ValueField = NativeValueField;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      ValueField,
      {
        id,
        label,
        hint,
        overriddenLabel: t("chrome.overridden"),
        resetLabel: t("chrome.reset"),
        invalidLabel: t("chrome.invalidNumber"),
        disabled,
        numeric: true,
        ...state2,
        placeholder,
        onEdit: (text) => actions.edit(name, text),
        onReset: () => actions.resetField(name)
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeField", "data-field": name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeHead", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "dshAcNativeLabel", htmlFor: id, children: label }),
      reset
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "textarea",
      {
        id,
        className: "dshAcNativeTextarea",
        rows: name === "retryableErrorPatterns" ? 3 : 2,
        disabled,
        value: state2.text,
        placeholder,
        "aria-invalid": state2.invalid || void 0,
        "aria-describedby": `${id}-hint`,
        onChange: (event) => actions.edit(name, event.target.value)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcNativeHint", id: `${id}-hint`, children: state2.invalid ? t("chrome.invalidNumber") : hint })
  ] });
}
function LivePanels(props) {
  const { t } = props;
  const [, refresh] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    const unsubscribe = subscribeBridge(() => refresh((value) => value + 1));
    const timer = setInterval(() => refresh((value) => value + 1), 5e3);
    return () => {
      unsubscribe();
      clearInterval(timer);
    };
  }, []);
  const stats = readTodayStats();
  const hasStats = stats.sent + stats.skipped + stats.recovered + stats.failed + stats.gaveUp + stats.looped > 0;
  const codes = Object.entries(stats.byCode).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const paused = pausedSessions();
  const attempts = readRecoveryAttempts();
  const sessions = [...new Set(attempts.map((attempt) => attempt.sessionId))];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dshAcPanel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcPanelHead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcPanelTitle", children: t("stats.title") }),
        hasStats ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "dshAcReset",
            onClick: () => {
              resetTodayStats();
              refresh((value) => value + 1);
            },
            children: t("stats.reset")
          }
        ) : null
      ] }),
      !hasStats ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcHint", children: t("stats.empty") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: "dshAcStats", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.sent") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.sent })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.recovered") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.recovered })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.failed") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.failed })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.skipped") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.skipped })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.gaveUp") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.gaveUp })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("stats.looped") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: stats.looped })
          ] })
        ] }),
        codes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcCodes", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dshAcHint", children: [
            t("stats.byCode"),
            ":"
          ] }),
          codes.map(([code, count]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dshAcCode", children: [
            code,
            " ×",
            count
          ] }, code))
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dshAcPanel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dshAcPanelHead", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcPanelTitle", children: t("recovery.title") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcHint", children: t("recovery.hint") }),
      sessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcHint", children: t("recovery.empty") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "dshAcPauseList", children: sessions.map((sessionId) => {
        const recent = attempts.filter((attempt) => attempt.sessionId === sessionId);
        const latest = recent[0];
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcRecovery", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcPauseId", children: sessionId }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            t("recovery.count"),
            ": ",
            recent.length,
            " · ",
            t("recovery.consecutive"),
            ": ",
            latest.consecutive
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            t("recovery.latest"),
            ": ",
            t(`recovery.reason.${latest.reason}`)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("time", { className: "dshAcHint", dateTime: new Date(latest.at).toISOString(), children: new Date(latest.at).toLocaleString() })
        ] }) }, sessionId);
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dshAcPanel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcPanelHead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcPanelTitle", children: t("pause.title") }),
        paused.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "dshAcReset",
            onClick: () => {
              for (const item of paused) unpauseSession(item.sessionId);
              refresh((value) => value + 1);
            },
            children: t("pause.clearAll")
          }
        ) : null
      ] }),
      paused.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcHint", children: t("pause.none") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "dshAcPauseList", children: paused.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dshAcPauseId", children: [
          item.sessionId.slice(0, 8),
          "…"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dshAcHint", children: [
          Math.max(1, Math.ceil((item.until - Date.now()) / 6e4)),
          " ",
          t("pause.minutes")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "dshAcReset",
            onClick: () => {
              unpauseSession(item.sessionId);
              refresh((value) => value + 1);
            },
            children: t("pause.unpause")
          }
        )
      ] }, item.sessionId)) })
    ] })
  ] });
}
function AutoContinueSettingsCard(props) {
  const { t } = props;
  const state2 = props.useAutoContinueSettingsCard((snapshot) => snapshot);
  const [active, setActive] = (0, import_react.useState)("general");
  const prefix = (0, import_react.useId)();
  const group = groups.find((item) => item.id === active);
  const native = hasNativeSettings;
  if (!state2.available) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: "dshAcCard", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RepositoryInvite, { t }),
    !native && !state2.writable && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dshAcReadOnly", role: "status", children: t("chrome.readOnly") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcLayout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dshAcNav", role: "tablist", "aria-label": t("chrome.categories"), children: groups.map((item, index) => {
        const invalid = item.fields.some((name) => state2[name].invalid);
        const title = t(`category.${item.id}.title`);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            role: "tab",
            id: `${prefix}-tab-${item.id}`,
            "data-category": item.id,
            "aria-controls": `${prefix}-panel-${item.id}`,
            "aria-selected": active === item.id,
            tabIndex: active === item.id ? 0 : -1,
            "aria-label": invalid ? `${title}: ${t("chrome.invalidNumber")}` : title,
            onClick: () => setActive(item.id),
            onKeyDown: (event) => {
              const offset = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
              if (!offset && event.key !== "Home" && event.key !== "End") return;
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? groups.length - 1 : (index + offset + groups.length) % groups.length;
              setActive(groups[next].id);
              const button = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[next];
              button?.focus();
              button?.scrollIntoView({ block: "nearest", inline: "nearest" });
            },
            children: [
              title,
              invalid && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dshAcInvalidMark", "aria-hidden": "true", children: "!" })
            ]
          },
          item.id
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dshAcCategory", role: "tabpanel", id: `${prefix}-panel-${active}`, "aria-labelledby": `${prefix}-tab-${active}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcCategoryHeading", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: t(`category.${active}.title`) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: t(`category.${active}.description`) })
        ] }),
        native ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(NativeSettingsForm, { labels: {
          save: t("chrome.save"),
          saving: t("chrome.saving"),
          saveFailed: t("chrome.saveFailed"),
          readOnly: t("chrome.readOnly"),
          unavailable: t("chrome.unavailable")
        }, state: state2, onSave: props.save, onDiscard: props.discard, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dshAcNativeFields", children: [
          group.fields.map((name) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(NativeSettingField, { name, id: `${prefix}-${name}`, state: state2[name], actions: props, disabled: !state2.writable, t }, name)),
          active === "status" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LivePanels, { t })
        ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          group.fields.map((name) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SettingField, { name, id: `${prefix}-${name}`, state: state2[name], actions: props, disabled: !state2.writable, t }, name)),
          active === "status" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LivePanels, { t }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "dshAcFooter", "data-dirty": state2.dirty, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: state2.failed || state2.invalid ? "dshAcInvalid" : "dshAcHint", role: "status", children: t(state2.failed ? "chrome.saveFailed" : state2.invalid ? "chrome.invalidNumber" : state2.saving ? "chrome.saving" : state2.dirty ? "chrome.unsaved" : state2.notificationFeedback ?? "chrome.saved") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "dshAcDiscard", disabled: !state2.dirty || state2.saving, onClick: props.discard, children: t("chrome.discard") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "dshAcSave", disabled: !state2.dirty || state2.invalid || state2.saving || !state2.writable, onClick: props.save, children: t(state2.saving ? "chrome.saving" : "chrome.save") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}

// src/client/composer-toggle.tsx
var import_react3 = require("react");

// src/client/mode-menu.tsx
var import_react2 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var primitives = (() => {
  try {
    return require("@deepseek-ai/dsh-client-ui-primitives");
  } catch {
    return {};
  }
})();
var HostMenu = primitives.Menu;
var HostChevron = primitives.IconChevronDownOutlineRegular;
function ChevronDown() {
  if (HostChevron) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(HostChevron, {});
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { className: "dshAcModeChevronFallback", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m4.5 6.25 3.5 3.5 3.5-3.5" }) });
}
function ModeMenu(props) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const expanded = open && !props.disabled;
  (0, import_react2.useEffect)(() => {
    if (props.disabled) setOpen(false);
  }, [props.disabled]);
  const choose = (id) => {
    setOpen(false);
    if (isSessionMode(id) && id !== props.mode) props.onChange(id);
  };
  if (HostMenu) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      HostMenu,
      {
        open: expanded,
        side: "top",
        portal: true,
        items: props.options,
        selectedId: props.mode,
        onSelect: choose,
        onClose: () => setOpen(false),
        anchor: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: "dshAcModeTrigger",
            disabled: props.disabled,
            "aria-label": props.ariaLabel,
            "aria-haspopup": "menu",
            "aria-expanded": expanded,
            title: props.title,
            onClick: () => setOpen((value) => !value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dshAcModeTriggerLabel", children: props.label }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dshAcModeChevron", "data-open": expanded, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ChevronDown, {}) })
            ]
          }
        )
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dshAcModeMenu", "data-disabled": props.disabled, title: props.title, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dshAcModeTriggerLabel", children: props.label }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dshAcModeChevron", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ChevronDown, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "select",
      {
        className: "dshAcComposerSelect",
        "aria-label": props.selectLabel,
        disabled: props.disabled,
        value: props.mode,
        onChange: (event) => {
          if (isSessionMode(event.target.value)) props.onChange(event.target.value);
        },
        children: props.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: option.id, children: option.label }, option.id))
      }
    )
  ] });
}

// src/client/auto-continue-icon.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function AutoContinueIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { className: "dshAcGlyph", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M8 8C7 5.6 6.1 4.6 4.8 4.6C3.1 4.6 2 6.1 2 8C2 9.9 3.1 11.4 4.8 11.4C6.1 11.4 7 10.4 8 8C9 5.6 9.9 4.6 11.2 4.6C12.9 4.6 14 6.1 14 8C14 9.9 12.9 11.4 11.2 11.4C9.9 11.4 9 10.4 8 8Z" }) });
}

// src/client/native-toast.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var primitives2 = (() => {
  try {
    return require("@deepseek-ai/dsh-client-ui-primitives");
  } catch {
    return {};
  }
})();
var NativeToast = primitives2.Toast;
var hasNativeToast = typeof NativeToast === "function";
function WarningIcon() {
  const Icon = primitives2.IconWarningOutlineRegular;
  if (Icon) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, {});
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { className: "dshAcToastIcon", viewBox: "0 0 16 16", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M8 2.3 14.3 13H1.7L8 2.3Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M8 6.2v3.1M8 11.8v.1" })
  ] });
}

// src/client/composer-toggle.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var HOST_UNAVAILABLE_DELAY_MS = 3e3;
function HostUnavailableToast({ text }) {
  const [visible, setVisible] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    const timer = setTimeout(() => setVisible(true), HOST_UNAVAILABLE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);
  if (!hasNativeToast || !visible) return null;
  const Toast = NativeToast;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Toast, { text, icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(WarningIcon, {}), onDone: () => setVisible(false) });
}
function SaveFailureToast({ text }) {
  const [visible, setVisible] = (0, import_react3.useState)(true);
  if (!hasNativeToast || !visible) return null;
  const Toast = NativeToast;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Toast, { text, icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(WarningIcon, {}), onDone: () => setVisible(false) });
}
function AutoContinueComposerToggle(props) {
  const state2 = props.useAutoContinueComposer((snapshot) => snapshot);
  if (!state2.visible || !props.sessionId) return null;
  const failed = state2.failed.has(props.sessionId);
  const saving = state2.saving.has(props.sessionId);
  const policy = state2.policy;
  const ownMode = sessionMode(policy?.modes ?? {}, props.sessionId);
  const mode = ownMode === "default" ? policy?.inheritedModes?.[props.sessionId] ?? "default" : ownMode;
  const disabled = !policy || !state2.writable || saving;
  const title = props.t(!policy ? "composer.unavailable" : state2.reconnecting ? "composer.reconnecting" : !state2.writable ? "chrome.readOnly" : saving ? "composer.saving" : "composer.scope");
  const modeName = props.t(`composer.${mode}`);
  const defaultName = policy ? `${props.t("composer.default")} (${props.t(`composer.${policy.defaultMode}`)})` : props.t("composer.default");
  const fullModeLabel = mode === "default" ? defaultName : modeName;
  const modeTitle = `${props.t("composer.mode")}: ${fullModeLabel}`;
  const options = [
    { id: "default", label: defaultName },
    { id: "off", label: props.t("composer.off") },
    { id: "recover", label: props.t("composer.recover") },
    { id: "loop", label: props.t("composer.loop") }
  ];
  const enabled = !!policy && mode !== "off";
  const onMode = policy?.inheritedModes?.[props.sessionId] === "off" ? "recover" : "default";
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dshAcComposer", title, "aria-busy": saving || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "dshAcComposerCore", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          role: "switch",
          className: "dshAcIconBtn",
          "data-state": enabled ? "on" : "off",
          "data-stale": state2.reconnecting || void 0,
          "aria-checked": enabled,
          "aria-label": `${props.t("composer.label")}: ${fullModeLabel}`,
          title: `${modeTitle}
${title}`,
          disabled,
          onClick: () => props.setMode(enabled ? "off" : onMode),
          children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AutoContinueIcon, {})
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        ModeMenu,
        {
          mode,
          options,
          label: modeName,
          ariaLabel: modeTitle,
          selectLabel: props.t("composer.mode"),
          title: modeTitle,
          disabled,
          onChange: props.setMode
        }
      )
    ] }),
    policy?.paused && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dshAcComposerLabel", children: props.t("composer.paused") }),
    !policy && hasNativeToast && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(HostUnavailableToast, { text: props.t("composer.unavailable") }),
    failed && hasNativeToast && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SaveFailureToast, { text: props.t("composer.saveFailed") }),
    failed && !hasNativeToast && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dshAcComposerError", role: "status", children: props.t("composer.saveFailed") })
  ] });
}

// src/client/index.ts
var NS = "auto-continue";
var SETTINGS_NS = "auto-continue";
var inject = ["slots", "locale"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "auto-continue: dictionaries");
  ctx.effect(() => ctx.locale.register(NS, "ru", ru), "auto-continue: russian dictionary");
  ctx.effect(() => ctx.locale.register(NS, "ja", ja), "auto-continue: japanese dictionary");
  ctx.effect(() => startBridge(), "auto-continue: host bridge");
  ctx.inject(["settingsScope"], (settingsCtx) => {
    mountSettings(settingsCtx, settingsCtx.settingsScope.bind({ namespace: SETTINGS_NS }));
  });
  ctx.inject(["configForms"], (settingsCtx) => {
    const forms = settingsCtx.configForms;
    mountSettings(settingsCtx, forms.get(SETTINGS_NS));
  });
}
function mountSettings(ctx, scope) {
  const MAX_MIRROR_ATTEMPTS = 3;
  let mirroredLocale;
  let mirrorAttempts = 0;
  const syncLocale = () => {
    const active = ctx.locale.getLocale().active;
    const target = resolveLocale(active);
    const snapshot = scope.getSnapshot();
    if (!canWriteSettings(snapshot)) return;
    if (mirroredLocale !== active) {
      mirroredLocale = active;
      mirrorAttempts = 0;
    }
    if (snapshot.value?.locale === target) return;
    if (mirrorAttempts >= MAX_MIRROR_ATTEMPTS) return;
    mirrorAttempts += 1;
    void scope.set("locale", target);
  };
  ctx.effect(() => scope.subscribe(syncLocale), "auto-continue: locale settings sync");
  ctx.on("locale/change", syncLocale);
  syncLocale();
  const controller = new AutoContinueSettingsCardController(scope, () => ctx.locale.getLocale().active);
  ctx.effect(() => () => controller.dispose(), "auto-continue: settings form");
  ctx.slots.inject(
    "conversation.input.left",
    () => ctx.slots.register(
      {
        name: "conversation.input.left",
        id: "auto-continue",
        locale: NS,
        inject: (sessionId) => controller.injectComposer(sessionId)
      },
      AutoContinueComposerToggle
    )
  );
  ctx.slots.inject(
    "settings.plugin.item",
    () => ctx.slots.register(
      {
        name: "settings.plugin.item",
        key: SETTINGS_NS,
        locale: NS,
        inject: () => controller.inject()
      },
      AutoContinueSettingsCard
    )
  );
  ctx.slots.inject(
    "plugins.bundle.config",
    () => ctx.slots.register(
      {
        name: "plugins.bundle.config",
        key: "dsh-client-auto-continue",
        locale: NS,
        inject: () => controller.inject()
      },
      AutoContinueSettingsPage
    )
  );
}
//# sourceMappingURL=client.js.map
		return module.exports;
	}
});
