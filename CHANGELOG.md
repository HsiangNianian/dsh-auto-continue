# Changelog

## [0.24.3](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.24.3) — 2026-12-30

### Fixed

- Autonomous loop stop marker detection missed multi-step turns where the model wrote progress text between tool calls without a trailing newline, because all `assistant/message` text in the turn was concatenated with no separator (and unclosed code fences could leak into later messages). Each assistant message's text blocks are now checked independently ([#115](https://github.com/HsiangNianian/dsh-auto-continue/issues/115), [#116](https://github.com/HsiangNianian/dsh-auto-continue/pull/116), thanks @laurence8023)
- Autonomous loop stop marker detection never worked on user-started turns because `turn/start` snapshotted `loopEpoch` before DSH emitted the turn's opening `user/message`, which bumped `loopEpoch` and invalidated the reply's marker. The epoch is now captured when the marker itself is emitted, and `turn/end` also checks `agent.inbox.nextTurn` so a user message queued mid-turn still keeps the loop alive ([#115](https://github.com/HsiangNianian/dsh-auto-continue/issues/115), [#116](https://github.com/HsiangNianian/dsh-auto-continue/pull/116), thanks @laurence8023)

[Upgrade instructions and validation](docs/releases/v0.24.3.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.24.2...v0.24.3)

## [0.24.2](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.24.2) — 2026-12-25

### Changed

- Removed the `<0.4.0-0` upper bound from `engines.dsh` (now `>=0.1.0-rc.7`) and the optional `@deepseek-ai/dsh-settings` peer dependency (now `^0.1.0-rc.7 || ^0.1.7-0 || ^0.2.0-rc.1 || >=0.3.0-rc.1 || >=0.4.0-0`) so DSH `0.4.0-alpha.1` and future runtimes load the plugin instead of rejecting it as `incompatible-version` ([#114](https://github.com/HsiangNianian/dsh-auto-continue/issues/114), thanks @raphael-y7)

### Docs

- Updated the compatibility table and notes in all four READMEs for DSH 0.3+ / `0.4.0-alpha.1` and the uncapped `engines.dsh` policy ([#114](https://github.com/HsiangNianian/dsh-auto-continue/issues/114))

[Upgrade instructions and validation](docs/releases/v0.24.2.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.24.1...v0.24.2)

## [0.24.1](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.24.1) — 2026-12-18

### Fixed

- A continuation that failed before the host recorded it went back into the next-turn queue, and the retry queued a new one ahead of it. After the retry succeeded, the old one started another turn with no new input or failure. Before sending a continuation, the plugin now removes its previous one if it is still queued. It matches by message ID, so a queued user message is never touched, even if its text is also "继续" ([#111](https://github.com/HsiangNianian/dsh-auto-continue/issues/111), thanks @LinLin00000000)

### Docs

- On DSH 0.3 the settings card is on **Plugins → dsh-client-auto-continue**, not the **Settings** page; every README now says so under the compatibility table ([#110](https://github.com/HsiangNianian/dsh-auto-continue/issues/110), thanks @sam920)

[Upgrade instructions and validation](docs/releases/v0.24.1.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.24.0...v0.24.1)

## [0.24.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.24.0) — 2026-12-14

### Added

- **DSH 0.3.0 support**: DSH 0.3.0 refuses to install 0.23.0, whose `peerDependencies` stop at 0.2. The host bundle now builds against the 0.3.0 packages, settings mount through the configuration-form service on the bundle's own page, and the in-message stream guard reads live `agent/assistant-stream` frames ([#108](https://github.com/HsiangNianian/dsh-auto-continue/pull/108), thanks @abworks-dev)

### Fixed

- The in-message stream guard only read `assistant/chunk` session events, which newer hosts no longer record (0.2.2-rc.1 already streamed chunks live only), so it never saw streamed text there. It now reads the live frames, and still handles recorded `assistant/chunk` events on hosts that write them ([#108](https://github.com/HsiangNianian/dsh-auto-continue/pull/108))

### Changed

- The last recorded `request/header` is read directly instead of through `foldRequestHeader`, which `@deepseek-ai/dsh-session` 0.3.0 no longer exports. Tool-result surface ranges are read as `startSeq` / `endSeq`, falling back to the older `start` / `end`
- `package.json` declares `engines`: Node 22.19 or newer, DSH 0.1.0-rc.7 up to (not including) 0.4.0
- The settings entry points for DSH 0.1.6 and earlier (`settingsScope` and the `settings.plugin.item` card) stay; each host mounts only the one it declares

[Upgrade instructions and validation](docs/releases/v0.24.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.23.0...v0.24.0)

## [0.23.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.23.0) — 2026-12-11

### Changed

- **Plugin message source is on by default** (`usePluginSource`, now `true`): continue messages are marked `plugin:dsh-client-auto-continue`, so the plugin always recognizes its own continues and they never reset **Max consecutive** as if you had stepped in. They also no longer bump the session's last-activity time in the session list. Turn it off to go back to `user`-source messages. If you saved the switch as off before, your saved value is kept ([#103](https://github.com/HsiangNianian/dsh-auto-continue/issues/103))

### Fixed

- After startup the storage sweep listed every stored session again every 3 seconds for the whole `freshMs` window (15 minutes by default), keeping the CPU busy with large session stores. Once a pass has settled every session (no failed read to retry, no child session past the per-pass quota, no root left to wake), it stops listing. A settings change or a manual unpause allows one more pass ([#99](https://github.com/HsiangNianian/dsh-auto-continue/issues/99), thanks @fataldeity-lab)
- The loop guard missed a turn that repeated the same sentence while cycling through the same few tool calls (`A B C A B C`): any tool call reset the identical-message count. Now only a call this run has not seen before (same name and arguments) counts as progress ([#103](https://github.com/HsiangNianian/dsh-auto-continue/issues/103), thanks @KelvinL123)
- A request rejected as too large (HTTP 413, `request body too large`, `payload too large`), common once images pile up in the context, was classified as retryable, so the same oversized request was sent again and again. It is now a permanent error: skipped, with a notification if enabled ([#101](https://github.com/HsiangNianian/dsh-auto-continue/issues/101), thanks @KelvinL123)

[Upgrade instructions and validation](docs/releases/v0.23.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.22.0...v0.23.0)

## [0.22.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.22.0) — 2026-11-30

### Added

- **Autonomous loop stop marker** (`loopStopMarker`, default `''`): autonomous loop mode continues every completed turn, so a finished task kept talking to itself until `loopMaxIterations` or a manual stop. With a marker set, a completed turn that writes it on a line of its own ends the loop for that session, with one notification. Later silent turns (a goal round, a hand-off) don't start it again ([#98](https://github.com/HsiangNianian/dsh-auto-continue/pull/98), thanks @tonbiattack)
  - A marker that is only quoted, mid-sentence or inside a fenced code block, doesn't count, so text the agent reads and repeats back can't stop the loop early. Tool output and reasoning can't trip it either.
  - The stop lives in memory: sending a message or turning the loop back on re-arms it, and a message queued while a turn runs keeps the loop alive when that turn ends.
  - The model only writes the marker because your `continueTextLoop` tells it to. The README has a ready-made pair.
- **Japanese** (`ja`, `ja-*`): settings, composer menu, notifications, host notices and the built-in continue, guard and loop texts, plus `README.ja.md` ([#100](https://github.com/HsiangNianian/dsh-auto-continue/pull/100))

### Fixed

- The restart wake-up that lists interrupted child sessions was written in English for Russian sessions, around Russian interruption causes. It now uses the session's language for every locale ([#100](https://github.com/HsiangNianian/dsh-auto-continue/pull/100))

[Upgrade instructions and validation](docs/releases/v0.22.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.21.1...v0.22.0)

## [0.21.1](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.21.1) — 2026-11-26

### Fixed

- With **Resume goals** (`resumeGoals`) on, a continuation re-armed any `active` goal that was disarmed, including one the user disarmed by stopping a turn. After a stop followed by a retryable error, goal rounds started again on their own. The plugin now reads the session log and leaves the goal disarmed when the user's last stop is newer than the last goal `resume` or `create`. The failed turn is still retried. Restarts, loop-guard cancels and other host cancels still re-arm as before ([#97](https://github.com/HsiangNianian/dsh-auto-continue/pull/97), thanks @xiaobaifly7)

[Upgrade instructions and validation](docs/releases/v0.21.1.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.21.0...v0.21.1)

## [0.21.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.21.0) — 2026-11-25

### Added

- **Continue text (unanswered question)** (`continueTextQuestion`): when the step a restart or error cut off was an `ask_user_question` the user has not answered, the plugin sends this instead of the usual continue text, without a guard note. It says the message is automatic and asks the model to ask again and wait. Before, "continue" plus the guard note read as the user's answer, and the model went on without one. Built-in en / zh / ru defaults ([#96](https://github.com/HsiangNianian/dsh-auto-continue/pull/96), thanks @xiaobaifly7)

### Fixed

- Restart and retryable-error recovery no longer resume a session whose goal is `blocked`, or `paused` unless **Resume goals** and **Resume paused goals** are both on. A goal that can't be read is treated as held. This covers live sessions, closed subagents and the restart wake of a main conversation. `max-tokens` and silent-turn continuations, the autonomous loop and **Resume now** are unchanged ([#96](https://github.com/HsiangNianian/dsh-auto-continue/pull/96))
- `maxConsecutive` now holds across host restarts. The startup scan rebuilds the count from the continuations already in the session log (since the last user message, user stop or visible answer), so continue → crash → restart no longer loops forever. Nothing new is stored ([#96](https://github.com/HsiangNianian/dsh-auto-continue/pull/96))

[Upgrade instructions and validation](docs/releases/v0.21.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.20.2...v0.21.0)

## [0.20.2](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.20.2) — 2026-11-19

### Fixed

- The loop guard missed a model stuck cycling short lines inside one streamed message (`Then: fill domain, go.` / `Writing.` for 92k characters). The stream check only counted adjacent near-duplicate paragraphs of 40+ characters, so short lines and alternating lines never added up. It now also keeps the last 40 paragraphs (or lines, when a block runs on without a blank line) and cancels the turn when 8 or fewer of them are distinct. Rules, code fences and other segments with no letters or digits are ignored ([#93](https://github.com/HsiangNianian/dsh-auto-continue/issues/93), thanks @Baka999)

[Upgrade instructions and validation](docs/releases/v0.20.2.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.20.1...v0.20.2)

## [0.20.1](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.20.1) — 2026-11-16

### Fixed

- The startup sweep of stored sessions could run the host out of memory on a large profile: it decoded the full log of every stored session before checking whether the last turn was recent, and the host then restarted and did the same again. One host start now reads at most 32 stored logs, most recently active first (from the projection checkpoint cache, falling back to creation time). The checkpoint only orders the reads, so freshness is still decided by the tail of the log. Each session counts once even when its read is retried ([#91](https://github.com/HsiangNianian/dsh-auto-continue/pull/91), thanks @anthonyhann)

[Upgrade instructions and validation](docs/releases/v0.20.1.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.20.0...v0.20.1)

## [0.20.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.20.0) — 2026-11-16

### Added

- **Cold resume for failed subagents** (with `resumeSubagentSessions` on): DSH disposes a background subagent as soon as a turn fails, so a live resend never reached it. The engine now asks the host's subagent service to resume the child from its persisted session and delivers the continuation to the child itself, under the child's own cooldown and retry cap. The main conversation is not woken ([#90](https://github.com/HsiangNianian/dsh-auto-continue/pull/90), thanks @kesha4)
- When the host cannot resume the child (no persistence, no live parent, or an older host without the service), the failure is handed to the main conversation as one message, at most once every five minutes. It waits if the main conversation is not loaded, and stays silent while the main conversation is recovering itself so its own continuation is not cancelled ([#90](https://github.com/HsiangNianian/dsh-auto-continue/pull/90))

### Fixed

- Child hand-offs are sent like any other continuation (configured message source, tracked as the plugin's own echo), so the main conversation does not treat them as the user stepping in and reset its retry and loop counters

[Upgrade instructions and validation](docs/releases/v0.20.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.19.0...v0.20.0)

## [0.19.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.19.0) — 2026-11-13

### Added

- Subagent sessions now get live auto-continue for failed, output-limit and silent turns when their main conversation has auto-continue enabled, controlled by the new **Resume subagent sessions** setting (`resumeSubagentSessions`, off by default). It only helps while the child is still loaded: DSH 0.2.2 closes a background subagent as soon as a turn fails and reports the failure to its parent, so most failed children are already gone by the time the grace period ends. Subagent lineage follows only `origin: 'subagent'` parents (a forked main conversation is not treated as a child), subagents still never run the autonomous loop, are never loop-guard restarted, and are not recovered by the startup scan or stored-session sweep; **Resume now** works for them when enabled, and pausing or turning off the parent cancels queued child continuations for inherited modes. ([#84](https://github.com/HsiangNianian/dsh-auto-continue/pull/84), thanks @kesha4)
- Russian (`ru` / `ru-*`) localization: the settings card, composer switch and mode menu, browser notifications, built-in continue / guard / loop texts, and the plugin's own metadata. `zh`/`zh-*` and every other locale (including English) keep their existing strings and fallbacks unchanged. With a `ru` locale and the default texts, the continue message the model receives is now Russian (`Продолжай`) instead of English. ([#84](https://github.com/HsiangNianian/dsh-auto-continue/pull/84), thanks @kesha4)

### Fixed

- Restart recovery works again on DSH 0.2.2. A clean host shutdown now writes the cancelled turn as `aborted` with cause `disposed`, which the startup scan and the stored-session sweep read as a manual stop and skipped without logging anything. Both now treat a host-closed turn as a restart interruption, the same way the child-session hand-off already did, and a stop you made yourself still never matches ([#87](https://github.com/HsiangNianian/dsh-auto-continue/pull/87), thanks @palxex)
- The composer switch no longer flips to off for a few seconds whenever the status bridge drops (engine rebuild, sleep, an idle connection being cut). It keeps the last known setting, dimmed and read-only, until the bridge is back; the first reconnect happens after 500 ms instead of 3 s, and the host sends a `: ping` comment every 20 s ([#86](https://github.com/HsiangNianian/dsh-auto-continue/issues/86), thanks @simon333888)
- Turning **Resume subagent sessions** off no longer stops **Wake child sessions after restart** from collecting children it had already seen live

### Changed

- The composer control is now one 28px ∞ icon switch plus a chevron-only mode menu, instead of icon, label, switch and dropdown (about 200px). The mode name moved into the menu, tooltip and accessible name, and the borrowed refresh icon is gone ([#86](https://github.com/HsiangNianian/dsh-auto-continue/issues/86))
- The READMEs are reorganized around install, usage and settings tables, with a new Russian README and Russian banner, demo and workflow map ([#89](https://github.com/HsiangNianian/dsh-auto-continue/pull/89))

### Maintenance

- The restart runtime test takes the DSH fixture cohort and the shutdown shape (`kill` or `dispose`), and CI runs it against 0.2.1-rc.2 and 0.2.2-rc.1
- `npm run docs:assets` regenerates the banners and the social preview; the workflow map stays an [Archify](https://github.com/tt-a1i/archify) export

[Upgrade instructions and validation](docs/releases/v0.19.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.18.0...v0.19.0)

## [0.18.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.18.0) — 2026-11-10

### Added

- **Offline hold** (`pauseWhenOffline`, on by default; `offlineCheckMs`, default 15000): a network-error retry first checks that the host is online and, while it is not, waits and re-checks without consuming `maxConsecutive`, then resumes through the usual grace period and cooldown ([#81](https://github.com/HsiangNianian/dsh-auto-continue/issues/81), thanks @xiuchuan666)
- **Autonomous loop round limit** (`loopMaxIterations`, default 0 = unlimited): stop the loop after N rounds per session and report it once; a user message or turning the loop back on resets the count ([#81](https://github.com/HsiangNianian/dsh-auto-continue/issues/81))
- **Child-session hand-off** (`resumeInterruptedChildren`, off by default): the startup scan now judges subagent and team-member sessions that a restart interrupted (`open-turn`, `aborted{disposed|legacy}`, `interrupted`, `max-tokens`, or a retryable `error`) and sends their root session one message listing them, once per batch signature. Child sessions are still never resumed directly; parents that finished cleanly or that the user stopped by hand are skipped, and at most 8 child logs are cold-read per pass from a dedicated ledger that does not consume the main scan budget
- **Goal re-arm** (`resumeGoals`, off by default): after any auto-continue send (or a child-session wake-up), re-arm an `active` goal that the host disarmed on restart, so its continuation rounds can run again. `goals.resume` performs no human-authorization check in the service layer, so automatic use acts on the user's behalf — hence opt-in only
- **Resume paused goals** (`resumePausedGoals`, off by default): also resume goals the user paused by hand; gated behind `resumeGoals` ([#77](https://github.com/HsiangNianian/dsh-auto-continue/issues/77), [#80](https://github.com/HsiangNianian/dsh-auto-continue/pull/80), thanks @loyalchiiina)
- **Plugin message source** (`usePluginSource`, off by default): send continue prompts with `source.kind: 'plugin:dsh-client-auto-continue'` instead of `user`; echo matching accepts both, including messages queued before the switch changes ([#79](https://github.com/HsiangNianian/dsh-auto-continue/pull/79), thanks @fu050409)

### Fixed

- Child-session hand-off ignores interruptions older than `freshMs`, so a long-finished root session is not woken for a child cut off days ago, and a woken root is restored with the model its log recorded ([#80](https://github.com/HsiangNianian/dsh-auto-continue/pull/80))

### Maintenance

- Startup scan diagnostics report subagent / no-origin / other-origin session counts, and an unresolvable parent chain is logged once per session instead of every round
- Recovery test fixtures keep the offline hold off so they never depend on the machine's real network; the new suite fakes DNS and network interfaces

[Upgrade instructions and validation](docs/releases/v0.18.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.4...v0.18.0)

## [0.17.4](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.4) — 2026-11-07

### Fixed

- Retry `MALFORMED_RESPONSE` errors without treating keywords in echoed tool arguments as permanent authentication, quota or configuration failures ([#75](https://github.com/HsiangNianian/dsh-auto-continue/issues/75), thanks @yuloop)
- Apply the shared classification fix to live errors, loaded-session startup scans and stored-session scans, preserving explicit HTTP 401/403 checks, custom overrides and retry limits

### Maintenance

- Add regression coverage across all three recovery paths, permanent-error boundaries, the consecutive-attempt cap and custom-pattern precedence
- Update both READMEs with the built-in behavior and removal of the temporary workaround

[Upgrade instructions and validation](docs/releases/v0.17.4.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.3...v0.17.4)

## [0.17.3](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.3) — 2026-11-02

### Fixed

- Extend the compact composer viewport fallback from 460px to 640px, covering the 584px DS-Bot / dsh-pocket layout when its query container is removed ([#72](https://github.com/HsiangNianian/dsh-auto-continue/issues/72), thanks @jasoneri)
- Keep the icon, switch and mode arrow available, with pause/error text below the controls

### Documentation

- Add measured 584px before/after screenshots and document restart/reload steps in both READMEs

[Upgrade instructions, screenshots and validation](docs/releases/v0.17.3.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.2...v0.17.3)

## [0.17.2](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.2) — 2026-11-02

### Fixed

- Use English for missing or unsupported locales, while preserving Chinese for `zh` and `zh-*`, across host prompts, browser locale synchronization and settings-save notifications ([#73](https://github.com/HsiangNianian/dsh-auto-continue/pull/73), thanks @kesha4)
- Keep host prompts in English when an older tab writes a raw locale such as `ru` after the browser's bounded synchronization attempts are exhausted
- Preserve custom prompt text and the three-write limit per active browser locale

### Maintenance

- Rebuild source maps with LF source content and enforce LF text checkouts for consistent builds across platforms
- Add regression coverage for missing and unsupported locales, Chinese regional tags, mixed client versions and localized save notifications

[Upgrade instructions, validation and known limits](docs/releases/v0.17.2.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.1...v0.17.2)

## [0.17.1](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.1) — 2026-10-30

### Fixed

- Keep the mobile composer compact with DS-Bot and dsh-pocket, even when the host's size query container is removed, so the controls leave room for typing ([#72](https://github.com/HsiangNianian/dsh-auto-continue/issues/72))
- Wrap pause notices and legacy save errors below the controls on narrow screens, preserving the original switch, mode menu and accessible labels
- Include the rollback fix first shipped in 0.17.1-rc.1: skip `message-ops` maintenance turns in silent recovery, autonomous followups and startup scans, and cancel automatic sends queued before a rollback ([#69](https://github.com/HsiangNianian/dsh-auto-continue/issues/69))
- Keep maintenance turns out of recovery statistics and retry-budget resets, including unfinished maintenance windows found after a restart
- Treat missing prompt template variables as permanent configuration failures when error classification is enabled, avoiding retries that cannot reach the model

### Maintenance

- Include the native settings form, maintenance-turn, configuration-error and stable/prerelease publishing regression coverage added since 0.17.0
- Keep stable releases on `latest` and prereleases on `next`, with reviewed release notes for both

[Upgrade instructions, validation and known limits](docs/releases/v0.17.1.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.0...v0.17.1)

## [0.17.1-rc.1](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.1-rc.1) — 2026-10-27

Pre-release patch, available on the `next` dist-tag

### Fixed

- Stop `@240xu/dsh-message-ops` rollback notices from triggering silent recovery or autonomous followups, and cancel sends queued before the rollback ([#69](https://github.com/HsiangNianian/dsh-auto-continue/issues/69))
- Exclude those maintenance turns from recovery statistics and retry-budget resets, as well as startup recovery of loaded and stored sessions, including unfinished maintenance windows
- Treat missing prompt template variables as permanent configuration failures when error classification is enabled, avoiding repeated attempts that cannot reach the model

### Maintenance

- Publish prereleases to `next` on npm and GitHub Packages, and mark GitHub Releases as prereleases without replacing the latest stable release
- Add regression coverage for maintenance turns, startup scans, configuration errors and prerelease publishing, alongside the native settings form tests added since 0.17.0

[Upgrade instructions, validation and known limits](docs/releases/v0.17.1-rc.1.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.17.0...v0.17.1-rc.1)

## [0.17.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.17.0) — 2026-10-23

### Added

- Restore the compact auto-continue switch beside the message input, now with a refresh icon and a native mode menu that shows the current mode
- Show one delayed toast when the host stays unavailable for three seconds, without flashing on a normal page load
- Localize the plugin title and description through `locale` metadata

### Changed

- Collapse the label to its icon and the mode menu to its arrow with the same composer container query as the native permission picker, keeping the switch and menu on one line on phones
- Report session-mode save failures with the host's toast instead of inline red composer text; saving and disconnected states now rely on the disabled controls and their tooltip
- Keep the switch and mode menu disabled while saving, disconnected or read-only, with keyboard access to the mode menu
- Keep the switch scoped to the current conversation, with Follow default selected when switching back on
- Move the settings fields, switches and default-mode selector onto DSH's native `SettingsForm`, `SettingsValueField`, `Switch` and `SegmentedControl` primitives, keeping the legacy card for older hosts
- Remove the charcoal header banner; keep the GitHub invitation as a lightweight link row

### Fixed

- Avoid the composer's invisible select styles leaking onto the settings card's **Default session mode** select, which made clicks anywhere open a full-screen selector until a reload

## [0.16.0](https://github.com/HsiangNianian/dsh-auto-continue/releases/tag/v0.16.0) — 2026-10-23

### Added

- Choose **Off**, **Recovery only** or **Autonomous loop** for each conversation from the control beside the message input, or use **Follow default** to inherit the profile setting ([#67](https://github.com/HsiangNianian/dsh-auto-continue/issues/67), [#68](https://github.com/HsiangNianian/dsh-auto-continue/pull/68))
- Save conversation modes on the host so they survive restarts and sync across tabs, with English and Chinese labels

### Changed

- The composer control now changes only the current conversation, while **Enable auto-continue globally** and **Default session mode** live in the plugin settings
- Existing global pause and autonomous-loop preferences remain in effect for conversations following the default
- Switching a conversation Off cancels pending automatic sends and excludes it from the loop guard, while leaving any current turn running
- Switching from Autonomous loop to Recovery only cancels pending autonomous followups, and re-enabling a mode does not revive cancelled sends
- **Resume now** still requests one manual followup while paused or Off without changing the saved mode

### Fixed

- Avoid duplicate settings namespaces on hosts exposing both legacy and profile settings APIs, addressing the `settings/conflict` save failure reported in [#64](https://github.com/HsiangNianian/dsh-auto-continue/issues/64) ([#65](https://github.com/HsiangNianian/dsh-auto-continue/pull/65))
- Import old auto-continue settings from `settings-legacy.yaml` once per profile, keeping explicit profile values and concurrent edits, leaving the source file untouched and preventing old values from returning after a full settings reset
- Hold automatic recovery and the loop guard while a required settings import is pending or fails, without waiting for an editor when there is nothing to import
- Keep legacy YAML source text out of parser warnings and errors, and retain the bundled parser's ISC license

### Maintenance

- Align the DSH development packages on `0.1.2-rc.1`, Cordis on `4.0.2` and Schemastery on `3.18.2`, removing the mixed dependency versions left by a partial update ([#66](https://github.com/HsiangNianian/dsh-auto-continue/pull/66))
- Add regression coverage for conversation modes, delayed sends, settings persistence and migration failures
- Publish GitHub release bodies from checked-in notes and fail before publishing if the notes file is missing or empty

[Upgrade instructions, validation and known limits](docs/releases/v0.16.0.md) · [Full changes](https://github.com/HsiangNianian/dsh-auto-continue/compare/v0.15.0...v0.16.0)

## Earlier releases

Release notes for v0.15.0 and earlier are available on [GitHub Releases](https://github.com/HsiangNianian/dsh-auto-continue/releases)
