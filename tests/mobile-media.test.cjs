const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const context = {window:{}};
for (const file of ['garage-media.js','garage-mobile.js']) vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context);
test('each active film uses a smaller export or its compact 1080p source with fast-start metadata',()=>{
  const sources = new Set(Object.values(context.window.BMD_GARAGE).flatMap(s=>[s.approach,...s.steps.map(t=>t.video)]).filter(Boolean));
  for(const source of sources){
    const mobile = context.window.BMD_MOBILE[source];
    assert.ok(mobile, 'Missing mobile export: '+source);
    const bytes = fs.readFileSync(path.join(root,mobile));
    if(mobile===source) assert.match(source,/-1080p\.mp4$/, 'Shared phone source must be 1080p: '+source);
    else assert.ok(bytes.length < fs.statSync(path.join(root,source)).size, 'Export is not smaller: '+mobile);
    const boxes=[];
    for(let p=0;p+8<=bytes.length;){
      const size=bytes.readUInt32BE(p), type=bytes.toString('ascii',p+4,p+8);
      boxes.push(type); assert.ok(size>=8,'Invalid MP4 box: '+mobile); p+=size;
    }
    assert.ok(boxes.indexOf('moov')>=0 && boxes.indexOf('moov')<boxes.indexOf('mdat'),'Metadata must precede video data: '+mobile);
  }
});
test('main-page local links, anchors and assets resolve without duplicate IDs',()=>{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,'Duplicate HTML IDs');
  for(const [,url] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
    if(url.startsWith('#')) {assert.ok(ids.includes(url.slice(1)), 'Missing anchor: '+url);continue;}
    if(/^(?:https?:|data:|tel:|mailto:)/.test(url))continue;
    const target=new URL(url,'https://local.test/index.html');
    const file=path.join(root,decodeURIComponent(target.pathname.slice(1)));
    assert.ok(fs.existsSync(file),'Missing local asset: '+url);
    if(target.hash){
      const linked=fs.readFileSync(file,'utf8');
      const linkedIds=[...linked.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
      assert.ok(linkedIds.includes(decodeURIComponent(target.hash.slice(1))),'Missing linked-page anchor: '+url);
    }
  }
});

test('large screens select originals; phones and data saving select compact exports',()=>{
  const code=fs.readFileSync(path.join(root,'garage.js'),'utf8');
  const declaration=code.match(/const filmSource = [\s\S]*?;/)[0];
  for(const [phone,saveData] of [[false,false],[true,false],[false,true],[true,true]]){
    const env={window:{BMD_MOBILE:context.window.BMD_MOBILE,matchMedia:()=>({matches:phone})},navigator:{connection:{saveData}}};
    vm.runInNewContext(declaration+';window.choose=filmSource;',env);
    for(const service of Object.values(context.window.BMD_GARAGE))for(const step of service.steps){
      if(!step.video)continue;
      assert.equal(env.window.choose(step.video),phone||saveData?context.window.BMD_MOBILE[step.video]||step.video:step.video);
    }
  }
});
