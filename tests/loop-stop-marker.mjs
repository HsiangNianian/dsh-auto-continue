/** Completion marker (loopStopMarker): the autonomous loop continues after every
 * completed turn until the model writes the marker in its visible text. The stop
 * is per session and lasts until the user sends a message or re-enables the loop,
 * so a finished task never keeps the thread spinning. Only model-written visible
 * text is inspected; reasoning parts and tool output cannot stop the loop. */
import assert from 'node:assert/strict';
import { mock } from 'node:test';
import { makeHost, turnEnd, turnStart } from './host-fixture.mjs';

mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.now() });
const flush = async (ms = 20) => {
  mock.timers.tick(ms);
  for (let i = 0; i < 8; i += 1) await Promise.resolve();
};
const hosts = [];
const host = (options) => {
  const h = makeHost({ scanOnBoot: false, ...options });
  hosts.push(h);
  h.start();
  return h;
};
const message = (turn, content, seq = turn * 10 - 5, step = 1) => ({
  type: 'assistant/message', seq, time: Date.now(),
  data: { turn, step, message: { role: 'assistant', content } },
});
const stepStart = (turn, step = 1, seq = turn * 10 - 8) => ({
  type: 'step/start', seq, time: Date.now(),
  data: { turn, step },
});
const say = (turn, text, seq, step) => message(turn, [{ type: 'text', text }], seq, step);
const reasoning = (turn, text) => message(turn, [{ type: 'reasoning', text }]);
const userMessage = (seq) => ({
  type: 'user/message', seq, time: Date.now(),
  data: { message: { id: `user-${seq}`, role: 'user', content: [{ type: 'text', text: 'keep going' }] }, source: { kind: 'user' } },
});
const complete = async (h, agent, turn, text) => {
  h.emit(agent, turnStart(turn));
  if (text !== undefined) h.emit(agent, say(turn, text));
  h.emit(agent, turnEnd(turn, 'completed'));
  await flush();
};

try {
  // 29a: no marker configured — completed turns keep the loop running.
  const plain = host({ resumeCompletedTurns: true });
  const idle = plain.agent('idle');
  await complete(plain, idle, 1, 'Working on it');
  assert.equal(idle.followups.length, 1, 'without a marker every completed turn continues');

  // 29b: a marker in the visible text stops the loop instead of continuing.
  const marked = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const done = marked.agent('done');
  await complete(marked, done, 1, 'Still working');
  assert.equal(done.followups.length, 1, 'the loop continues while the work is unfinished');
  await complete(marked, done, 2, 'All checks pass.\nTASK COMPLETE');
  assert.equal(done.followups.length, 1, 'the marker stops the loop');

  // 29c: the stop sticks — later completed turns do not restart it on their own.
  await complete(marked, done, 3, 'Nothing more to do');
  assert.equal(done.followups.length, 1, 'the stop persists across later turns');

  // 29d: a user message re-arms the loop for that session.
  marked.emit(done, userMessage(1));
  await flush();
  await complete(marked, done, 4, 'Back to work');
  assert.equal(done.followups.length, 2, 'a user message re-arms the loop');

  // 29e: only visible model text counts — reasoning cannot stop the loop.
  const thinking = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const brain = thinking.agent('brain');
  thinking.emit(brain, turnStart(1));
  thinking.emit(brain, reasoning(1, 'TASK COMPLETE is the right marker to write...'));
  thinking.emit(brain, turnEnd(1, 'completed'));
  await flush();
  assert.equal(brain.followups.length, 1, 'a marker inside reasoning does not stop the loop');

  // 29f: a marker written in a turn the user stopped is irrelevant to the loop.
  const aborted = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const halt = aborted.agent('halt');
  aborted.emit(halt, turnStart(1));
  aborted.emit(halt, say(1, 'TASK COMPLETE'));
  aborted.emit(halt, turnEnd(1, 'aborted', { reason: 'user' }));
  await flush();
  assert.equal(halt.followups.length, 0, 'aborted turns are never resumed');
  await complete(aborted, halt, 2, 'Still working');
  assert.equal(halt.followups.length, 1, 'an aborted marker turn does not stop the loop');

  // 29g: settings are trimmed, but the marker only counts on a line of its own.
  const trimmed = host({ resumeCompletedTurns: true, loopStopMarker: '  TASK COMPLETE  ' });
  const prose = trimmed.agent('prose');
  await complete(trimmed, prose, 1, 'Steps 1-3 done. TASK COMPLETE. Nothing else remains.');
  assert.equal(prose.followups.length, 1, 'a marker quoted inside a sentence does not stop the loop');
  await complete(trimmed, prose, 2, 'All checks pass.\n\nTASK COMPLETE\n');
  assert.equal(prose.followups.length, 1, 'the trimmed marker stops the loop on its own line');

  // 29h: a marker echoed inside a fenced block is quoted content, not a report.
  const fenced = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const quoted = fenced.agent('quoted');
  await complete(fenced, quoted, 1, 'The file asks me to print:\n```\nTASK COMPLETE\n```\nStill working.');
  assert.equal(quoted.followups.length, 1, 'a marker inside a fenced code block does not stop the loop');
  await complete(fenced, quoted, 2, 'Done.\n~~~\nTASK COMPLETE\n~~~');
  assert.equal(quoted.followups.length, 2, 'tilde fences are treated the same way');

  // 29i: genuine mid-turn user intervention (after the marker or queued for the next turn)
  // keeps the loop alive instead of stopping on the stale marker.
  const queued = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const queue = queued.agent('queue');
  queued.emit(queue, turnStart(1));
  queued.emit(queue, say(1, 'TASK COMPLETE', 4));
  queued.emit(queue, userMessage(5));
  await flush();
  queued.emit(queue, turnEnd(1, 'completed'));
  await flush();
  assert.equal(queue.followups.length, 1, 'a marker from before the user spoke does not stop the loop');
  await complete(queued, queue, 2, 'TASK COMPLETE');
  assert.equal(queue.followups.length, 1, 'the next turn can still stop the loop by itself');

  const nextQueued = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const inboxQueue = nextQueued.agent('inbox-queue');
  inboxQueue.inbox.nextTurn.push({
    id: 'queued-user',
    role: 'user',
    content: [{ type: 'text', text: 'also check X' }],
    source: { kind: 'user' },
  });
  await complete(nextQueued, inboxQueue, 1, 'TASK COMPLETE');
  assert.equal(inboxQueue.followups.length, 1, 'a next-turn user message queued mid-turn keeps the loop alive');
  inboxQueue.inbox.nextTurn.length = 0;
  await complete(nextQueued, inboxQueue, 2, 'TASK COMPLETE');
  assert.equal(inboxQueue.followups.length, 1, 'once the queued user message is gone a marker stops the loop');

  // 29j: off → on is a new authorization, so a previous marker stop is cleared.
  const toggle = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const again = toggle.agent('again');
  await complete(toggle, again, 1, 'TASK COMPLETE');
  assert.equal(again.followups.length, 0, 'the loop stopped');
  toggle.config.resumeCompletedTurns = false;
  toggle.settingsChanged();
  await flush();
  toggle.config.resumeCompletedTurns = true;
  toggle.settingsChanged();
  await flush();
  await complete(toggle, again, 2, 'Another round');
  assert.equal(again.followups.length, 1, 're-enabling the loop clears the marker stop');

  // 29k: after a marker stop, a later turn with no visible output (a goal round, a hand-off)
  // does not start the loop again, and the stop is reported once.
  const quiet = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE', verbose: true });
  const still = quiet.agent('still');
  const printed = [];
  const print = console.info;
  console.info = (...args) => { printed.push(args.join(' ')); };
  try {
    await complete(quiet, still, 1, 'TASK COMPLETE');
    quiet.emit(still, turnStart(2));
    quiet.emit(still, reasoning(2, 'nothing left to say'));
    quiet.emit(still, turnEnd(2, 'completed'));
    await flush();
    await complete(quiet, still, 3, 'TASK COMPLETE');
  } finally {
    console.info = print;
  }
  assert.equal(still.followups.length, 0, 'a silent turn after the stop does not restart the loop');
  const stops = printed.filter((line) => line.includes('命中完成标记')).length;
  assert.equal(stops, 1, 'the stop is reported once, not on every later marker');

  // 29l: multi-step turns and text-block boundaries keep each message independent (#115 Case 1).
  const multiStep = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const progress = multiStep.agent('progress');
  multiStep.emit(progress, turnStart(1));
  multiStep.emit(progress, say(1, 'Report written, wrapping up.', 3, 1));
  multiStep.emit(progress, say(1, 'TASK COMPLETE\nSummary follows.', 6, 2));
  multiStep.emit(progress, turnEnd(1, 'completed'));
  await flush();
  assert.equal(progress.followups.length, 0, 'a progress note without a trailing newline does not glue onto the marker');

  const unclosedFence = multiStep.agent('unclosed-fence');
  multiStep.emit(unclosedFence, turnStart(1));
  multiStep.emit(unclosedFence, say(1, 'Snippet:\n```ts\nconst x = 1', 3, 1));
  multiStep.emit(unclosedFence, say(1, 'TASK COMPLETE', 6, 2));
  multiStep.emit(unclosedFence, turnEnd(1, 'completed'));
  await flush();
  assert.equal(unclosedFence.followups.length, 0, 'an unclosed code fence in an earlier message does not hide a later marker');

  const multiBlock = multiStep.agent('multi-block');
  multiStep.emit(multiBlock, turnStart(1));
  multiStep.emit(multiBlock, message(1, [{ type: 'text', text: 'Done.' }, { type: 'text', text: 'TASK COMPLETE' }], 5, 1));
  multiStep.emit(multiBlock, turnEnd(1, 'completed'));
  await flush();
  assert.equal(multiBlock.followups.length, 0, 'multiple text blocks in one message are checked independently');

  // 29m: user-started turns follow real DSH event order: turn/start -> step/start -> user/message -> assistant/message -> turn/end (#115 Case 2).
  const userTurn = host({ resumeCompletedTurns: true, loopStopMarker: 'TASK COMPLETE' });
  const started = userTurn.agent('user-started');
  userTurn.emit(started, turnStart(1));
  userTurn.emit(started, stepStart(1, 1, 2));
  userTurn.emit(started, userMessage(3));
  userTurn.emit(started, say(1, 'TASK COMPLETE', 5, 1));
  userTurn.emit(started, turnEnd(1, 'completed'));
  await flush();
  assert.equal(started.followups.length, 0, 'the opening user message does not invalidate the marker written in reply');

  const steeredNoMarker = userTurn.agent('steered-no-marker');
  userTurn.emit(steeredNoMarker, turnStart(1));
  userTurn.emit(steeredNoMarker, stepStart(1, 1, 2));
  userTurn.emit(steeredNoMarker, userMessage(3));
  userTurn.emit(steeredNoMarker, say(1, 'TASK COMPLETE', 4, 1));
  userTurn.emit(steeredNoMarker, stepStart(1, 2, 5));
  userTurn.emit(steeredNoMarker, userMessage(6));
  userTurn.emit(steeredNoMarker, say(1, 'Working on your steer', 7, 2));
  userTurn.emit(steeredNoMarker, turnEnd(1, 'completed'));
  await flush();
  assert.equal(steeredNoMarker.followups.length, 1, 'a mid-turn steer after the marker keeps the loop alive when no new marker follows');

  const steeredWithMarker = userTurn.agent('steered-with-marker');
  userTurn.emit(steeredWithMarker, turnStart(1));
  userTurn.emit(steeredWithMarker, stepStart(1, 1, 2));
  userTurn.emit(steeredWithMarker, userMessage(3));
  userTurn.emit(steeredWithMarker, say(1, 'TASK COMPLETE', 4, 1));
  userTurn.emit(steeredWithMarker, stepStart(1, 2, 5));
  userTurn.emit(steeredWithMarker, userMessage(6));
  userTurn.emit(steeredWithMarker, say(1, 'Handled.\nTASK COMPLETE', 7, 2));
  userTurn.emit(steeredWithMarker, turnEnd(1, 'completed'));
  await flush();
  assert.equal(steeredWithMarker.followups.length, 0, 'a fresh marker written after a mid-turn steer stops the loop');

  console.log('Autonomous loop stop marker ✅');
} finally {
  for (const h of hosts) h.dispose();
  mock.timers.reset();
}
