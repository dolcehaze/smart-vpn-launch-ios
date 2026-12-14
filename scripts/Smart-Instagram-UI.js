// Smart Instagram UI 3.0.1 - ASCII-safe source (foreground experiment)
// Start from a shortcut AFTER its Happ Plus Connect action.
const FINISH = 'Smart Instagram Finish';
const TIMEOUT = 15000;
const DIRECT = 'https://api.ipify.org';
const PROXY = 'https://ipv4.icanhazip.com';
const sleep = ms => new Promise(resolve => Timer.schedule(ms, false, resolve));
const web = new WebView();
const html = `<!doctype html><html lang="ru"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
:root{color-scheme:dark;--accent:#e1306c}*{box-sizing:border-box}
body{margin:0;background:#101114;color:#f5f5f7;font:16px -apple-system,BlinkMacSystemFont,sans-serif;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;padding-top:max(24px,env(safe-area-inset-top));padding-bottom:max(24px,env(safe-area-inset-bottom))}
main{width:100%;max-width:380px}.brand{text-align:center;margin-bottom:44px}.logo{width:70px;height:70px;margin:auto;display:grid;place-items:center;border:1px solid #30343b;border-radius:22px;background:#201725;color:var(--accent);box-shadow:0 12px 40px #0005}.logo svg{width:42px;height:42px}.brand h1{font-size:35px;letter-spacing:-1.6px;margin:18px 0 7px}.kicker{font-size:10px;letter-spacing:4px;color:#8b919c}.status{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--accent)}#clock{font-variant-numeric:tabular-nums;color:#a1a1aa;white-space:nowrap}.bar{height:5px;border-radius:9px;background:#303238;overflow:hidden;margin:12px 0 30px}.fill{height:100%;width:33.33%;background:var(--accent);border-radius:9px;transition:width .25s ease;position:relative}.fill:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#ffffff70,transparent);animation:shine 1.4s infinite}@keyframes shine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}.step{display:flex;align-items:center;gap:12px;margin:17px 0;color:#777e8b;font-size:14px}.dot{width:19px;height:19px;border:1.5px solid #424852;border-radius:50%;display:grid;place-items:center;flex:none;font-size:12px}.done{color:#d7dde4}.done .dot{background:#163c32;border-color:#34d399;color:#34d399}.done .dot:after{content:'\u2713'}.active{color:#f5f5f7}.active .dot{border:2px solid #50314e;border-top-color:var(--accent);animation:spin .85s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.error{color:#f87171}.error .dot{border-color:#f87171;color:#f87171}.error .dot:after{content:'!'}#details{border-top:1px solid #272b32;padding-top:18px;margin-top:24px;font:12px/1.7 ui-monospace,Menlo,monospace;color:#8e96a4;white-space:pre-line;overflow-wrap:anywhere;min-height:82px}.foot{margin-top:30px;text-align:center;color:#646b78;font-size:10px;letter-spacing:2px}body.finished .fill:after{animation:none}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head><body><main>
<div class="brand"><div class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffdc80"/><stop offset=".35" stop-color="#f77737"/><stop offset=".65" stop-color="#e1306c"/><stop offset="1" stop-color="#833ab4"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="url(#ig)" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="url(#ig)" stroke-width="2.2"/><circle cx="17.7" cy="6.4" r="1.3" fill="#c13584"/></svg></div><h1>Instagram</h1><div class="kicker">SMART LAUNCH</div></div>
<div class="status"><span id="status">\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u043f\u0440\u043e\u043a\u0441\u0438\u2026</span><span id="clock">0,0 \u0441\u0435\u043a.</span></div><div class="bar"><div class="fill" id="fill"></div></div>
<div class="step done" id="s1"><span class="dot"></span>\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435 Happ \u0438\u043d\u0438\u0446\u0438\u0438\u0440\u043e\u0432\u0430\u043d\u043e</div>
<div class="step active" id="s2"><span class="dot"></span>\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 DIRECT / PROXY</div>
<div class="step" id="s3"><span class="dot"></span>\u041e\u0442\u043a\u0440\u044b\u0442\u0438\u0435 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u044f</div>
<div id="details">\u041e\u0436\u0438\u0434\u0430\u043d\u0438\u0435 \u043e\u0442\u0432\u0435\u0442\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u0432\u2026</div><div class="foot">HAPP PLUS \u00b7 SMART VPN 3.0</div>
</main><script>
const start=Date.now(); let ended=false;
const by=id=>document.getElementById(id);
const timer=setInterval(()=>{if(!ended)by('clock').textContent=((Date.now()-start)/1000).toFixed(1).replace('.',',')+' \u0441\u0435\u043a.'},100);
window.update=function(data){
 by('details').textContent=data.details;
 if(data.state==='checking')return;
 ended=true;clearInterval(timer);document.body.classList.add('finished');
 if(data.state==='ready'){document.documentElement.style.setProperty('--accent','#34d399');by('status').textContent='\u041f\u0440\u043e\u043a\u0441\u0438 \u043d\u0430\u0439\u0434\u0435\u043d \u00b7 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u043c\u2026';by('s2').className='step done';by('s3').className='step active';by('fill').style.width='100%'}
 else{document.documentElement.style.setProperty('--accent','#f87171');by('status').textContent='\u041f\u0440\u043e\u043a\u0441\u0438 \u043d\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043d';by('s2').className='step error';by('fill').style.width='66.67%'}
};
</script></body></html>`;
await web.loadHTML(html);
let closed = false;
// Do NOT await here: present() resolves only when the view is dismissed.
const presentation = web.present(true).then(() => { closed = true; }).catch(e => { closed = true; console.log(String(e)); });
async function update(state, details) {
  if (closed) return;
  try { await web.evaluateJavaScript('window.update(' + JSON.stringify({state, details}) + ');'); }
  catch(e) { console.log('UI: ' + String(e)); }
}
async function getIP(url) {
  const r = new Request(url + '?t=' + Date.now());
  r.timeoutInterval = 2;
  r.headers = {'Cache-Control':'no-cache'};
  const ip = (await r.loadString()).trim();
  if (r.response.statusCode !== 200 || !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip) || !ip.split('.').every(x=>Number(x)<=255)) throw new Error('\u041d\u0435\u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 \u043e\u0442\u0432\u0435\u0442 IP API');
  return ip;
}
const started = Date.now();
let attempts = 0, direct = '\u2014', proxy = '\u2014', connected = false;
let details = '';
while (!closed && Date.now() - started < TIMEOUT) {
  attempts++;
  const result = await Promise.allSettled([getIP(DIRECT), getIP(PROXY)]);
  if (closed) break;
  direct = result[0].status === 'fulfilled' ? result[0].value : '\u043e\u0448\u0438\u0431\u043a\u0430';
  proxy = result[1].status === 'fulfilled' ? result[1].value : '\u043e\u0448\u0438\u0431\u043a\u0430';
  details = `\u041f\u043e\u043f\u044b\u0442\u043a\u0430 ${attempts}\nDIRECT  ${direct}\nPROXY   ${proxy}`;
  connected = result.every(r=>r.status==='fulfilled') && direct !== proxy && Date.now()-started <= TIMEOUT;
  if (connected) break;
  await update('checking', details);
  const remaining = TIMEOUT - (Date.now()-started);
  if (remaining > 0) await sleep(Math.min(700,remaining));
}
if (!closed && connected) {
  await update('ready',details);
  await sleep(350);
  if (!closed) {
    // Open a separate shortcut, not the original launcher (avoids recursion).
    try { Safari.open('shortcuts://run-shortcut?name=' + encodeURIComponent(FINISH)); }
    catch(e) { await update('error', details+'\n\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0432\u044b\u0437\u0432\u0430\u0442\u044c \u043a\u043e\u043c\u0430\u043d\u0434\u0443: '+String(e)); await presentation; }
  }
} else if (!closed) {
  await update('error',details+'\n\u041f\u0440\u043e\u0432\u0435\u0440\u044c Happ. \u0417\u0430\u043a\u0440\u043e\u0439 \u044d\u043a\u0440\u0430\u043d \u0438 \u043f\u043e\u0432\u0442\u043e\u0440\u0438 \u0437\u0430\u043f\u0443\u0441\u043a.');
  await presentation;
}
Script.complete();
