// Stamps "added" and "changed" dates on events in data.js for the NEW / UPDATED tags.
// Usage: node stamp.js <old data.js> <new data.js> [YYYY-MM-DD]
// old = the website's data.js before today's refresh (origin/main), new = today's data.js (edited in place).
// added: set to today for an event not in the old file. changed: set to today when an event moved
// (same organizer, track and type within 45 days, like notify.js) or its end date or config changed.
// Existing stamps are kept. Node 18+, no packages.
const fs = require("fs"), vm = require("vm");
const [, , oldF, newF, dayArg] = process.argv;
if (!oldF || !newF) { console.error("usage: node stamp.js <old data.js> <new data.js> [YYYY-MM-DD]"); process.exit(2); }
const today = dayArg || new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const load = src => { const w = {}; vm.runInNewContext(src, { window: w }); return w.EVENTS || []; };
const oldEv = load(fs.readFileSync(oldF, "utf8"));
const src = fs.readFileSync(newF, "utf8");
if (!oldEv.length) { console.log("stamp: old file has no events, nothing stamped"); process.exit(0); }
const key = e => [e.d, e.t, e.org, e.type].join("|");
const days = (a, b) => Math.abs((new Date(a) - new Date(b)) / 864e5);
const newEv = load(src), nkeys = new Set(newEv.map(key));
const oldMap = Object.fromEntries(oldEv.map(e => [key(e), e]));
const vanished = oldEv.filter(e => !nkeys.has(key(e)));
const stamps = {}; let added = 0, changed = 0;
for (const e of newEv) {
  const k = key(e), o = oldMap[k], s = { added: e.added, changed: e.changed };
  if (o) {
    s.added = s.added || o.added; s.changed = s.changed || o.changed;
    if ((o.e || "") !== (e.e || "") || (o.cfg || "") !== (e.cfg || "")) { s.changed = today; changed++; }
  } else {
    const i = vanished.findIndex(v => v.t === e.t && v.org === e.org && v.type === e.type && days(v.d, e.d) <= 45);
    if (i >= 0) { const v = vanished.splice(i, 1)[0]; s.added = s.added || v.added; s.changed = today; changed++; }
    else if (!s.added) { s.added = today; added++; }
  }
  stamps[k] = s;
}
let missed = 0;
const out = src.split("\n").map(l => {
  const m = l.match(/^\s*\{ d: "([\d-]+)".*?t: "(\w+)".*?org: "([^"]+)".*?type: "(\w+)"/);
  if (!m) return l;
  const s = stamps[[m[1], m[2], m[3], m[4]].join("|")]; if (!s) { missed++; return l; }
  let line = l.replace(/, added: "[\d-]+"/, "").replace(/, changed: "[\d-]+"/, "");
  const add = (s.added ? `, added: "${s.added}"` : "") + (s.changed ? `, changed: "${s.changed}"` : "");
  return add ? line.replace(/ \}(,?)\s*$/, add + " }$1") : line;
}).join("\n");
const check = load(out);
if (check.length !== newEv.length) { console.error("stamp: event count changed, data.js left as is"); process.exit(1); }
fs.writeFileSync(newF, out);
console.log(`stamp: ${added} new, ${changed} changed (${today})${missed ? `, ${missed} lines not matched (events must be one line each)` : ""}`);
