import{startPanorama as r}from"./render-pano-view.mjs";const o=e=>e.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]);function p(e){const n=new Date(e.created??Date.now()).toISOString().slice(0,10),a=e.pictures.map(t=>({n:t.name,w:t.width,h:t.height,p:!!t.panorama,s:t.src})),i=JSON.stringify(a).replace(/<\//g,"<\\/");return`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${o(e.title)}</title><meta name="generator" content="OriginRender">
<style>
:root{color-scheme:dark;font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;background:#0d0f11;color:#f3f4f5}
body{margin:0;padding:max(20px,env(safe-area-inset-top)) 16px 32px}
header{max-width:1200px;margin:0 auto 18px}h1{margin:0;font-size:26px;letter-spacing:-.02em}header p{margin:4px 0 0;color:#a3a9b0}
main{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}
figure{margin:0;background:#16191d;border:1px solid #ffffff1f;border-radius:12px;overflow:hidden;cursor:pointer}
figure img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
figcaption{padding:8px 10px;color:#c9cdd2;font-size:13.5px;display:flex;justify-content:space-between;gap:8px}
figcaption span{color:#8c939a;white-space:nowrap}
#view{position:fixed;inset:0;background:#000;display:none;touch-action:none}#view.on{display:block}
#view img,#view canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;-webkit-user-drag:none;user-select:none}
#view button{position:absolute;border:0;border-radius:50%;width:52px;height:52px;background:#0008;color:#fff;font-size:24px;cursor:pointer}
#prev{left:14px;top:50%;transform:translateY(-50%)}#next{right:14px;top:50%;transform:translateY(-50%)}#close{right:14px;top:max(14px,env(safe-area-inset-top));font-size:18px!important}
#cap{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);background:#0009;border-radius:10px;padding:8px 14px;white-space:nowrap}
</style></head>
<body>
<header><h1>${o(e.title)}</h1><p>${o(e.note??"")}${e.note?" \xB7 ":""}${n} \xB7 ${a.length} picture${a.length===1?"":"s"}</p></header>
<main id="grid"></main>
<div id="view" role="dialog" aria-label="Picture"><button id="prev" aria-label="Previous">\u2039</button><button id="next" aria-label="Next">\u203A</button><button id="close" aria-label="Close">\u2715</button><div id="cap"></div></div>
<script>
const pictures=${i};
const startPanorama=${r.toString()};
const grid=document.getElementById('grid'),view=document.getElementById('view'),cap=document.getElementById('cap');
pictures.forEach((p,i)=>{const f=document.createElement('figure'),img=document.createElement('img'),c=document.createElement('figcaption'),s=document.createElement('span');
 img.src=p.s;img.alt=p.n;img.loading='lazy';c.textContent=p.n;s.textContent=p.p?'360\xB0':p.w+' \xD7 '+p.h;c.append(s);f.append(img,c);f.onclick=()=>show(i);grid.append(f)});
let at=0,stop=null,startX=null;
function show(i){at=(i+pictures.length)%pictures.length;stop&&stop();stop=null;view.querySelectorAll('img,canvas').forEach(e=>e.remove());const p=pictures[at];
 const img=new Image();img.src=p.s;img.alt=p.n;img.draggable=false;
 if(p.p){const c=document.createElement('canvas');view.prepend(c);img.onload=()=>{stop=startPanorama(c,img)}}else view.prepend(img);
 cap.textContent=p.n+'  \xB7  '+(at+1)+' / '+pictures.length;view.classList.add('on');
 document.getElementById('prev').hidden=document.getElementById('next').hidden=pictures.length<2}
function close(){stop&&stop();stop=null;view.classList.remove('on')}
document.getElementById('prev').onclick=e=>{e.stopPropagation();show(at-1)};document.getElementById('next').onclick=e=>{e.stopPropagation();show(at+1)};document.getElementById('close').onclick=close;
view.addEventListener('pointerdown',e=>{startX=pictures[at].p?null:e.clientX});view.addEventListener('pointercancel',()=>{startX=null});view.addEventListener('pointerup',e=>{if(startX!==null&&Math.abs(e.clientX-startX)>60)show(at+(e.clientX<startX?1:-1));startX=null});
addEventListener('keydown',e=>{if(!view.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
<\/script></body></html>`}function c(e,n,a=!1){const i=a?4096:3200,t=Math.min(1,i/Math.max(e,n));return{width:Math.round(e*t),height:Math.round(n*t)}}export{p as sharePage,c as shareSize};
