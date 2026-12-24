const $ = id => document.getElementById(id);
const pages = ["home","api","browser","html"];
function showPage(name){pages.forEach(p=>$("page-"+p).classList.toggle("active",p===name));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===name));}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));

function download(name,content,type="text/plain"){const a=document.createElement("a");const u=URL.createObjectURL(new Blob([content],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
async function copy(text){try{await navigator.clipboard.writeText(text);return true}catch(e){return false}}
function workerSource(){let path=$("apiPath").value.trim()||"/api/hello";if(!path.startsWith("/"))path="/"+path;let method=$("apiMethod").value;let data;try{data=JSON.parse($("apiResponse").value)}catch(e){throw new Error("Response JSON is not valid. Check commas and quotation marks.")}return `// ${$("apiName").value || "CONTO API"} — Cloudflare Worker\nconst API_PATH = ${JSON.stringify(path)};\nconst API_METHOD = ${JSON.stringify(method)};\nconst RESPONSE = ${JSON.stringify(data,null,2)};\n\nexport default {\n  async fetch(request) {\n    const url = new URL(request.url);\n    const headers = {\n      "Content-Type": "application/json; charset=utf-8",\n      "Access-Control-Allow-Origin": "*",\n      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",\n      "Access-Control-Allow-Headers": "Content-Type, Authorization"\n    };\n    if (request.method === "OPTIONS") return new Response(null, { headers });\n    if (url.pathname !== API_PATH) return Response.json({ error: "Not found" }, { status: 404, headers });\n    if (request.method !== API_METHOD) return Response.json({ error: "Method not allowed" }, { status: 405, headers });\n    let body = null;\n    if (["POST", "PUT"].includes(request.method)) {\n      try { body = await request.json(); }\n      catch { return Response.json({ error: "Expected valid JSON body" }, { status: 400, headers }); }\n    }\n    return Response.json({ ...RESPONSE, ...(body ? { received: body } : {}) }, { headers });\n  }\n};\n`}
$("generateApi").addEventListener("click",()=>{try{$("workerCode").textContent=workerSource()}catch(e){$("workerCode").textContent=e.message}});
$("copyWorker").addEventListener("click",async()=>{if(await copy($("workerCode").textContent))$("copyWorker").textContent="Copied!";setTimeout(()=>$("copyWorker").textContent="Copy code",1400)});
$("downloadWorker").addEventListener("click",()=>{try{download("worker.js",workerSource(),"text/javascript")}catch(e){alert(e.message)}});
$("sendRequest").addEventListener("click",async()=>{let url=$("testUrl").value.trim();if(!url){$("apiOutput").textContent="Enter a full API URL first.";return}let method=$("testMethod").value;let opts={method,headers:{"Content-Type":"application/json"}};if(["POST","PUT"].includes(method)&&$("testBody").value.trim())opts.body=$("testBody").value; $("apiOutput").textContent="Sending request…";try{let r=await fetch(url,opts);let t=await r.text();$("apiOutput").textContent=`HTTP ${r.status} ${r.statusText}\n\n${t}`}catch(e){$("apiOutput").textContent="Request failed: "+e.message+"\n\nThe API may be offline or may not allow browser requests (CORS)."}});
const starter=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My CONTO Widget</title>
<style>
  body{font-family:system-ui,sans-serif;background:#101426;color:#f5f5ff;padding:28px;margin:0}
  .widget{max-width:520px;margin:auto;padding:26px;border:1px solid #343c5c;border-radius:18px;background:#191f34}
  h1{color:#a99aff;margin-top:0}button{background:#8067ff;color:white;border:0;border-radius:9px;padding:11px 16px;cursor:pointer}
  #message{color:#a9d9e9}
</style>
</head>
<body>
  <main class="widget">
    <h1>Hello from CONTO!</h1>
    <p>This is your starter embeddable widget. Edit the HTML, CSS and JavaScript here.</p>
    <button id="hello">Click me</button>
    <p id="message">Your widget is ready.</p>
  </main>
  <script>
    document.getElementById('hello').addEventListener('click',()=>{
      document.getElementById('message').textContent='It works! Your widget is interactive.';
    });
  </script>
</body>
</html>`;
$("htmlEditor").value=starter;
function refresh(){ $("htmlPreview").srcdoc=$("htmlEditor").value }
$("refreshPreview").addEventListener("click",refresh);$("resetHtml").addEventListener("click",()=>{$("htmlEditor").value=starter;refresh()});
$("downloadHtml").addEventListener("click",()=>download("conto-widget.html",$("htmlEditor").value,"text/html"));
refresh();

const widgetFile = (title,color)=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>
*{box-sizing:border-box}body{margin:0;background:#101426;color:#f4f5ff;font:14px system-ui,sans-serif}.side{width:100%;min-height:100vh;background:#111727;border-left:3px solid ${color};padding:17px}.brand{font-weight:800;letter-spacing:1px;margin-bottom:20px}.brand span{color:${color}}button{display:block;width:100%;text-align:left;padding:12px;margin:5px 0;background:#20283c;color:#e9eaff;border:0;border-radius:8px;cursor:pointer}button.active{background:${color};color:white}textarea,input{width:100%;background:#0a0e1a;color:white;border:1px solid #35405a;border-radius:8px;padding:10px;margin-top:8px}.content{border-top:1px solid #30394e;margin-top:14px;padding-top:14px}.muted{color:#9ba5bd;font-size:12px}
</style></head><body><aside class="side"><div class="brand">CONTO <span>${title.replace(/</g,"&lt;")}</span></div><button class="active" data-tool="Notes">▤ &nbsp; Notes</button><button data-tool="Calculator">＋ &nbsp; Calculator</button><button data-tool="Quick links">↗ &nbsp; Quick links</button><button data-tool="About">ⓘ &nbsp; About</button><div class="content" id="content"><b>Notes</b><textarea rows="8" placeholder="Write a note…"></textarea><p class="muted">Notes stay in this page while it remains open.</p></div></aside><script>
const content=document.getElementById('content');document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tool]').forEach(x=>x.classList.remove('active'));b.classList.add('active');let t=b.dataset.tool;if(t==='Notes')content.innerHTML='<b>Notes</b><textarea rows="8" placeholder="Write a note…"></textarea><p class="muted">Notes stay in this page while it remains open.</p>';else if(t==='Calculator')content.innerHTML='<b>Calculator</b><input id="calc" placeholder="Example: 12*4+3"><button id="solve">Calculate</button><p id="answer"></p>';else if(t==='Quick links')content.innerHTML='<b>Quick links</b><p><a href="https://developer.mozilla.org/" target="_blank" rel="noopener">MDN Web Docs</a></p><p><a href="https://developers.cloudflare.com/workers/" target="_blank" rel="noopener">Cloudflare Workers</a></p>';else content.innerHTML='<b>About CONTO Tools</b><p class="muted">A lightweight sidebar widget made with CONTO EMBED.</p>';let solve=document.getElementById('solve');if(solve)solve.onclick=()=>{let s=document.getElementById('calc').value;if(!/^[0-9+*/().% -]+$/.test(s)){document.getElementById('answer').textContent='Use numbers and basic operators only.';return}try{document.getElementById('answer').textContent=Function('"use strict";return ('+s+')')()}catch{document.getElementById('answer').textContent='Invalid calculation'}}}));</script></body></html>`;
function updateSnippet(){let w=$("widgetWidth").value;let title=$("widgetTitle").value||"CONTO Tools";$("embedSnippet").textContent=`<iframe src="conto-sidebar.html" title="${title.replace(/"/g,"&quot;")}" width="${w}" height="600" style="border:0;border-radius:12px;overflow:hidden" loading="lazy"></iframe>`}
["widgetTitle","widgetWidth","widgetColor"].forEach(id=>$(id).addEventListener("input",updateSnippet));updateSnippet();
document.querySelectorAll(".side-tool").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".side-tool").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");let t=b.dataset.tool;$("demoToolContent").innerHTML=t==="Notes"?'<b>Notes</b><textarea placeholder="Write a note…"></textarea>':t==="Calculator"?'<b>Calculator</b><p>Quick calculations in your sidebar.</p>':t==="Quick links"?'<b>Quick links</b><p>Save your favourite website links.</p>':'<b>About</b><p>CONTO EMBED tools widget.</p>'}));
$("downloadWidget").addEventListener("click",()=>download("conto-sidebar.html",widgetFile($("widgetTitle").value||"Tools",$("widgetColor").value),"text/html"));
$("copyEmbed").addEventListener("click",async()=>{updateSnippet();if(await copy($("embedSnippet").textContent))$("copyEmbed").textContent="Copied!";setTimeout(()=>$("copyEmbed").textContent="Copy embed snippet",1400)});
$("exportProject").addEventListener("click",()=>{const readme="CONTO EMBED\\nOpen index.html in a browser. No build step required.\\nAPI Maker exports Cloudflare Worker source; deploy it in a Cloudflare Worker project.\\nBrowser Sidebar downloads a standalone iframe widget.\\nHTML Studio exports your edited widget as HTML.";download("CONTO-EMBED-README.txt",readme)});
