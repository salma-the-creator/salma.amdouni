// Case study page: project.html?p=<slug> shows one project from js/content.js.
{
const C=window.CONTENT,{art,mono,SIL}=window.ARTKIT;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const safe=u=>/^https?:\/\//i.test(u||'')?u:'';
const two=n=>String(n).padStart(2,'0');
const list=C.projects.filter(p=>p.slug);
const want=new URLSearchParams(location.search).get('p');
let i=Math.max(0,list.findIndex(p=>p.slug===want));
const p=list[i],next=list[(i+1)%list.length],num=two(i+1);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// The project's drawing, extruded into a slab like on the home page
const k=SIL[p.art]?p.art:'ticket',m=mono(k),N=11;
const slab=`<div class="slab" style="--s:${Math.round(SIL[k][3]*1.35)}px">${Array.from({length:N},(_,j)=>`<div style="transform:translateZ(${(j-N/2)*3}px)">${m(j%2?'#44142C':'#642444')}</div>`).join('')}<div style="transform:translateZ(${N/2*3}px)">${art(k,p.name)}</div></div>`;

const link=safe(p.link)?`<a href="${esc(p.link)}" target="_blank" rel="noopener">GitHub ↗</a>`:'—';
const sec=(n,title,body)=>`<section class="cs-sec"><h2><small>${n}</small>${esc(title)}</h2><div>${body}</div></section>`;
const chips=String(p.stack||'').split(',').map(x=>x.trim()).filter(Boolean);

document.getElementById('cs').innerHTML=`
<header class="band cs-top"><div class="in">
 <p class="cs-back"><span>${num}</span><a href="index.html#projects">← All work</a></p>
 <p class="cs-eye">Project ${num} — ${esc(p.kind||'')}</p>
 <h1 class="cs-title">${esc(p.name)}</h1>
 <p class="cs-tag">${esc(p.line)}</p>
 <dl class="cs-meta">
  <div><dt>Role</dt><dd>${esc(p.role||'—')}</dd></div>
  <div><dt>Year</dt><dd>${esc(p.year||'—')}</dd></div>
  <div><dt>Status</dt><dd>${esc(p.status||'—')}</dd></div>
  <div><dt>Links</dt><dd>${link}</dd></div>
 </dl>
</div></header>
<div class="cs-cover" aria-hidden="true"><div class="obj">${slab}</div></div>
<div class="band cs-body"><div class="in">
 ${sec('01','The problem',`<p>${esc(p.why)}</p>`)}
 ${p.answer?sec('02','The answer',`<p>${esc(p.answer)}</p>`):''}
 ${p.built?.length?sec('03','What I built',`<ol class="cs-list">${p.built.map((b,j)=>`<li><small>${two(j+1)}</small><span>${esc(b)}</span></li>`).join('')}</ol>`):''}
 ${p.steps?.length?`<section class="cs-sec cs-wide"><h2><small>04</small>How it works</h2><ol class="cs-steps">${p.steps.map((s,j)=>`<li><small>${two(j+1)}</small><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join('')}</ol></section>`:''}
 ${p.hard?sec('05','The hard part',`<p>${esc(p.hard)}</p>`):''}
 ${p.result?sec('06','Result',`<p>${esc(p.result)}</p>`):''}
 ${chips.length?sec('07','Built with',`<ul class="cs-chips">${chips.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`):''}
 <div class="cs-cta">${safe(p.link)?`<a class="btn f" href="${esc(p.link)}" target="_blank" rel="noopener">Read the code ↗</a>`:''}<a class="btn" href="index.html#projects">Back to all work</a></div>
</div></div>
<a class="cs-next" href="project.html?p=${encodeURIComponent(next.slug)}"><span class="in"><small>Next project — ${two((i+1)%list.length+1)}</small><b>${esc(next.name)}</b><em>${esc(next.kind||next.line)}</em><i aria-hidden="true">→</i></span></a>`;

document.title=`${p.name} — ${C.handle||C.name}`;
document.getElementById('brand').textContent=C.handle||C.name;
document.getElementById('by').textContent=`${C.labels.by} ${C.name}`;

// The slab follows the pointer and floats gently
const el=document.querySelector('.cs-cover .slab');let mx=0,my=0,x=0,y=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
const tick=ms=>{const t=ms/1000;x+=(mx-x)*.06;y+=(my-y)*.06;el.style.transform=`translateY(${Math.sin(t*1.2)*10}px) rotateX(${14-y*12}deg) rotateY(${-26+x*30}deg) rotateZ(${Math.sin(t*.7)*2}deg)`;requestAnimationFrame(tick)};
if(still)el.style.transform='rotateX(12deg) rotateY(-24deg)';else requestAnimationFrame(tick);
}
