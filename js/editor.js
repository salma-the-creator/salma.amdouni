// Bouton "Modifier" : visible seulement sur votre ordinateur, jamais sur le site en ligne.
// "Enregistrer" écrit un nouveau js/content.js.
(async()=>{
if(!(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname)))return;
const {C,$,esc,at,draw,fit}=window.PORTFOLIO;
const css=document.createElement('style');css.textContent=`
#ed-open{position:fixed;z-index:20;right:16px;bottom:16px;min-height:46px;padding:8px 22px;background:#642444;color:#fff;font-weight:700;border:2px solid #fff}
#ed{position:fixed;z-index:30;top:0;right:0;bottom:0;width:min(400px,100%);background:light-dark(#fff,#0C0C14);color:var(--ink);border-left:2px solid var(--ink);display:flex;flex-direction:column;font-size:16px}
#ed[hidden],#ed-open[hidden]{display:none}#ed header{background:none;padding:14px 16px;display:flex;gap:10px;align-items:center;border-bottom:2px solid}#ed header b{flex:1;font-size:19px}
#ed form{flex:1;overflow-y:auto;padding:0 16px 30px;overscroll-behavior:contain}#ed details{border-bottom:1px solid light-dark(#bbb,#555)}#ed summary{min-height:50px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:18px;cursor:pointer;list-style:none}#ed summary::-webkit-details-marker{display:none}#ed summary::after{content:"+";font-size:24px}#ed details[open]>summary::after{content:"\\2212"}
#ed label{display:block;margin:0 0 14px;font-weight:600;font-size:15px}#ed input:not([type=checkbox]):not([type=file]),#ed textarea,#ed select{display:block;width:100%;margin-top:4px;padding:10px;font:400 16px/1.35 inherit;font-family:inherit;color:inherit;background:light-dark(#E4E4EC,#44142C);border:1px solid light-dark(#767676,#9a9a9a);border-radius:0}#ed textarea{min-height:76px;resize:vertical}
#ed .ck{display:flex;gap:10px;align-items:center;min-height:44px}#ed .ck input{width:22px;height:22px;accent-color:#642444}#ed input[type=file]{display:block;margin-top:6px;max-width:100%;font:inherit;font-weight:400}
#ed fieldset{border:1px solid light-dark(#bbb,#555);margin:0 0 14px;padding:12px}#ed legend{font-weight:700;padding:0 6px}.ed-b{min-height:44px;padding:6px 14px;border:1px solid currentColor;margin:0 8px 8px 0;font-weight:600}
#ed .go{background:#642444;color:#fff;border-color:#642444}#ed .go:disabled{opacity:.5}#ed-msg{padding:10px 16px;background:light-dark(#E4E4EC,#44142C)}#ed-msg:empty{display:none}
@media(max-width:700px){#ed{top:38%;border-left:0;border-top:2px solid}}`;document.head.append(css);
const KEY='pf-draft';let saved=JSON.stringify(C),dirty=false,sure=false,busy=false;const open=new Set(['s-me']);
const el=document.createElement('aside');el.id='ed';el.hidden=true;el.setAttribute('aria-label','Modifier la page');
el.innerHTML='<header><b>Modifier</b><button type="button" class="ed-b" id="ed-x" style="margin:0">Fermer</button><button type="button" class="ed-b go" id="ed-s" style="margin:0" disabled>Enregistrer</button></header><div id="ed-msg" role="status"></div><form id="ed-f" autocomplete="off"></form>';
const btn=document.createElement('button');btn.id='ed-open';btn.textContent='Modifier';document.body.append(btn,el);
const msg=t=>{$('ed-msg').textContent=t};
const id=p=>'f-'+p.replaceAll('.','-');
const F=(l,p,t)=>{const v=at(p);return t==='check'?`<label class="ck"><input type="checkbox" id="${id(p)}" data-p="${p}" ${v?'checked':''}>${l}</label>`:t==='photo'?`<label>${l}<input type="file" id="${id(p)}" data-ph="${p}" accept="image/*"></label>${v?`<button type="button" class="ed-b" data-a="nophoto" data-l="${p}">Retirer la photo</button>`:''}`:`<label>${l}${t==='area'?`<textarea id="${id(p)}" data-p="${p}">${esc(v)}</textarea>`:t==='art'?`<select id="${id(p)}" data-p="${p}">${[['ticket','Ticket de train'],['tape','Cassette'],['seed','Sachet de graines'],['game','Console']].map(([k,n])=>`<option value="${k}" ${v===k?'selected':''}>${n}</option>`).join('')}</select>`:`<input id="${id(p)}" data-p="${p}" type="${t||'text'}" value="${esc(v)}">`}</label>`};
const S=(k,t,h)=>`<details id="${k}" ${open.has(k)?'open':''}><summary>${t}</summary>${h}</details>`;
const L=(p,name,fields,max)=>at(p).map((_,i)=>`<fieldset><legend>${name} ${i+1}</legend>${fields.map(([l,k,t])=>F(l,`${p}.${i}.${k}`,t)).join('')}${i?`<button type="button" class="ed-b" data-a="up" data-l="${p}" data-i="${i}">Monter</button>`:''}<button type="button" class="ed-b" data-a="del" data-l="${p}" data-i="${i}">Supprimer</button></fieldset>`).join('')+(at(p).length<max?`<button type="button" class="ed-b" data-a="add" data-l="${p}">Ajouter</button>`:'');
const T={'s-me':'home','s-in':'open','s-ab':'about','s-pj':'projects','s-ex':'shelf','s-sk':'stack','s-nt':'notes','s-ph':'photos','s-jb':'experience','s-rc':'results','s-sv':'services','s-ct':'contact','s-tx':'home'};
const form=()=>{$('ed-f').innerHTML=
 S('s-me','Nom et accueil',F('Nom','name')+F('Métier (sur le badge)','role')+F('Dos du badge','badge')+F("Phrase d'accueil",'intro','area')+F('Email','email','email'))+
 S('s-in','Présentation rapide',L('meta','Info',[['Titre','title'],['Texte','text']],4))+
 S('s-pj','Projets',F('Titre de la section','labels.projects')+L('projects','Projet',[['Nom','name'],['Objet 3D','art','art'],['En une phrase','line','area'],['Pourquoi il existe','why','area'],['Le plus difficile','hard','area'],['Outils utilisés','stack'],['Lien (https://…)','link','url'],['Bouton du jeu Snake','play','check']],8))+
 S('s-ex','Étagère et petits projets',F('Titre','labels.shelf')+F('Texte','labels.shelfNote')+L('extras','Petit projet',[['Nom','name'],['Description','text','area'],['Statut','status'],['Lien (https://…)','link','url']],10))+
 S('s-sk','Outils (stack)',F('Titre','labels.stack2')+F('Texte','labels.stackNote','area')+L('stack','Couche',[['Nom','title'],['Petite phrase','tag'],['Outils, séparés par des virgules','tools','area'],['Utilisé dans','used']],8)+F('Phrases qui défilent, séparées par des virgules','labels.phrases','area'))+
 S('s-ab','À propos et photo',`<label>Votre photo<input type="file" id="ed-ph" data-ph="about.photo" accept="image/*"></label>${C.about.photo?'<button type="button" class="ed-b" data-a="nophoto">Retirer la photo</button>':''}`+F('Photo en noir et blanc','about.bw','check')+F('Texte sous la photo','about.caption')+F('Titre','about.title')+[0,1,2].map(i=>F('Qui je suis, ligne '+(i+1),'about.l1.'+i)).join('')+[0,1,2].map(i=>F('Mes traits, ligne '+(i+1),'about.l2.'+i)).join('')+F('Mot de la fin','about.end'))+
 S('s-nt','Mon parcours en bref',F('Citation','labels.quote','area')+L('notes','Bloc',[['Titre','title'],['Texte','text','area']],6))+
 S('s-ph','Mes photos',F('Titre','labels.photos')+L('photos','Photo',[['Image','photo','photo'],['Légende','text']],8))+
 S('s-jb','Expérience et études',F('Titre','labels.jobs')+L('jobs','Étape',[['Dates','date'],['Poste ou diplôme','title'],['Lieu','place'],['Ce que vous avez fait, une ligne par point','text','area']],8))+
 S('s-rc','Résultats et prix',F('Titre','labels.results')+F('Texte','labels.resultsNote','area')+L('receipts','Ticket',[['Résultat','title'],['Événement ou certificat','event'],['Année et organisateur','text'],['Projet réalisé','built']],12))+
 S('s-sv','Services',F('Titre','labels.services')+L('services','Service',[['Nom','title'],['Description','text','area'],['Preuve (projets)','proof']],6))+
 S('s-ct','Contact et réseaux',F('Grand titre','labels.contact','area')+F('Texte','labels.contactNote','area')+L('socials','Réseau',[['Réseau','name'],['Votre nom dessus','text'],['Lien (https://…)','link','url']],6))+
 S('s-tx','Menu, boutons et petits mots',[['Menu : projets','navP'],['Menu : outils','navS'],['Menu : à propos','navA'],['Menu : contact','navC'],['Bouton : voir mes projets','cta1'],['Bouton : démarrer un projet','cta2'],['Aide du badge','hint'],['Mot : pourquoi','why'],['Mot : difficulté','hard'],['Mot : outils','stack'],['Mot : utilisé dans','used'],['Mot : réalisé','built'],['Mot : preuve','proof'],['Bouton : ouvrir le projet','open'],['Bouton : jouer','play'],["Bouton : copier l'email",'copy'],['Après la copie','copied'],['Signature en bas','by'],['Lien : haut de page','top']].map(([l,k])=>F(l,'labels.'+k)).join(''))};
const put=(p,v)=>{const k=p.split('.'),z=k.pop();k.reduce((o,x)=>o[x],C)[z]=v};
const touch=p=>{const k=p.split('.')[0];if(k in C.samples)C.samples[k]=false;dirty=JSON.stringify(C)!==saved;sure=false;$('ed-x').textContent='Fermer';$('ed-s').disabled=!dirty;msg(dirty?'Aperçu en direct. Cliquez sur Enregistrer pour garder.':'');draw();fit();try{dirty?sessionStorage.setItem(KEY,JSON.stringify(C)):sessionStorage.removeItem(KEY)}catch{}};
const show=()=>{form();el.hidden=false;btn.hidden=true;$('ed-x').focus()};
btn.onclick=show;
$('ed-f').addEventListener('submit',e=>e.preventDefault());
$('ed-f').addEventListener('input',e=>{const p=e.target.dataset.p;if(!p)return;put(p,e.target.type==='checkbox'?e.target.checked:e.target.value);touch(p)});
$('ed-f').addEventListener('toggle',e=>{const k=e.target.id;if(!e.target.open)return open.delete(k);if(!open.has(k)){open.add(k);$(T[k]).scrollIntoView()}},true);
$('ed-f').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const {a,l}=b.dataset,i=+b.dataset.i;
 if(a==='nophoto'){const p=l||'about.photo';put(p,'');form();return touch(p)}
 const x=at(l);if(a==='del')x.splice(i,1);if(a==='up')x.splice(i-1,0,x.splice(i,1)[0]);
 if(a==='add')x.push(l==='projects'?{art:'tape',name:'Nouveau projet',line:'',why:'',hard:'',stack:'',link:''}:l==='extras'?{name:'Nouveau',text:'',status:'',link:''}:l==='socials'?{name:'Réseau',text:'',link:''}:l==='photos'?{text:'',photo:''}:{title:'Nouveau',text:''});form();touch(l)});
$('ed-f').addEventListener('change',async e=>{const pp=e.target.dataset.ph;if(!pp||!e.target.files[0])return;msg('Préparation de la photo…');
 try{const b=await createImageBitmap(e.target.files[0],{imageOrientation:'from-image'}),k=Math.min(1,1100/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);
  put(pp,c.toDataURL('image/jpeg',.82));if(pp==='about.photo'&&C.about.caption==='your photo goes here')C.about.caption='';form();touch(pp)}catch{msg('Cette image ne s’ouvre pas. Essayez un JPG ou un PNG.')}});
$('ed-x').onclick=()=>{if(busy)return;if(dirty&&!sure){sure=true;$('ed-x').textContent='Tout annuler ?';msg('Des changements ne sont pas enregistrés. Cliquez encore pour les abandonner.');return}
 if(dirty){Object.assign(C,JSON.parse(saved));dirty=false;sure=false;$('ed-x').textContent='Fermer';$('ed-s').disabled=true;try{sessionStorage.removeItem(KEY)}catch{}draw();fit()}msg('');el.hidden=true;btn.hidden=false;btn.focus()};
const HEAD='// Tous les textes du portfolio. Changez ce qui est entre guillemets, puis enregistrez (Ctrl+S).\n// Photos : mettez le fichier dans "images" et écrivez par exemple "images/moi.jpg".\n';
const done=t=>{saved=JSON.stringify(C);dirty=false;try{sessionStorage.removeItem(KEY)}catch{}$('ed-x').textContent='Fermer';msg(t)};
$('ed-s').onclick=async()=>{if(busy||!dirty)return;busy=true;$('ed-s').disabled=true;
 const text=HEAD+'window.CONTENT = '+JSON.stringify(C,null,2)+';\n';
 try{
  if(window.showSaveFilePicker){
   msg('Choisissez le fichier js/content.js de votre projet et acceptez de le remplacer.');
   const f=await showSaveFilePicker({suggestedName:'content.js',types:[{description:'JavaScript',accept:{'text/javascript':['.js']}}]}),w=await f.createWritable();await w.write(text);await w.close();done('Enregistré dans '+f.name+'.');
  }else{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/javascript'}));a.download='content.js';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);done('content.js est dans vos téléchargements. Mettez-le dans le dossier js à la place de l’ancien.');
  }
 }catch(e){$('ed-s').disabled=false;msg(e?.name==='AbortError'?'Rien n’a été enregistré.':"L'enregistrement n'a pas marché. Réessayez.")}
 busy=false};
try{const d=sessionStorage.getItem(KEY);if(d&&d!==saved){Object.assign(C,JSON.parse(d));draw();fit();show();dirty=true;$('ed-s').disabled=false;msg('Brouillon récupéré. Cliquez sur Enregistrer pour le garder.')}else if(d)sessionStorage.removeItem(KEY)}catch{}
})();
