const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../ambience.js'), 'utf8');
function fixture(options = {}) {
  const state = {section: -1, modal: false, hidden: false, ...options};
  const events = {}, documentEvents = {}, media = {}, saved = new Map();
  if (options.savedPause) saved.set('bmd-ambient-paused', 'true');
  const classes = () => ({add(){}, remove(){}, toggle(){}});
  const videos = [0, 1].map(n => ({paused: true, dataset: {src: `clip-${n}.mp4`}, classList: classes(),
    getAttribute(name){return name === 'src' ? this.src || null : null;},
    addEventListener(){}, pause(){this.paused = true;}, play(){this.paused = false;return Promise.resolve();}}));
  const panels = videos.map(video => ({classList: classes(), querySelector(){return video;}}));
  const stage = {classList: classes(), querySelectorAll(){return panels;}};
  const toggle = {hidden: true, addEventListener(type, fn){this[type] = fn;}, setAttribute(){}};
  const sections = [0, 1].map(n => ({getBoundingClientRect(){return state.section === n ? {top: 0, bottom: 1000} : {top: 2000, bottom: 3000};}}));
  let changedDialog;
  const document = {body: {classList: classes()}, get hidden(){return state.hidden;},
    querySelector(s){return s === '.ambient-stage' ? stage : s === '.ambient-toggle' ? toggle : state.modal ? {} : null;},
    querySelectorAll(s){return s === '.studio-section' ? sections : [{}];},
    addEventListener(type, fn){documentEvents[type] = fn;}};
  vm.runInNewContext(source, {document, innerHeight: 1000, navigator: {connection: {saveData: Boolean(state.saveData)}},
    localStorage: {getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value)},
    matchMedia(query){const item = {matches: query.includes('max-width') ? Boolean(state.mobile) : Boolean(state.reduced), addEventListener(type, fn){this.change = fn;}}; media[query] = item;return item;},
    addEventListener(type, fn){events[type] = fn;}, requestAnimationFrame(fn){fn();},
    MutationObserver: class {constructor(fn){changedDialog = fn;} observe(){}}
  });
  return {state, videos, toggle, saved, media, scroll(){events.scroll();}, dialog(){changedDialog();}, visibility(){documentEvents.visibilitychange();}};
}
test('Background clips load on content entry only and only the active side plays', () => {
  const f = fixture();assert.ok(f.videos.every(v => !v.src && v.paused));
  f.state.section = 0;f.scroll();assert.equal(f.videos[0].paused, false);assert.equal(f.videos[1].src, undefined);
  f.state.section = 1;f.scroll();assert.equal(f.videos[0].paused, true);assert.equal(f.videos[1].paused, false);
  f.state.section = -1;f.scroll();assert.ok(f.videos.every(v => v.paused));
});
test('A gallery or film and hidden tab suspend ambience; manual pause persists', () => {
  const f = fixture({section: 0});f.state.modal = true;f.dialog();assert.ok(f.videos.every(v => v.paused));
  f.state.modal = false;f.dialog();assert.equal(f.videos[0].paused, false);
  f.state.hidden = true;f.visibility();assert.ok(f.videos.every(v => v.paused));
  f.state.hidden = false;f.visibility();f.toggle.click();assert.ok(f.videos.every(v => v.paused));
  assert.equal(f.saved.get('bmd-ambient-paused'), 'true');f.scroll();assert.ok(f.videos.every(v => v.paused));
  const reopened = fixture({section: 0, savedPause: true});assert.ok(reopened.videos.every(v => !v.src && v.paused));
  f.toggle.click();assert.equal(f.videos[0].paused, false);
});
test('Mobile, reduced motion and data saving use still images without requesting videos', () => {
  for (const mode of ['mobile', 'reduced', 'saveData']) {
    const f = fixture({section: 1, [mode]: true});assert.ok(f.videos.every(v => !v.src && v.paused), mode);assert.equal(f.toggle.hidden, true);
  }
  const f = fixture({section: 0});const reduced = f.media['(prefers-reduced-motion: reduce)'];
  reduced.matches = true;reduced.change();assert.ok(f.videos.every(v => v.paused));
});
