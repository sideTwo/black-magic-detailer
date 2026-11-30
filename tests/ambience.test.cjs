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
  let now = 100000, tick;
  const videos = [0, 1].map(n => ({paused: true, currentTime: 0, ended: false, seeking: false, reloads: 0, playCalls: 0, listeners: {}, dataset: {src: `clip-${n}.mp4`}, classList: classes(),
    getAttribute(name){return name === 'src' ? this.src || null : null;},
    addEventListener(type,fn){this.listeners[type]=fn;}, pause(){this.paused = true;}, load(){this.reloads++;this.currentTime=0;this.paused=true;}, play(){this.playCalls++;this.paused = false;return Promise.resolve();}}));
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
    MutationObserver: class {constructor(fn){changedDialog = fn;} observe(){}},
    Date: {now: () => now}, setInterval(fn){tick=fn;}
  });
  return {state, videos, toggle, saved, media, scroll(){events.scroll();}, dialog(){changedDialog();}, visibility(){documentEvents.visibilitychange();}, tick(ms=1500){now+=ms;tick();}};
}
test('Background clips load on content entry only and only the active side plays', () => {
  const f = fixture();assert.ok(f.videos.every(v => !v.src && v.paused));
  f.state.section = 0;f.scroll();assert.equal(f.videos[0].paused, false);assert.equal(f.videos[1].src, undefined);
  f.state.section = 1;f.scroll();assert.equal(f.videos[0].paused, true);assert.equal(f.videos[1].paused, false);
  f.state.section = -1;f.scroll();assert.ok(f.videos.every(v => v.paused));
});
test('Unexpected stops resume without scrolling and an ended clip restarts at zero', () => {
  const f=fixture({section:0}), v=f.videos[0];
  v.paused=true; f.tick();assert.equal(v.paused,false);assert.equal(v.loop,true);assert.equal(v.muted,true);
  v.currentTime=5.5;v.ended=true;v.paused=true;v.listeners.ended();assert.equal(v.currentTime,0);assert.equal(v.paused,false);
});
test('A frozen active clip is recovered with bounded reloads; intentional pauses never recover', () => {
  const f=fixture({section:0}), v=f.videos[0];f.tick();f.tick(6000);assert.equal(v.reloads,1);
  f.tick(15000);assert.equal(v.reloads,2);f.tick(15000);assert.equal(v.reloads,2);
  v.currentTime=1;f.tick();f.tick(15000);assert.equal(v.reloads,3);
  f.toggle.click();const calls=v.playCalls;f.tick(20000);assert.equal(v.reloads,3);assert.equal(v.playCalls,calls);
  const mid=fixture({section:0}), frozen=mid.videos[0];frozen.currentTime=2;mid.tick();
  mid.tick(6000);mid.tick(15000);mid.tick(15000);assert.equal(frozen.reloads,2);
  for(const mode of ['mobile','reduced','saveData']){const off=fixture({section:0,[mode]:true});off.tick(30000);assert.ok(off.videos.every(video=>video.reloads===0&&!video.src));}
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
