import{outsideTheModel as b}from"./performance-targets.mjs";const a=e=>String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),s=(e,i=0)=>Number.isFinite(e)?e.toLocaleString("en-IN",{maximumFractionDigits:i,minimumFractionDigits:i}):"\u2014";function $(e){const i=e.checks.filter(t=>t.met===!0).length,d=e.checks.filter(t=>t.met!==null).length,h=Math.max(1,...e.year.monthly.map(t=>t.cooling+t.heating+t.fans+t.lights+t.equipment)),c=[["cooling","#3d8fd1"],["fans","#7b6be0"],["lights","#e0aa2e"],["equipment","#71879b"],["heating","#e07a45"]],p=e.year.monthly.map((t,o)=>{let r=150;return c.map(([m,g])=>{const l=t[m]/h*130;return r-=l,`<rect x="${20+o*46}" y="${r.toFixed(1)}" width="34" height="${l.toFixed(1)}" fill="${g}"/>`}).join("")+`<text x="${37+o*46}" y="166" text-anchor="middle">${"JFMAMJJASOND"[o]}</text>`}).join(""),n=e.measures.filter(t=>t.chosen);return`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${a(e.name)} \xB7 OriginHPB report</title>
<style>
@page{size:A4;margin:16mm}body{font:11pt/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;color:#15181b;margin:0 auto;max-width:180mm}
h1{font-size:24pt;letter-spacing:-.02em;margin:0}h2{font-size:13pt;margin:22px 0 8px;border-bottom:1px solid #d9dde1;padding-bottom:4px}
.sub{color:#5c656e}.mark{position:fixed;top:40%;left:0;right:0;text-align:center;font-size:60pt;color:#0000000d;transform:rotate(-24deg);pointer-events:none}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:16px 0}.kpis div{border:1px solid #d9dde1;border-radius:8px;padding:8px}.kpis b{display:block;font-size:16pt}
table{width:100%;border-collapse:collapse;font-size:9.5pt}th,td{text-align:left;padding:5px 4px;border-bottom:1px solid #eceff1;vertical-align:top}th{color:#5c656e;font-weight:600}
td.r,th.r{text-align:right}.ok{color:#1b8a4c;font-weight:700}.no{color:#c0392b;font-weight:700}.na{color:#8a939b}
svg text{font-size:9px;fill:#5c656e}ul{padding-left:18px}li{margin:3px 0}.page{break-before:page}
footer{margin-top:24px;font-size:8.5pt;color:#8a939b}
</style></head><body>${e.mark?`<div class="mark">${a(e.mark)}</div>`:""}
<h1>${a(e.name)}</h1>
<div class="sub">Building performance \xB7 ${a(e.use)} \xB7 ${a(e.climate)} \xB7 ${a(e.date)}</div>
<div class="kpis">
<div><b>${s(e.year.epi)}</b>kWh/m\xB2 a year</div>
<div><b>${i} of ${d}</b>targets met</div>
<div><b>${s(e.year.total)}</b>kWh a year</div>
<div><b>${s(e.year.tons,0)}</b>tons of cooling</div>
</div>
<h2>Energy by month</h2>
<svg viewBox="0 0 580 172" width="100%">${p}</svg>
<table><tr><th>Use</th><th class="r">kWh a year</th><th class="r">kWh/m\xB2</th><th class="r">Share</th></tr>
${["cooling","fans","lights","equipment","heating"].map(t=>`<tr><td>${t[0].toUpperCase()+t.slice(1)}</td><td class="r">${s(e.year[t])}</td><td class="r">${s(e.year[t]/Math.max(1,e.year.floorArea),1)}</td><td class="r">${s(100*e.year[t]/Math.max(1,e.year.total))}%</td></tr>`).join("")}
</table>
<h2>The building</h2>
<table>${e.facts.map(([t,o])=>`<tr><td>${a(t)}</td><td class="r">${a(o)}</td></tr>`).join("")}</table>
<h2 class="page">High-performance targets</h2>
<table><tr><th></th><th>Target</th><th class="r">Goal</th><th class="r">This building</th></tr>
${e.checks.map(t=>`<tr><td class="${t.met===null?"na":t.met?"ok":"no"}">${t.met===null?"\u2013":t.met?"\u2713":"\u2717"}</td><td>${a(t.name)}${t.note?`<br><span class="sub">${a(t.note)}</span>`:""}</td><td class="r">${a(t.target)} ${a(t.unit)}</td><td class="r">${a(t.shown)}</td></tr>`).join("")}
</table>
<p class="sub">Not checked from the model (to be confirmed by the design team): ${b.map(([t,o])=>a(t)+" ("+a(o)+")").join("; ")}.</p>
<h2>Measures</h2>
<table><tr><th></th><th>Measure</th><th class="r">Saves</th><th class="r">Extra cost</th><th class="r">Payback</th></tr>
${e.measures.map(t=>`<tr><td>${t.chosen?"\u25CF":""}</td><td>${a(t.name)}</td><td class="r">${t.saved>0?s(t.share*100,1)+"%":"No saving"}</td><td class="r">\u20B9 ${s(t.cost)}</td><td class="r">${Number.isFinite(t.payback)?t.payback<=0?"At once":s(t.payback,1)+" yr":"\u2014"}</td></tr>`).join("")}
</table>
${e.after&&n.length?`<p><b>With the ${n.length} chosen measures (\u25CF):</b> ${s(e.after.epi)} kWh/m\xB2 a year, ${s(e.year.total-e.after.total)} kWh a year saved (${s(100*(e.year.total-e.after.total)/Math.max(1,e.year.total))}%).</p>`:""}
<h2 class="page">Method and assumptions</h2>
<ul>${e.assumptions.map(t=>`<li>${a(t)}</li>`).join("")}</ul>
<footer>Made with OriginHPB. A screening study for comparing designs and measures early; it is not a compliance or certification simulation.</footer>
</body></html>`}export{$ as reportHtml};
