const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const kit = require("../web/sound-kit.js");
const sample = "demo_000000";
for (const url of [
  "https://youtu.be/" + sample,
  "https://youtube.com/watch?v=" + sample + "&list=ignored",
  "https://music.youtube.com/watch?v=" + sample,
  "https://www.youtube.com/shorts/" + sample,
]) {
  assert.equal(kit.link(url).url, "https://www.youtube.com/watch?v=" + sample);
}
assert.equal(
  kit.link(
    "https://open.spotify.com/intl-id/track/" + "a".repeat(22) + "?si=ignored",
  ).kind,
  "spotify",
);
for (const url of [
  "javascript:alert(1)",
  "https://youtube.com.fake.example/watch?v=" + sample,
  "https://youtu.be/too-short",
  "https://user@youtube.com/watch?v=" + sample,
  "https://example.com",
  "https://open.spotify.com/track/123",
]) {
  assert.equal(kit.link(url), null);
}
assert.deepEqual(kit.clip({ start: 8, end: 30 }, 10), { start: 8, end: 10 });
assert.deepEqual(kit.clip({ start: 4, end: 2 }, 8), { start: 4, end: 5 });
assert.deepEqual(kit.clip({ start: 7, end: 10 }, 0.5), { start: 0, end: 0.5 });
assert.equal(
  kit.pick([{ key: "a" }, { key: "b" }], "random", () => 0.8).key,
  "b",
);
assert.equal(kit.pick([], "random"), null);
assert.equal(kit.clock(61.2), "1:01");
const code = readFileSync("web/sound.js", "utf8");
const parameter = () => ({
  setValueAtTime() {},
  setTargetAtTime() {},
  linearRampToValueAtTime() {},
  cancelScheduledValues() {},
  exponentialRampToValueAtTime() {},
});
function harness(options = {}, mode = 2) {
  const nodes = {},
    signals = [],
    vibration = [],
    timers = new Set(),
    warnings = [];
  const node = () => ({
    gain: parameter(),
    frequency: parameter(),
    connect(next) {
      return next;
    },
    disconnect() {},
    start(...args) {
      this.args = args;
      signals.push(this);
    },
    stop() {
      this.stopped = true;
    },
  });
  const $ = (k) =>
    (nodes[k] ??= {
      id: k,
      hidden: true,
      classList: { toggle() {} },
      replaceChildren() {},
      querySelector: (k) => $(k),
    });
  const c = {
    SoundKit: kit,
    mode,
    state: "ring",
    ramp9: true,
    localStorage: {
      getItem: (key) =>
        key === "ticket.audio12" ? JSON.stringify(options) : null,
    },
    $: $,
    tr: (x) => x,
    tell: (x) => warnings.push(x),
    navigator: { onLine: false, vibrate: (p) => vibration.push(p) },
    document: { hidden: false },
    window: {},
    ctx: {
      createOscillator: node,
      createGain: node,
      createAnalyser: node,
      createBufferSource: node,
      currentTime: 0,
      destination: {},
    },
    setTimeout(f) {
      timers.add(f);
      return f;
    },
    clearTimeout(f) {
      timers.delete(f);
    },
    clearInterval() {},
    cancelAnimationFrame() {},
  };
  vm.createContext(c);
  vm.runInContext(code + ";this.audio=sound12", c);
  return { c, signals, vibration, timers, warnings };
}
// Saved settings must load before the dashboard defines get() and set().
assert.equal(harness({ snooze: 19 }).c.audio.snooze(), 19);
const track = { size: 10000000, type: "audio/mpeg" };
assert.equal(kit.checkAudio(track, 300), "");
assert.equal(kit.checkAudio({ ...track, size: 10000001 }), "size");
assert.equal(kit.checkAudio(track, 300.1), "duration");
assert.equal(kit.checkAudio({ ...track, type: "video/mp4" }), "format");
const song = {
  duration: 300,
  start: 0,
  end: kit.limits.initial,
  shortClip: true,
};
assert.deepEqual(kit.moveCut(song, "start", 117), { start: 117, end: 147 });
assert.deepEqual(kit.moveCut(song, "end", 280), { start: 117, end: 177 });
assert.deepEqual(kit.moveCut(song, "start", 280), { start: 280, end: 300 });
assert.deepEqual(kit.clip({ start: 0, end: 820 }, 830), { start: 0, end: 820 });
for (const [tone, count] of [2, 3, 2, 3, 9, 9, 6, 8].entries()) {
  const selected = harness({ tone });
  selected.c.audio.tick();
  assert.equal(selected.signals.length, count);
  selected.c.audio.stop();
  assert(selected.signals.every((n) => n.stopped));
}
const invalid = harness({ tone: 8 });
invalid.c.audio.tick();
assert.equal(invalid.signals.length, 2);
const normal = harness();
normal.c.audio.tick();
normal.c.audio.tick();
assert.equal(normal.signals.length, 4);
normal.c.audio.stop();
assert(normal.signals.every((n) => n.stopped));
const quiet = harness({ pattern: 2 }, 1);
quiet.c.audio.tick();
assert.equal(quiet.signals.length, 0);
assert.deepEqual(quiet.vibration[0], kit.patterns[2]);
const once = harness({ loop: false }, 0);
once.c.audio.tick();
once.c.audio.tick();
assert.equal(once.signals.length, 2);
assert.equal(once.vibration.length, 0);
for (const settings of [
  { source: "local", key: "missing" },
  { source: "youtube", video: "https://youtu.be/" + sample },
]) {
  const backup = harness(settings);
  backup.c.audio.tick();
  assert.equal(backup.signals.length, 2);
  assert(backup.warnings[0].includes("Classic"));
  backup.c.audio.stop();
  assert.equal(backup.timers.size, 0);
}
(async () => {
  const frame = Buffer.from([
    84, 73, 84, 50, 0, 0, 0, 5, 0, 0, 3, 84, 101, 115, 116,
  ]);
  const file = new Blob([
    Uint8Array.from([73, 68, 51, 3, 0, 0, 0, 0, 0, frame.length]),
    frame,
  ]);
  file.name = "local.mp3";
  assert.equal((await kit.metadata(file)).title, "Test");
  console.log(
    "PASS sound controls, ID3, link checks, clipping, shuffle, alarm modes, stop and fallback",
  );
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
