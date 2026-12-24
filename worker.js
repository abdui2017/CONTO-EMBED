/* Optional Cloudflare Worker API relay. Configure an exact allowlist and add auth/rate limiting before production. */
const cors={"Access-Control-Allow-Origin":"https://YOUR-WEBSITE.example","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization"};
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(request.method==="OPTIONS")return new Response(null,{headers:cors});
 if(url.pathname!=="/api/proxy"||request.method!=="POST")return reply({error:"Not found"},404);
 let input;try{input=await request.json()}catch{return reply({error:"Invalid JSON"},400)}
 let target;try{target=new URL(input.url)}catch{return reply({error:"Valid target URL required"},400)}
 if(target.protocol!=="https:")return reply({error:"Only HTTPS targets allowed"},400);
 const allowed=(env.ALLOWED_HOSTS||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!allowed.includes(target.hostname.toLowerCase()))return reply({error:"Target host is not allowlisted"},403);
 const method=String(input.method||"GET").toUpperCase();
 if(!["GET","POST","PUT","PATCH","DELETE"].includes(method))return reply({error:"Method not allowed"},405);
 const headers=new Headers();for(const [k,v] of Object.entries(input.headers||{}))if(["accept","content-type"].includes(k.toLowerCase()))headers.set(k,String(v));
 const body=["GET","HEAD"].includes(method)?undefined:(typeof input.body==="string"?input.body:JSON.stringify(input.body??{}));
 try{const upstream=await fetch(target.toString(),{method,headers,body,redirect:"error"});return new Response(await upstream.text(),{status:upstream.status,headers:{...cors,"Content-Type":upstream.headers.get("Content-Type")||"text/plain; charset=utf-8","Cache-Control":"no-store"}})}
 catch(e){return reply({error:"Upstream request failed",detail:e.message},502)}
}};
function reply(data,status=200){return new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}})}