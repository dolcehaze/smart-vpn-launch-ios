const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = path.join(__dirname, '../scripts');
const apps = ['ChatGPT','YouTube','Instagram','Telegram'];

async function run(source, responses, {cancel=false}={}) {
  let now=0, calls=0, completed=0, resolvePresentation;
  const updates=[], opened=[];
  class WebView {
    async loadHTML(html) {
      const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
      new vm.Script(js);
      assert.match(html,/Проверка прокси/);
    }
    present() {return new Promise(resolve=>{resolvePresentation=resolve;});}
    async evaluateJavaScript(js) {
      assert.match(js,/^window\.update\(/);
      const data=JSON.parse(js.slice('window.update('.length,-2));
      updates.push(data);
      if(data.state==='error') resolvePresentation();
    }
  }
  class Request {
    constructor(url){this.url=url;}
    async loadString(){
      const attempt=Math.floor(calls++/2);
      const idx=this.url.includes('ipify')?0:1;
      const value=responses[Math.min(attempt,responses.length-1)][idx];
      this.response={statusCode:200};
      if(cancel) resolvePresentation();
      if(value instanceof Error) throw value;
      return value;
    }
  }
  const ctx=vm.createContext({WebView,Request,Date:{now:()=>now},Timer:{schedule(ms,repeat,cb){now+=ms;cb();}},Safari:{open(url){opened.push(url);}},Script:{complete(){completed++;}},console:{log(){}}});
  await new vm.Script('(async()=>{\n'+source+'\n})()').runInContext(ctx);
  return {opened,updates,calls,completed};
}

for (const app of apps) {
  const source=fs.readFileSync(path.join(dir,`Smart-${app}-UI.js`),'utf8');
  test(`${app}: ASCII and syntax`,()=>{
    assert.match(source,/^[\x00-\x7f]*$/);
    new vm.Script('(async()=>{'+source+'})()');
  });
  test(`${app}: ready launches correct shortcut`,async()=>{
    const r=await run(source,[['192.0.2.1','198.51.100.2']]);
    assert.deepEqual(r.opened,['shortcuts://run-shortcut?name='+encodeURIComponent(`Smart ${app} Finish`)]);
    assert.equal(r.updates.at(-1).state,'ready');
    assert.equal(r.completed,1);
  });
  test(`${app}: delayed connection`,async()=>{
    const r=await run(source,[['192.0.2.1','192.0.2.1'],['192.0.2.1','198.51.100.2']]);
    assert.equal(r.opened.length,1);assert.equal(r.calls,4);
    assert.equal(r.updates[0].state,'checking');
  });
  for(const [name,response] of [['same IP',['192.0.2.1','192.0.2.1']],['network error',['192.0.2.1',new Error('offline')]],['invalid IP',['192.0.2.1','999.0.0.0']]]){
    test(`${app}: ${name} blocks launch`,async()=>{
      const r=await run(source,[response]);assert.equal(r.opened.length,0);assert.equal(r.updates.at(-1).state,'error');assert.equal(r.completed,1);
    });
  }
  test(`${app}: dismiss view cancels launch`,async()=>{
    const r=await run(source,[['192.0.2.1','198.51.100.2']],{cancel:true});assert.equal(r.opened.length,0);assert.equal(r.completed,1);
  });
}
