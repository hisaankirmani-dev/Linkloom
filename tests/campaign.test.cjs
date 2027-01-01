// Run with node --test tests/campaign.test.cjs. Exercise the shipped inline code.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
class Stub {
  constructor(){this.value='';this.children=[];this.dataset={};this.parentElement=this;}
  append(...nodes){this.children.push(...nodes)}
  appendChild(child){this.append(child)}
  replaceChildren(...nodes){this.children=nodes}
  setAttribute(k,v){this[k]=v}
  addEventListener(){} after(){} before(){} focus(){} scrollIntoView(){}
  querySelector(){return null}
  requestSubmit(){this.onsubmit({preventDefault(){}})}
  createTHead(){return this} createTBody(){return this}
  insertRow(){return new Stub()} insertCell(){return new Stub()}
}
const dom=Object.fromEntries([...html.matchAll(/ id="(.*?)"/g)].map(m=>[m[1],new Stub()]));
const ctx={URL,URLSearchParams,location:{hash:''},document:{getElementById:id=>dom[id],createElement:()=>new Stub(),documentElement:new Stub(),head:new Stub()},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),confirm:()=>true,setTimeout:()=>0,clearTimeout,console};
vm.runInNewContext(source,ctx);
const t={source:'instagram',medium:'social',campaign:'winter',content:'A & B',term:''};
const url=ctx.buildURL('https://example.com/?p=4&utm_term=old&UTM_Source=1&utm_source=2#shop',t);
test('replace mixed case keys, encode values and keep anchors',()=>{
 assert.equal(url,'https://example.com/?p=4&utm_source=instagram&utm_medium=social&utm_campaign=winter&utm_content=A+%26+B#shop');
});
test('limit batches and report bad line numbers',()=>{
 assert.equal(ctx.batch((url+'\n').repeat(100),t).length,100);
 assert.throws(()=>ctx.batch((url+'\n').repeat(101),t));
 assert.throws(()=>ctx.batch(url+'\ninvalid',t),/Line 2/);
});
test('reject unsupported protocols and embedded credentials',()=>{
 for(const bad of ['javascript:1','http://user:pass@example.org','invalid','']){
  assert.throws(()=>ctx.buildURL(bad,t));assert.throws(()=>ctx.inspectLink(bad));
 }
});
test('cleaner keeps repeated parameters, encoding, click IDs and fragments',()=>{
 const r=ctx.inspectLink('https://example.com/?ref=a%20b&UTM_id=3&ref=c&gclid=x&utm_term=q#x#y');
 assert.equal(r.clean,'https://example.com/?ref=a%20b&ref=c&gclid=x#x#y');
});
test('duplicates and naming penalties, first nonempty tag, no invented fields',()=>{
 const r=ctx.inspectLink('https://example.com/?utm_source=&UTM_SOURCE=My+Brand&utm_campaign=winter');
 assert.equal(r.score,65);assert.equal(r.fixed,'https://example.com/?utm_source=my_brand&utm_campaign=winter');
 assert.equal(r.missing[0],'medium');
 assert.equal(ctx.inspectLink(r.fixed+'&utm_medium=email').score,100);
});
test('CSV quoting, spreadsheet protection and bad input',()=>{
 assert.equal(ctx.parseImportedCSV('a,b\n"one, two","three""four"')[1][1],'three"four');
 assert.throws(()=>ctx.parseImportedCSV('"bad'));
 assert(ctx.formatCSV(['https://example.com?utm_content=%3D123']).includes("'=123"));
});
test('single, bulk, comparison, history and templates',()=>{
 dom.example.onclick();assert.equal(dom.items.children.length,1);
 dom.templateName.value='winter';dom.saveTemplate.onclick();assert.equal(dom.templates.children.length,1);
 dom.bulk.onclick();dom.example.onclick();assert.equal(dom.items.children.length,3);
 dom.inspectExample.onclick();assert.match(dom.checkStatus.textContent,/2 links/);
 dom.historyTab.onclick();assert.equal(dom.past.children.length,3);
 dom.historySearch.value='missing';dom.historySearch.oninput();assert.equal(dom.past.children.length,0);
 dom.templates.children[0].children[0].onclick();assert.equal(dom.source.value,'instagram');
});
test('QR encoder accepts example and rejects excessive sizes',()=>{
 assert(ctx.qrPixels(url).length>=21);
 assert.throws(()=>ctx.qrPixels('a'.repeat(2001)));
});

test('Only the official site loads a single Cloudflare beacon per page',()=>{
  const root=require('node:path').join(__dirname,'..');
  for(const file of fs.readdirSync(root).filter(name=>name.endsWith('.html'))){
    const page=fs.readFileSync(require('node:path').join(root,file),'utf8');
    const scripts=[...page.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)].filter(m=>m[1].includes('cloudflareinsights.com'));
    if(page.trim()==='google-site-verification: '+file){
      assert.equal(scripts.length,0,file);
      continue;
    }
    assert.equal(scripts.length,1,file);
    const origin='https://hisaankirmani-dev.github.io';
    for(const [site,pathname,expected] of [[origin,'/Linkloom/'+file,1],[origin,'/Linkloom/',1],[origin,'/other/',0],['null','/Linkloom/index.html',0],['https://example.org','/Linkloom/',0]]){
      const added=[];
      const document={createElement:()=>new Stub(),body:{appendChild:el=>added.push(el)}};
      vm.runInNewContext(scripts[0][1],{location:{origin:site,pathname},document});
      assert.equal(added.length,expected,file);
      if(expected){
        assert.equal(added[0].src,'https://static.cloudflareinsights.com/beacon.min.js');
        assert.equal(added[0].type,'module');
        assert.match(JSON.parse(added[0]['data-cf-beacon']).token,/^[a-f0-9]{32}$/);
      }
    }
  }
});

test('every guide demo opens a working example and links to two other guides',()=>{
  const root=require('node:path').join(__dirname,'..');
  const guides=fs.readdirSync(root).filter(f=>f.includes('-') && f.endsWith('.html'));
  assert.equal(guides.length,6);
  for(const file of guides){
    const page=fs.readFileSync(require('node:path').join(root,file),'utf8');
    const related=guides.filter(other=>other!==file && page.includes('href="'+other+'"'));
    assert.equal(related.length,2,file);
    const demos=[...page.matchAll(/href="\.\/(#demo-[a-z]+|#feedback)"/g)];
    assert.ok(demos.length,file);
    for(const [,hash] of demos){
      const dom=Object.fromEntries([...html.matchAll(/ id="(.*?)"/g)].map(m=>[m[1],new Stub()]));
      const fresh={...ctx,location:{hash},document:{...ctx.document,getElementById:id=>dom[id]}};
      vm.runInNewContext(source,fresh);
      if(!dom.inspector.hidden){
        assert.match(dom.inspectInput.value,/example\.com/);
        if(hash==='#feedback')assert.match(dom.checkStatus.textContent,/2 links/);
        else assert.equal(dom.inspectInput.value,'https://example.com/shop?size=m&utm_source=email#details');
      }else{
        assert.ok(dom.campaign.value && dom.medium.value && dom.source.value);
        const expected={'#demo-bio':'bio','#demo-story':'story_01','#demo-print':'poster','#demo-newsletter':'','#demo-search':'detail_photo'};
        assert.equal(dom.content.value,expected[hash]);
        dom.builder.requestSubmit();
        assert.equal(dom.items.children.length,hash==='#demo-newsletter'?3:1);
      }
    }
  }
});
