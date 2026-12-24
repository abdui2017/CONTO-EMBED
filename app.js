(() => {
 const name=document.getElementById('project-name'), checks=[...document.querySelectorAll('.toggles input')], snippet=document.getElementById('snippet');
 function render(){
  const selected=checks.filter(x=>x.checked).map(x=>x.value), safe=(name.value||'My website').replace(/[<>&"]/g,'');
  const lines=[`<!-- ${safe} · powered by CONTO EMBED -->`,'<script src="https://YOUR-SITE.example/embed/conto.js"><\\/script>','<script>','  // Call sensitive capabilities only from a visitor action.','  const conto = window.CONTO;'];
  if(selected.includes('camera'))lines.push("  document.querySelector('#camera').addEventListener('click', async () => { const stream = await conto.requestCamera(); document.querySelector('video').srcObject = stream; });");
  if(selected.includes('microphone'))lines.push("  document.querySelector('#mic').addEventListener('click', async () => { const stream = await conto.requestMicrophone(); console.log(stream); });");
  if(selected.includes('location'))lines.push("  document.querySelector('#location').addEventListener('click', async () => { const position = await conto.getLocation(); console.log(position.coords); });");
  if(selected.includes('notifications'))lines.push("  document.querySelector('#notify').addEventListener('click', async () => { const result = await conto.requestNotifications(); if (result === 'granted') new Notification('Hello from my website'); });");
  if(selected.includes('screen'))lines.push("  document.querySelector('#share-screen').addEventListener('click', async () => { const stream = await conto.shareScreen(); console.log(stream); });");
  if(selected.includes('api'))lines.push("  // Same-origin or CORS-permitted API: const response = await conto.apiRequest('/api/example');");
  lines.push('<\\/script>');snippet.textContent=lines.join('\\n');
 }
 name.addEventListener('input',render);checks.forEach(x=>x.addEventListener('change',render));render();
 document.getElementById('copy-code').addEventListener('click',async()=>{const b=document.getElementById('copy-code');try{await navigator.clipboard.writeText(snippet.textContent);b.textContent='COPIED ✓'}catch{b.textContent='SELECT & COPY'}setTimeout(()=>b.textContent='COPY CODE ↗',1800)});
 const output=document.getElementById('demo-output');
 document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',async()=>{
  output.textContent='Waiting for browser permission…';
  try{const kind=button.dataset.demo;if(kind==='camera'){const stream=await CONTO.requestCamera();CONTO.stopStream(stream);output.textContent='Camera permission granted. Demo stream stopped safely.'}else if(kind==='location'){const p=await CONTO.getLocation();output.textContent=`Location received (accuracy: ${Math.round(p.coords.accuracy)}m).`}else output.textContent=`Notification permission: ${await CONTO.requestNotifications()}.`}
  catch(e){output.textContent=`${e.name||'Error'}: ${e.message}`}
 }));
})();