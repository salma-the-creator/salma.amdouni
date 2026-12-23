{
const C=window.CONTENT;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse={x:0,y:0,cx:-999,cy:-999};
addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1;mouse.cx=e.clientX;mouse.cy=e.clientY});
const {svg,D,G,ART,SIL,mono,art}=window.ARTKIT;

// Name: letters widen and lift under the pointer
let letters=[];
const lines=()=>{const w=C.name.trim().split(/\s+/).filter(Boolean);return w.length>1?[w[0],w.slice(1).join(' ')]:[w[0]||'?']};
const drawName=()=>{$('name').innerHTML=lines().map(w=>`<b aria-hidden="true">${[...w].map(c=>`<i>${c===' '?'&nbsp;':esc(c)}</i>`).join('')}</b>`).join('');$('name').setAttribute('aria-label',C.name);$('brand').textContent=C.handle||C.name;$('by').textContent=C.labels.by+' '+C.name;letters=[...document.querySelectorAll('h1 i')].map(el=>({el,k:0}))};
const fit=()=>{const h=$('name'),slim=innerWidth<=640;h.style.fontSize='100px';const w=Math.max(...[...h.children].map(b=>b.offsetWidth));h.style.fontSize=Math.min(innerWidth*(slim?.86:.52)/w*100,document.querySelector('.hero').clientHeight*(slim?.54:.84)/Math.max(2,h.children.length))+'px'};

// Badge: a pendulum with a spring twist
const drawBadge=()=>{const init=esc(lines().map(w=>[...w][0].toUpperCase()).join(''));$('badge').innerHTML=[-4,-2,0,2,4].map(z=>`<span class="edge" style="transform:translateZ(${z}px)"></span>`).join('')+`<span class="face" style="transform:translateZ(5px)">${isPic(C.badgePhoto)?`<span class="big ph"><img src="${esc(C.badgePhoto)}" alt="" draggable="false"></span>`:`<span class="big">${init}</span>`}<span class="t">${esc(C.name)}<br>${esc(C.role)}</span></span><span class="face back"><span class="h">${esc(C.badge)}</span><span class="t" style="overflow-wrap:anywhere;font-stretch:70%;letter-spacing:-.03em">${esc(C.email)}</span><span class="bar" style="filter:invert(1)"></span></span>`};
const B={a:still?0:.75,va:0,y:still?0:-5,vy:0,side:0,len:0,vl:0,drag:null};
if(!still)B.len=-500;
let L0=200;
const bd=$('badge');
bd.addEventListener('pointerdown',e=>{if(e.button)return;B.drag={x:e.clientX,y:e.clientY,a:B.a,l:B.len,far:false,px:e.clientX};bd.setPointerCapture(e.pointerId)});
bd.addEventListener('pointermove',e=>{const d=B.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>7)d.far=true;if(!d.far)return;const R=L0+150,n=Math.max(-1,Math.min(1,d.a+dx/R));B.va=(n-B.a)*.6;B.a=n;B.len=Math.max(-60,Math.min(90,d.l+dy*.6));B.vy+=(e.clientX-d.px)*.004;d.px=e.clientX});
let skip=false;const drop=()=>{if(B.drag){skip=B.drag.far;B.drag=null}};bd.addEventListener('pointerup',drop);bd.addEventListener('pointercancel',drop);
bd.addEventListener('click',()=>{if(skip){skip=false;return}B.side++;B.va+=.012;if(still)B.y=B.side*Math.PI});
const badge=t=>{if(!B.drag){B.va+=-Math.sin(B.a)*.0045;B.va*=.985;B.a+=B.va;B.vl=(B.vl-B.len*.05)*.84;B.len+=B.vl}
 if(!still){B.vy+=(B.side*Math.PI+mouse.x*.35+Math.sin(t*.8)*.12-B.y)*.02;B.vy*=.9;B.y+=B.vy}
 const len=L0+B.len;$('hang').style.transform=`perspective(1100px) rotateZ(${-B.a}rad) rotateX(${mouse.y*-5}deg)`;
 $('strap').style.height=Math.max(0,len)+'px';$('strap').style.transform=`rotateY(${B.y*.35}rad)`;
 $('clip').style.transform=`translateY(${len-6}px) rotateY(${B.y*.6}rad)`;bd.style.transform=`translateY(${len+16}px) rotateY(${B.y}rad)`;bd.style.setProperty('--g',Math.sin(B.y)*70+'%')};

// Projects: SVG art extruded into slabs
let slabs=[];const safe=u=>/^https?:\/\//i.test(u||'')?u:'';
const drawList=()=>{$('list').innerHTML=C.projects.map(p=>{const k=ART[p.art]?p.art:'ticket',m=mono(k),N=11;return `<article class="pj"><div class="obj"><div class="slab" data-k="${k}" style="--s:${SIL[k][3]}px">${Array.from({length:N},(_,i)=>`<div style="transform:translateZ(${(i-N/2)*2.4}px)">${m(i%2?'#44142C':'#642444')}</div>`).join('')}<div style="transform:translateZ(${N/2*2.4}px)">${art(k,p.name)}</div></div></div><div><h3>${esc(p.name)}</h3><p>${esc(p.line)}</p><dl>${['why','hard','stack'].filter(f=>p[f]).map(f=>`<div><dt>${esc(C.labels[f])}</dt><dd>${esc(p[f])}</dd></div>`).join('')}</dl>${p.slug?`<a class="btn f" href="project.html?p=${encodeURIComponent(p.slug)}">${esc(C.labels.case||'Read the case study')}</a>`:''}${safe(p.link)?`<a class="btn" href="${esc(p.link)}">${esc(C.labels.open)}</a>`:''}${p.play?`<button class="btn play">${esc(C.labels.play)}</button>`:''}</div></article>`}).join('');slabs=[...document.querySelectorAll('.slab')]};
const turnSlabs=t=>slabs.forEach((el,i)=>{const r=el.parentNode.getBoundingClientRect();if(r.bottom<-80||r.top>innerHeight+80)return;const p=(r.top+r.height/2)/innerHeight-.5;
 el.style.transform=still?'rotateX(12deg) rotateY(-28deg)':`translateY(${Math.sin(t*1.1+i)*8}px) rotateX(${12+p*30-mouse.y*8}deg) rotateY(${(i%2?1:-1)*(26+p*85)+mouse.x*16}deg) rotateZ(${p*-10}deg)`});

// Flower: petals are curved surfaces shaped in the vertex shader, printed as photocopy grain
const VS=`attribute vec4 a;uniform float bloom,time;uniform vec2 rot;uniform float spin;varying vec3 n;varying vec4 q;
vec3 P(float u,float v){float sd=a.z*3.7;vec3 o;
 if(a.w<1.5){float L=a.w<.5?1.:.74,op=mix(.12,a.w<.5?1.5:1.02,bloom)+sin(sd*2.)*.1,A=.22,Bb=.95;
  float th=op*(A+Bb*u),r=(cos(op*A)-cos(th))/(op*Bb),z=(sin(th)-sin(op*A))/(op*Bb);
  float w=.56*pow(u,.6)*sqrt(max(0.,1.-pow(u,5.)));
  float d=v*v*.2*u-(sin(v*7.+sd+time*.7)*.05+sin(v*15.+sd*3.)*.022)*u*u*(.4+abs(v))+exp(-v*v*40.)*-.03*u;
  o=vec3(r-cos(th)*d,v*w,z+sin(th)*d)*L;}
 else{float th=.1+.32*fract(sd*5.3)*bloom+u*.35*bloom,len=.62+.25*fract(sd*9.1),s=mix(.011,.036,smoothstep(.9,.94,u))*sqrt(max(0.,1.-pow(u,30.)));
  o=vec3(sin(th)*u*len+(a.w>2.5?v*s:0.),(a.w>2.5?0.:v*s),cos(th)*u*len+.02);}
 float c=cos(a.z),s2=sin(a.z);return vec3(o.x*c-o.y*s2,o.x*s2+o.y*c,o.z);}
vec3 R(vec3 p){float c=cos(spin),s=sin(spin);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);c=cos(rot.y);s=sin(rot.y);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);c=cos(rot.x);s=sin(rot.x);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);return p;}
void main(){float e=.012;vec3 p=R(P(a.x,a.y));n=R(cross(P(min(a.x+e,.995),a.y)-P(max(a.x-e,.001),a.y),P(a.x,a.y+e)-P(a.x,a.y-e)));q=a;
 float w=3.4-p.z;gl_Position=vec4(p.xy*2.75,-p.z*.8*w/3.4,w);}`;
const FS=`precision highp float;varying vec3 n;varying vec4 q;uniform vec3 paper,ink;uniform float px,neg;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*77.7);}
float ns(float x,float s){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(vec2(i,s)),h(vec2(i+1.,s)),f);}
void main(){vec3 m=normalize(n+1e-6);if(m.z<0.)m=-m;float d=max(0.,dot(m,normalize(vec3(-.55,.6,.6)))),k;
 if(q.w>1.5)k=q.x>.91?.95:.5;
 else{float s=floor(q.z*10.),fan=q.y*(1.-.25*q.x);float v=ns(fan*26.+50.,s)*.6+ns(fan*61.+90.,s+3.)*.4;
  k=.98-d*1.02;k+=(v-.5)*.62*(1.-.35*q.x);k+=smoothstep(.42,.02,q.x)*.55;k+=pow(1.-m.z,3.)*.45;k+=smoothstep(.93,1.,abs(q.y))*.3;k+=exp(-q.y*q.y*900.)*.25*(1.-q.x);}
 k=mix(k,1.-k,neg);float g=h(floor(gl_FragCoord.xy/px)+7.);k=clamp(k,0.,1.);k=mix(k,smoothstep(-.18,.18,k-.08-g*.84),.62);
 gl_FragColor=vec4(mix(paper,ink,clamp(k,0.,1.)),1.);}`;
const cv0=$('gl'),gl=cv0.getContext('webgl',{alpha:true,antialias:true});let flower=()=>{};
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const V=[],I=[],grid=(U,W,z,w)=>{const b=V.length/4;for(let i=0;i<=U;i++)for(let j=0;j<=W;j++)V.push(.002+i/U*.997,j/W*2-1,z,w);for(let i=0;i<U;i++)for(let j=0;j<W;j++){const c=b+i*(W+1)+j;I.push(c,c+1,c+W+1,c+1,c+W+2,c+W+1)}};
 for(let i=0;i<6;i++)grid(40,40,i*Math.PI/3,0);for(let i=0;i<5;i++)grid(32,32,i*Math.PI*.4+.4,1);for(let i=0;i<22;i++){grid(26,2,i*2.4,2);grid(26,2,i*2.4,3)}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
 const at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,4,gl.FLOAT,false,0,0);gl.enable(gl.DEPTH_TEST);
 const u={};for(const n of['bloom','time','rot','spin','paper','ink','px','neg'])u[n]=gl.getUniformLocation(pr,n);
 const fs=[...document.querySelectorAll('.fl')].map(el=>({el,sec:el.parentNode,b:still?1:0,rx:0,ry:0}));
 const rgb=c=>c.match(/[\d.]+/g).slice(0,3).map(v=>v/255);let drawn=false;
 flower=(t,dt)=>{const D=Math.min(devicePixelRatio||1,1.75),W=Math.round(cv0.clientWidth*D),H=Math.round(cv0.clientHeight*D);
  const vis=fs.filter(f=>{f.s=f.sec.getBoundingClientRect();return f.s.bottom>0&&f.s.top<cv0.clientHeight});if(!vis.length&&!drawn)return;
  if(cv0.width!==W||cv0.height!==H){cv0.width=W;cv0.height=H}
  gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);drawn=vis.length>0;gl.enable(gl.SCISSOR_TEST);
  for(const f of vis){const r=f.el.getBoundingClientRect(),ch=cv0.clientHeight,cs=getComputedStyle(f.sec),pa=rgb(cs.backgroundColor),p=(r.top+r.height/2)/ch-.5;
   if(!still)f.b+=(1-Math.min(.5,Math.abs(p)*.45)-f.b)*Math.min(.3,dt*1.3);f.rx+=(mouse.x*.5-f.rx)*.05;f.ry+=(mouse.y*.4-f.ry)*.05;
   const top=Math.max(0,f.s.top),bot=Math.min(ch,f.s.bottom);gl.scissor(0,Math.round((ch-bot)*D),W,Math.max(0,Math.round((bot-top)*D)));
   gl.viewport(Math.round(r.left*D),Math.round((ch-r.bottom)*D),Math.round(r.width*D),Math.round(r.height*D));
   gl.uniform1f(u.bloom,f.b);gl.uniform1f(u.time,t);gl.uniform2f(u.rot,f.rx+ +f.el.dataset.tilt+Math.sin(t*.4)*.1,f.ry+.55+p*.9);gl.uniform1f(u.spin,.3+t*.05+scrollY*.0009-(1-f.b)*1.6);
   gl.uniform3fv(u.paper,pa);gl.uniform3fv(u.ink,rgb(getComputedStyle(f.el).color));gl.uniform1f(u.px,Math.max(1,D*.9));gl.uniform1f(u.neg,pa[0]<.5?1:0);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)}}}

let last=0,acc=0;
const frame=ms=>{const t=still?2:ms/1000;const dt=Math.min(.25,(ms-last)/1000);acc+=Math.min(60,ms-last);last=ms;const y=scrollY<innerHeight*1.1;while(acc>=16){if(y)badge(t);acc-=16}
 if(y&&!still)for(const l of letters){const r=l.el.getBoundingClientRect(),d=Math.hypot(mouse.cx-r.left-r.width/2,mouse.cy-r.top-r.height/2);l.k+=(Math.max(0,1-d/(innerWidth*.2))-l.k)*.12;l.el.style.fontVariationSettings=`"wdth" ${(62+l.k*45).toFixed(1)}`;l.el.style.transform=`perspective(700px) rotateX(${(-l.k*22).toFixed(1)}deg) scaleY(${(1+l.k*.08).toFixed(3)})`}
 turnSlabs(t);flower(t,dt);requestAnimationFrame(frame)};
const at=p=>p.split('.').reduce((o,k)=>o?.[k],C),PH=$('ph').src;
const isPic=u=>/^(data:image\/|images\/|https:\/\/)/.test(u||'');
let openBook=1;
const HOLD=['<path fill="#C9B4C2" d="M0 0h172v200H0z"/><path fill="#9C6A84" d="M0 140h172v60H0z"/><path fill="#0C0C14" d="M38 62h96a6 6 0 0 1 6 6v66H32V68a6 6 0 0 1 6-6z"/><path fill="#fff" d="M40 70h92v56H40z"/><path fill="#642444" d="M48 80h40v5H48zM56 92h54v5H56zM56 104h34v5H56z"/><path fill="#E4E4EC" d="M20 134h132l8 12H12z"/>','<path fill="#0C0C14" d="M0 0h172v200H0z"/><path fill="#642444" d="M20 0l34 200H-20zM152 0l-34 200h74z"/><path fill="#0C0C14" d="M0 160h172v40H0z"/><g fill="#0C0C14" stroke="#642444" stroke-width="2"><circle cx="24" cy="164" r="17"/><circle cx="66" cy="170" r="18"/><circle cx="108" cy="166" r="17"/><circle cx="150" cy="172" r="18"/></g><path fill="#fff" d="M48 44h76v44H48z"/>','<path fill="#E4E4EC" d="M0 0h172v200H0z"/><g fill="#44142C"><circle cx="44" cy="96" r="20"/><path d="M8 200c0-62 14-78 36-78s36 16 36 78z"/></g><g fill="#0C0C14"><circle cx="90" cy="76" r="22"/><path d="M50 200c0-72 16-94 40-94s40 22 40 94z"/></g><g fill="#642444"><circle cx="134" cy="100" r="19"/><path d="M100 200c0-58 12-76 34-76s34 18 34 76z"/></g>','<path fill="#E4E4EC" d="M0 0h172v200H0z"/><circle cx="122" cy="54" r="24" fill="#fff"/><path fill="#9C6A84" d="M0 130L52 72l40 46 26-26 54 50v58H0z"/><path fill="#642444" d="M0 158q46-22 90-4t82-8v54H0z"/><path fill="#0C0C14" d="M0 184q60-16 172 0v16H0z"/>'].map(x=>`<svg viewBox="0 0 172 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`);
$('books').onclick=e=>{const b=e.target.closest('.bk');if(!b)return;const i=+b.dataset.i;openBook=openBook===i?-1:i;for(const x of $('books').children){const o=+x.dataset.i===openBook;x.classList.toggle('on',o);x.setAttribute('aria-expanded',o)}};
const draw=()=>{for(const e of document.querySelectorAll('[data-t]')){const v=at(e.dataset.t)||'';e.textContent=v;if(e.matches('li,figcaption,nav a,.intro p'))e.hidden=!v}
 for(const e of document.querySelectorAll('[data-s]'))e.hidden=!C.samples[e.dataset.s];
 drawName();drawBadge();drawList();
 const cut=(v,by=',')=>String(v||'').split(by).map(x=>x.trim()).filter(Boolean),ln=(u,t,c='')=>safe(u)?`<a ${c} href="${esc(u)}">${esc(t)}</a>`:esc(t);
 for(const e of document.querySelectorAll('[data-h]'))e.hidden=!C[e.dataset.h].length;
 $('meta').innerHTML=C.meta.map(m=>`<div><dt>${esc(m.title)}</dt><dd>${esc(m.text)}</dd></div>`).join('');
 const mq=(id,a)=>{const n=Math.max(2,Math.ceil(16/Math.max(1,a.length))*2);$(id).innerHTML=Array.from({length:n},()=>a.concat(a.length%2?a:[]).map(x=>`<span>${esc(x)}</span>`).join('')).join('');$(id).parentNode.hidden=!a.length};
 mq('mq1',[...new Set(C.stack.flatMap(l=>cut(l.tools)))].slice(0,14));mq('mq2',cut(C.labels.phrases));
 const tone=[['#0C0C14','#FFFFFF'],['#E4E4EC','#0C0C14'],['#642444','#fff'],['#fff','#0C0C14'],['#44142C','#FFFFFF'],['#C9B4C2','#0C0C14']];
 $('books').innerHTML=[...C.projects.map(p=>({n:p.name,t:p.line,s:p.stack})),...C.extras.map(p=>({n:p.name,t:p.text,s:p.status}))].map((p,i)=>`<button class="bk${i===openBook?' on':''}" data-i="${i}" aria-expanded="${i===openBook}" aria-label="${esc(p.n)}" style="--h:${[330,300,350,290,318][i%5]}px;--c:${tone[i%6][0]};--k:${tone[i%6][1]}"><span class="bx"><span class="cv"><b>${esc(p.n)}</b>${esc(p.t)}<em>${esc(p.s)}</em></span><span class="sp">${esc(p.n)}</span></span></button>`).join('');
 $('extras').innerHTML=C.extras.map(p=>`<li><b>${esc(p.name)}</b><span>${esc(p.text)}</span><span>${safe(p.link)?ln(p.link,p.status||C.labels.open):esc(p.status)}</span></li>`).join('');
 $('layers').innerHTML=C.stack.map((l,i)=>`<article class="ly" style="--i:${i}"><div class="hd"><h3>${esc(l.title)}</h3><p>${esc(l.tag)}</p></div><ul>${cut(l.tools).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${l.used?`<p class="us"><b>${esc(C.labels.used)}</b> ${esc(l.used)}</p>`:''}</article>`).join('');
 $('nt').innerHTML=C.notes.map(n=>`<article><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join('');
 $('pics').innerHTML=C.photos.map((p,i)=>`<figure class="pic" style="--r:${[-2.4,1.6,-1,2.6][i%4]}deg">${isPic(p.photo)?`<img src="${esc(p.photo)}" alt="${esc(p.text)}">`:HOLD[i%4]}<figcaption>${esc(p.text)}</figcaption></figure>`).join('');
 $('jobs').innerHTML=C.jobs.map(j=>{const t=cut(j.text,'\n');return `<div class="job x"><p class="d">${esc(j.date)}</p><div><h3>${esc(j.title)}</h3><p style="margin-top:8px">${esc(j.place)}</p>${t.length?`<ul>${t.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div></div>`}).join('');
 $('rcs').innerHTML=C.receipts.map((x,i)=>`<article class="rc" style="--r:${[-1.8,1.2,-.6,2][i%4]}deg"><h3>${esc(x.title)}</h3><b>${esc(x.event)}</b><p>${esc(x.text)}</p>${x.built?`<p>${esc(C.labels.built)} <strong>${esc(x.built)}</strong></p>`:''}<i></i></article>`).join('');
 $('svs').innerHTML=C.services.map(x=>`<article class="sv"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${x.proof?`<p><b>${esc(C.labels.proof)}</b><br>${esc(x.proof)}</p>`:''}</article>`).join('');
 $('soc').innerHTML=C.socials.map(x=>`<li><b>${esc(x.name)}</b> ${ln(x.link,x.text)}</li>`).join('');$('mt').href='mailto:'+C.email;
 const ph=C.about.photo||'',has=isPic(ph);$('ab-photo').hidden=!has;$('ab-stage').classList.toggle('nophoto',!has);if(has){$('ph').src=ph;$('ph').alt='Photo of '+C.name}$('ph').style.filter=C.about.bw?'grayscale(1) contrast(1.08)':'';
 $('em').textContent=C.email;$('em').href='mailto:'+C.email};
draw();document.title=C.handle||(C.name+', '+C.role);
const size=()=>{const h=document.querySelector('.hero').clientHeight;L0=Math.max(56,h*(innerWidth<=640?.11:.2));fit()};
addEventListener('resize',size);size();document.fonts.ready.then(size);requestAnimationFrame(frame);

const dlg=$('dlg');let stop=()=>{},turn=()=>{};
const arrow=r=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3 18 16H2Z" transform="rotate(${r} 10 10)"/></svg>`;
$('list').onclick=e=>{if(!e.target.closest('.play'))return;$('dl').innerHTML=`<h3 id="dt">Pocket Snake</h3><canvas id="cv" width="300" height="300" role="img" aria-label="Snake game"></canvas><output id="sc">Press an arrow or swipe to start</output><div class="pad"><i></i><button data-d="0,-1" aria-label="Up">${arrow(0)}</button><i></i><button data-d="-1,0" aria-label="Left">${arrow(270)}</button><button data-d="0,1" aria-label="Down">${arrow(180)}</button><button data-d="1,0" aria-label="Right">${arrow(90)}</button></div><button class="btn" id="cl">Close</button>`;$('cl').onclick=()=>dlg.close();dlg.showModal();snake()};
dlg.addEventListener('close',()=>{stop();stop=turn=()=>{}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();const b=e.target.closest('[data-d]');if(b)turn(b.dataset.d.split(',').map(Number))});
dlg.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d&&$('cv')){e.preventDefault();turn(d)}});
function snake(){const cv=$('cv'),c=cv.getContext('2d'),N=15,S=20;let s,d,q,f,t=0,over=true;
 const food=()=>{do f=[Math.random()*N|0,Math.random()*N|0];while(s.some(a=>a[0]===f[0]&&a[1]===f[1]))};
 const draw=()=>{c.clearRect(0,0,300,300);c.fillStyle='#44142C';for(const a of s)c.fillRect(a[0]*S+1,a[1]*S+1,S-2,S-2);c.fillStyle='#642444';c.fillRect(f[0]*S+4,f[1]*S+4,S-8,S-8)};
 const reset=()=>{s=[[7,7],[6,7],[5,7]];d=[1,0];q=[];food();draw()};
 const tick=()=>{if(q.length)d=q.shift();const h=[s[0][0]+d[0],s[0][1]+d[1]],eat=h[0]===f[0]&&h[1]===f[1];if(!eat)s.pop();
  if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||s.some(a=>a[0]===h[0]&&a[1]===h[1])){stop();over=true;$('sc').textContent=`Game over, score ${s.length+(eat?0:1)-3}. Press an arrow to retry`;return}
  s.unshift(h);if(eat)food();$('sc').textContent='Score '+(s.length-3);draw()};
 stop=()=>clearInterval(t);
 turn=n=>{if(over){reset();over=false;$('sc').textContent='Score 0';t=setInterval(tick,140);if(n[0]===-1)return}const l=q.at(-1)||d;if(q.length<3&&(l[0]+n[0]||l[1]+n[1])&&(l[0]!==n[0]||l[1]!==n[1]))q.push(n)};
 let a=null;cv.onpointerdown=e=>{a=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointerup=e=>{if(!a)return;const x=e.clientX-a[0],y=e.clientY-a[1];a=null;if(Math.hypot(x,y)>15)turn(Math.abs(x)>Math.abs(y)?[Math.sign(x),0]:[0,Math.sign(y)])};reset()}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(C.email);$('copy').textContent=C.labels.copied}catch{$('copy').textContent=C.email}};

{
// Paper hangs from its clip: it swings when touched, scrolled or pointed at. The photo tilts behind it.
const $=i=>document.getElementById(i),st=$('ab-stage'),note=$('ab-note'),ph=$('ab-photo'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let a=0,v=0,l=0,vl=0,x=0,y=0,tx=0,ty=0,on=false,seen=false,sy=scrollY;
addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1))});
note.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')v+=e.clientX<note.getBoundingClientRect().left+60?-.5:.5});
note.addEventListener('click',()=>{v+=v<0?-1.6:1.6;vl+=.09});
const draw=()=>{v=(v-(a+1.5)*.03)*.955;a+=v;vl=(vl-l*.05)*.86;l+=vl;const d=scrollY-sy;sy=scrollY;v+=Math.max(-.25,Math.min(.25,d*.006));x+=(tx-x)*.07;y+=(ty-y)*.07;
 note.style.transform=`translateZ(${40+l*160}px) rotateZ(${a}deg) rotateX(${-y*7-l*30}deg) rotateY(${x*9}deg)`;
 ph.style.transform=`translate3d(${-x*8}px,${-y*6}px,-30px) rotateY(${x*6}deg) rotateX(${-y*5}deg) rotateZ(.6deg)`;if(on)requestAnimationFrame(draw)};
if(!still){const io=new IntersectionObserver(e=>{const i=e.at(-1).isIntersecting;if(i&&!seen){seen=true;v=2;st.classList.add('wr')}if(i&&!on){on=true;requestAnimationFrame(draw)}on=i},{threshold:.2});io.observe(st)}
}
window.PORTFOLIO={C,$,esc,at,draw,fit};
}
