// @ts-nocheck
/* Imperative engine for the folder: navigation, theme, stickers, journal, modal, GitHub heatmap, terminal.
   Ported 1:1 from the approved preview. All global listeners are tied to one AbortController. */
import { PAGES, EXP, SKILLS, NOTES, PROJECTS, MOCK } from './data';
import { Snd } from './sound';

export function initPortfolio(): () => void {
const ac = new AbortController();
const sig = ac.signal;
const listen = (t: any, ev: string, fn: any, o: any = {}) => t.addEventListener(ev, fn, { ...o, signal: sig });

const CONFIG = {
  portraitSrc: process.env.NEXT_PUBLIC_PORTRAIT_SRC || '/portrait.jpg',
  github: {
    username: process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'YOUR-USERNAME',
    url: process.env.NEXT_PUBLIC_GITHUB_USERNAME ? 'https://github.com/' + process.env.NEXT_PUBLIC_GITHUB_USERNAME : 'https://github.com/YOUR-USERNAME',
    dataUrl: process.env.NEXT_PUBLIC_GITHUB_USERNAME ? '/api/github' : ''
  },
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/YOUR-PROFILE',
  email: process.env.NEXT_PUBLIC_EMAIL || 'your.email@example.com'
};

/* ===== Helpers ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const isPh=u=>/YOUR|your\.email|example\.com/i.test(u||'');
function tapeHTML(c,t){return '<button type="button" class="taped '+c+'" aria-label="Name hidden. Press to try peeling the tape."><span aria-hidden="true">'+t+'</span></button>'}
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800)}
(function(){const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=i%2?42:50;pts.push((50+r*Math.cos(a)).toFixed(1)+'% '+(50+r*Math.sin(a)).toFixed(1)+'%')}document.documentElement.style.setProperty('--burst','polygon('+pts.join(',')+')')})();

const sndBtn=$('#sndBtn');
function syncSnd(){sndBtn.setAttribute('aria-pressed',String(Snd.on));sndBtn.title=Snd.on?'Sound on':'Sound off';sndBtn.setAttribute('aria-label',Snd.on?'Mute sound':'Turn sound on')}
sndBtn.addEventListener('click',()=>{Snd.toggle();syncSnd()});syncSnd();
listen(window,'pointerdown',()=>Snd.unlock(),{once:true});listen(window,'keydown',()=>Snd.unlock(),{once:true});

/* ===== Theme ===== */
const root=document.documentElement,mq=matchMedia('(prefers-color-scheme: light)');
function getPref(){try{return localStorage.getItem('sm-theme')||'system'}catch(e){return 'system'}}
let themeT:any;
function applyTheme(p,animate){
  if(animate&&!reduce){root.classList.add('theming');clearTimeout(themeT);themeT=setTimeout(()=>root.classList.remove('theming'),650)}
  const light=p==='light'||(p==='system'&&mq.matches);
  root.setAttribute('data-skin',light?'light':'dark');root.setAttribute('data-pref',p);
  $$('.theme button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===p)));
}
$$('.theme button').forEach(b=>b.addEventListener('click',()=>{try{localStorage.setItem('sm-theme',b.dataset.theme)}catch(e){}Snd.play('theme',b.dataset.theme);applyTheme(b.dataset.theme,true)}));
listen(mq,'change',()=>{if(getPref()==='system')applyTheme('system',true)});
applyTheme(getPref(),false);

/* ===== Stickers ===== */
const PAL=[['#FF7A66','#2b0d08'],['#FFD24D','#2a2005'],['#6FE0B0','#06261b'],['#7CC4FF','#06223a'],['#C4A7FF','#1d0f3d'],['#FF9CC8','#3a0a22'],['#FFA24A','#301500'],['#C3F25C','#1e2a05'],['#8fe9e5','#05272b'],['#8a3562','#ffffff']];
function stickerHTML(label,seed,cat,mini){
  const r=rng(seed*977+label.length*131+label.charCodeAt(0)*7);
  const pal=PAL[Math.floor(r()*PAL.length)];
  const shapes=label.length>13?['pill','rsq','tag']:label.length<=4?['round','hex','oct','burst','pill']:label.length<=8?['pill','rsq','tag','hex','oct','burst']:['pill','rsq','tag','hex'];
  const shape=shapes[Math.floor(r()*shapes.length)];
  const rot=(r()*10-5).toFixed(1),tx=(r()*6-3).toFixed(1),ty=(r()*6-3).toFixed(1);
  const fin=r()>.5?'gloss':'matte';
  const style=`--c:${pal[0]};--ci:${pal[1]};--rot0:${rot}deg;--tx:${tx}px;--ty:${ty}px`;
  const inner=`<span class="die"><span class="face">${esc(label)}<i class="peel"></i></span></span>`;
  if(mini)return `<span class="sticker mini s-${shape} ${fin}" style="${style}">${inner}</span>`;
  return `<button type="button" class="sticker s-${shape} ${fin}" aria-pressed="false" data-cat="${esc(cat)}" data-label="${esc(label)}" style="${style}">${inner}<i class="ring"></i></button>`;
}
/* Real screenshot when a project has one, otherwise the labelled illustration */
const NOPREV=`<svg viewBox="0 0 320 220" role="img" aria-label="No preview provided"><rect width="320" height="220" fill="#2a2a36"/><text x="160" y="116" text-anchor="middle" font-size="12" fill="#9a9aae" font-family="ui-monospace,Menlo,Consolas,monospace">NO PREVIEW YET</text></svg>`;
const preview=p=>p.img?`<img src="${esc(p.img)}" alt="${esc(p.imgAlt||p.name)}" loading="lazy" decoding="async">`:(MOCK[p.id]?MOCK[p.id]():NOPREV);
const previewKind=p=>p.img?'screenshot':MOCK[p.id]?'illustrative preview':'preview not provided';
function attachHTML(kind,cls){
  if(kind==='clip'||kind==='paper')return `<svg class="att att-clip paperclip" aria-hidden="true"><use href="#paperclip" width="100%" height="100%"/></svg>`;
  if(kind==='tape')return `<i class="att att-tape" aria-hidden="true"></i>`;
  if(kind==='binder')return `<svg class="att att-binder binderclip" aria-hidden="true"><use href="#binder" width="100%" height="100%"/></svg>`;
  if(kind==='corners')return `<i class="att att-corner c1" aria-hidden="true"></i><i class="att att-corner c2" aria-hidden="true"></i>`;
  return '';
}

/* ===== Render: experience ===== */
$('#timeline').innerHTML=EXP.map((e,i)=>`
  <article class="doc" style="--r:${e.r}deg" id="exp-${i}">
    ${e.clip==='tape'?'<i class="att-tape" aria-hidden="true"></i>':e.clip==='binder'?'<svg class="att att-binder binderclip" aria-hidden="true"><use href="#binder" width="100%" height="100%"/></svg>':'<svg class="att att-clip paperclip" aria-hidden="true"><use href="#paperclip" width="100%" height="100%"/></svg>'}
    <p class="mono when">${esc(e.when)}</p>
    <h4>${e.hid?tapeHTML('','Xxxxxxxx Xxxxxxxxxxx'):esc(e.co)}</h4>
    <p class="role-l">${esc(e.role)}</p>
    <p class="sum">${esc(e.sum)}</p>
    <button class="inspect" type="button" aria-expanded="false" aria-controls="exp-more-${i}"><span>Inspect details</span><span class="pl" aria-hidden="true"></span></button>
    <div class="more" id="exp-more-${i}"><div class="more-in"><ul>${e.pts.map(p=>`<li>${esc(p).replace('{{tape}}',tapeHTML('sm','Xxxxxxxx'))}</li>`).join('')}</ul></div></div>
  </article>`).join('');
$$('.inspect').forEach(b=>b.addEventListener('click',()=>{Snd.play('shuffle',1.2);const d=b.closest('.doc');const o=d.classList.toggle('open');b.setAttribute('aria-expanded',String(o))}));

/* ===== Render: skills ===== */
let sidx=0;
$('#notebook').innerHTML=SKILLS.map(([cat,items])=>`
  <div class="cat"><span class="cat-tab">${esc(cat)}</span><div class="stickers">${items.map(l=>stickerHTML(l,++sidx,cat,false)).join('')}</div></div>`).join('')+
  `<p class="readout" id="readout" aria-live="polite">&gt; press a sticker onto the page</p>`;
$('#notebook').addEventListener('click',e=>{
  const s=e.target.closest('.sticker');if(!s)return;
  s.classList.remove('pressing');void s.offsetWidth;s.classList.add('pressing');
  const on=!s.classList.contains('stuck');Snd.play(on?'stick':'peel');s.classList.toggle('stuck',on);s.setAttribute('aria-pressed',String(on));
  setTimeout(()=>s.classList.remove('pressing'),650);
  const note=NOTES[s.dataset.label]||'';
  $('#readout').textContent=on?`> ${s.dataset.label}: ${note}`:`> peeled: ${s.dataset.label}`;
  s.querySelectorAll('.tip').forEach(n=>n.remove());
  if(on&&note){const t=document.createElement('span');t.className='tip';t.setAttribute('aria-hidden','true');t.textContent=note;s.appendChild(t);setTimeout(()=>t.classList.add('out'),3200);setTimeout(()=>t.remove(),3600)}
});

/* ===== Render: projects ===== */
$('#journal').innerHTML=PROJECTS.map((p,i)=>`
  <article class="entry" style="--r:${p.r}deg;--nr:${p.nr}deg">
    <div class="photo-wrap ${p.frame}">
      ${attachHTML(p.att)}
      <button class="photo" type="button" data-open="${i}" aria-label="Open expanded journal entry for ${esc(p.name)}">
        <span class="frame">${preview(p)}</span>
        ${p.frame==='v-polaroid'?`<span class="pcap">${p.id} · ${previewKind(p)}</span>`:''}
      </button>
      ${p.frame!=='v-polaroid'?`<p class="mono photo-note">${p.id} · ${previewKind(p)}</p>`:''}
    </div>
    <div class="note">
      <p class="mono pid">${p.id}</p>
      <h3>${esc(p.name)}</h3>
      <p class="sub">${esc(p.sub)}</p>
      <p class="desc">${esc(p.desc)}</p>
      <div class="stack" aria-label="Technologies">${p.tech.map((t,k)=>stickerHTML(t,i*20+k+300,'',true)).join('')}</div>
      <p class="hand">${esc(p.hand)}</p>
      <span class="slot">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">Project link ↗</a>`:'Project link · not provided'}</span><button class="open-link" type="button" data-open="${i}">Open entry</button>
    </div>
  </article>`).join('');

/* ===== Modal ===== */
const modal=$('#modal'),msheet=$('#msheet');let lastFocus=null;
function openProject(i){
  const p=PROJECTS[i];Snd.play('lift');lastFocus=document.activeElement;
  msheet.innerHTML=`<button class="mclose" type="button" aria-label="Close entry"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div><div class="frame">${preview(p)}</div><p class="mono" style="margin:10px 0 0;color:var(--slip-dim)">${p.id} · ${p.img?'screenshot':'illustrative preview, not a screenshot'}</p></div>
    <div><p class="mono pid">${p.id}</p><h3 id="mTitle">${esc(p.name)}</h3><p style="margin:4px 0 10px;font-weight:600;color:var(--slip-dim)">${esc(p.sub)}</p><p style="margin:0 0 8px;font-size:.93rem">${esc(p.desc)}</p>
    <ul>${p.feats.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${p.extra?`<p style="margin:0 0 10px;font-size:.9rem"><b>${esc(p.extra)}</b></p>`:''}
    <div class="stack" style="display:flex;flex-wrap:wrap;gap:6px 4px;margin:12px 0">${p.tech.map((t,k)=>stickerHTML(t,i*20+k+300,'',true)).join('')}</div>
    <p class="hand">${esc(p.hand)}</p><span class="slot">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">Project link ↗</a>`:'Project link · not provided'}</span></div>`;
  modal.classList.add('show');modal.setAttribute('aria-hidden','false');$('#app').inert=true;
  $('.mclose',msheet).focus();$('.mclose',msheet).addEventListener('click',closeProject);
}
function closeProject(){Snd.play('drop');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');$('#app').inert=false;if(lastFocus&&lastFocus.focus)lastFocus.focus()}
modal.addEventListener('click',e=>{if(e.target===modal)closeProject()});
$('#journal').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openProject(+b.dataset.open)});
modal.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeProject();return}
  if(e.key==='Tab'){const f=$$('button,a[href]',msheet);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

/* ===== Links (placeholders handled honestly) ===== */
const LINKS={linkedin:CONFIG.linkedin,github:CONFIG.github.url,email:'mailto:'+CONFIG.email};
$$('[data-link]').forEach(a=>{
  const k=a.dataset.link,u=LINKS[k];a.setAttribute('href',u);
  const ph=isPh(u);a.classList.toggle('is-ph',ph);
  if(k==='email'){a.removeAttribute('target');a.removeAttribute('rel')}
  a.addEventListener('click',e=>{
    Snd.play('snap');if(a.classList.contains('link')){a.classList.remove('clicked');void a.offsetWidth;a.classList.add('clicked');setTimeout(()=>a.classList.remove('clicked'),600)}
    if(ph){e.preventDefault();toast('Placeholder link. Set your real '+(k==='github'?'GitHub':k==='email'?'email':'LinkedIn')+' value in .env.local.')}
  });
});
$$('[data-handle]').forEach(s=>{const k=s.dataset.handle;s.textContent=k==='email'?CONFIG.email:LINKS[k].replace(/^https?:\/\/(www\.)?/,'')});
$('#ghUser').textContent=CONFIG.github.username;
if(CONFIG.portraitSrc){$('#portraitBox').innerHTML=`<img src="${esc(CONFIG.portraitSrc)}" alt="Portrait of Srijata Moitra">`}

/* ===== GitHub heatmap ===== */
const GH={year:new Date().getFullYear(),status:'unavailable',map:null as any,sample:false};
const NOW=new Date();
function daysFor(y){const s=new Date(Date.UTC(y,0,1)),e=new Date(Date.UTC(y,11,31));const f=new Date(s);f.setUTCDate(f.getUTCDate()-f.getUTCDay());const out=[];for(let d=new Date(f);d<=e;d.setUTCDate(d.getUTCDate()+1))out.push(new Date(d));return out}
function iso(d){return d.toISOString().slice(0,10)}
function levelFor(count,q){if(!count)return 0;return count<=q[0]?1:count<=q[1]?2:count<=q[2]?3:4}
function renderHeat(){
  const y=GH.year,days=daysFor(y),rs=rng(y*31+7);
  let vals=null,q=[1,2,3];
  if(GH.status==='ready'&&GH.map){const nz=Object.values(GH.map).filter(Boolean).sort((a,b)=>a-b);if(nz.length)q=[nz[Math.floor(nz.length*.25)],nz[Math.floor(nz.length*.5)],nz[Math.floor(nz.length*.75)]]}
  const cells=days.map((d,i)=>{
    const inY=d.getUTCFullYear()===y,fut=d>NOW;
    let lvl=0;
    if(inY&&GH.status==='ready'&&GH.map)lvl=levelFor(GH.map[iso(d)]||0,q);
    else if(inY&&GH.sample&&!fut){const wk=d.getUTCDay()%6===0;const v=Math.pow(rs(),2.1)*(wk?2.2:5);lvl=Math.min(4,Math.floor(v))}
    const t=!inY?'':GH.status==='ready'&&GH.map?`${iso(d)}: ${GH.map[iso(d)]||0} contributions`:`${iso(d)}: no data connected`;
    return `<i class="cell${inY?'':' pad0'}${fut?' future':''}${lvl?' l'+lvl:''}"${t?` title="${t}"`:''}></i>`;
  });
  const weeks=Math.ceil(days.length/7);
  let months='';const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  for(let w=0;w<weeks;w++){for(let k=0;k<7;k++){const d=days[w*7+k];if(d&&d.getUTCFullYear()===y&&d.getUTCDate()===1){months+=`<span style="left:${w*14}px">${MN[d.getUTCMonth()]}</span>`;break}}}
  $('#heat').innerHTML=`<div class="months" style="width:${weeks*14}px">${months}</div><div class="days"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div><div class="grid">${cells.join('')}</div>`;
  $('#device').classList.toggle('sample-on',GH.sample);
  const st=$('#stStatus');
  if(GH.status==='ready'&&GH.map){const vs=Object.values(GH.map);$('#stTotal').textContent=vs.reduce((a,b)=>a+b,0);$('#stActive').textContent=vs.filter(Boolean).length;st.className='status ok';st.innerHTML='<i></i>Live';$('#ghNote').textContent='Contribution data loaded for '+y+'.'}
  else if(GH.status==='loading'){$('#stTotal').textContent='…';$('#stActive').textContent='…';st.className='status load';st.innerHTML='<i></i>Loading';$('#ghNote').textContent='Fetching contribution calendar…'}
  else{$('#stTotal').textContent='—';$('#stActive').textContent='—';st.className='status bad';st.innerHTML='<i></i>Unavailable';$('#ghNote').textContent=CONFIG.github.dataUrl?'Could not load contribution data. Try again or open the profile on GitHub.':'Live data is not connected yet. Set NEXT_PUBLIC_GITHUB_USERNAME and GITHUB_TOKEN to show real numbers. Until then no numbers are shown.'}
  $('#ghYearTxt').textContent=y;
}
async function loadGH(){
  GH.status='loading';GH.map=null;renderHeat();
  if(!CONFIG.github.dataUrl){GH.status='unavailable';renderHeat();return}
  try{
    const r=await fetch(CONFIG.github.dataUrl+(CONFIG.github.dataUrl.includes('?')?'&':'?')+'year='+GH.year);
    if(!r.ok)throw new Error('bad');const j=await r.json();const m={};(j.contributions||[]).forEach(c=>{m[c.date]=c.count});
    GH.map=m;GH.status='ready';
  }catch(e){GH.status='unavailable';GH.map=null}
  renderHeat();
}
(function(){const cy=NOW.getFullYear();const bar=$('#yearBar');bar.innerHTML=[cy,cy-1,cy-2,cy-3].map(y=>`<button type="button" class="chip" data-year="${y}" aria-pressed="${y===GH.year}">${y}</button>`).join('');
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-year]');if(!b)return;Snd.play('tick');GH.year=+b.dataset.year;$$('[data-year]',bar).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));loadGH()})})();
$('#ghRetry').addEventListener('click',()=>{Snd.play('tick');loadGH()});
$('#ghSample').addEventListener('click',e=>{Snd.play('tick');GH.sample=!GH.sample;e.currentTarget.setAttribute('aria-pressed',String(GH.sample));renderHeat()});
loadGH();
requestAnimationFrame(()=>{const hs=$('#heatScroll');hs.scrollLeft=hs.scrollWidth});

/* ===== Navigation ===== */
const sheets=$$('.sheet'),folder=$('#folder');let cur=0,booted=false;
const SHORT=['Cover','Skills','Projects','GitHub','Contact','Back'];
$('#bookmarks').innerHTML=PAGES.map((p,i)=>`<li style="--i:${i}"><button type="button" class="bm" data-go="${i}" aria-label="Page ${i+1}: ${esc(p.t)}" title="${esc(p.t)}"><span class="n">0${i+1}</span><span class="t">${SHORT[i]}</span></button></li>`).join('');
function paint(prev){
  const fwd=cur>prev;
  sheets.forEach((s,i)=>{
    const was=i<prev,now=i<cur;let d=0;
    if(!reduce&&booted&&was!==now){d=fwd?(i-prev)*.09:(prev-1-i)*.09}
    s.style.setProperty('--d',d+'s');
    s.classList.toggle('is-turned',i<cur);s.classList.toggle('is-current',i===cur);s.classList.toggle('is-up',i>cur);
    s.inert=i!==cur;s.setAttribute('aria-hidden',String(i!==cur));
  });
  closeTerm();const body=sheets[cur].querySelector('.sheet-body');if(body)body.scrollTop=0;
  $('#count').textContent=`0${cur+1} / 0${PAGES.length}`;$('#pname').textContent=PAGES[cur].t;
  $('#prevBtn').disabled=cur===0;$('#nextBtn').disabled=cur===PAGES.length-1;
  $$('.bm').forEach((b,i)=>{if(i===cur)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('#live').textContent=`Page ${cur+1} of ${PAGES.length}: ${PAGES[cur].t}`;
}
function go(n,fromHash){
  n=Math.max(0,Math.min(PAGES.length-1,n));
  if(booted&&n===cur)return;
  const prev=cur;cur=n;paint(prev);if(booted)sfxTurn(prev,cur);
  if(!fromHash&&booted){history.replaceState(null,'','#'+PAGES[cur].id)}
}
listen(document,'click',e=>{const g=e.target.closest('[data-go]');if(g&&!g.closest('#modal')){go(+g.dataset.go);if(g.classList.contains('bm'))Snd.play('snap')}});
$('#prevBtn').addEventListener('click',()=>go(cur-1));$('#nextBtn').addEventListener('click',()=>go(cur+1));

listen(document,'keydown',e=>{
  if(modal.classList.contains('show'))return;
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||''))return;
  if(e.key==='ArrowRight')go(cur+1);else if(e.key==='ArrowLeft')go(cur-1);
  else if(/^[1-6]$/.test(e.key))go(+e.key-1);
});
let sx=0,sy=0,sw=false;
folder.addEventListener('touchstart',e=>{sw=!e.target.closest('[data-noswipe]');sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
folder.addEventListener('touchend',e=>{if(!sw)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)go(cur+(dx<0?1:-1))},{passive:true});
function hashIdx(){const h=location.hash.slice(1);const i=PAGES.findIndex(p=>p.id===h);return i<0?0:i}
listen(window,'hashchange',()=>go(hashIdx(),true));

/* Acrylic glare follows the pointer (fine pointers only) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  folder.addEventListener('pointermove',e=>{const r=folder.getBoundingClientRect();const x=((e.clientX-r.left)/r.width*100).toFixed(1)+'%',y=((e.clientY-r.top)/r.height*100).toFixed(1)+'%';$$('.acrylic').forEach(s=>{s.style.setProperty('--gx',x);s.style.setProperty('--gy',y)})},{passive:true});
}

/* ===== Sound routing ===== */
function sfxTurn(prev,cur){
  const last=PAGES.length-1,lo=Math.min(prev,cur),hi=Math.max(prev,cur);
  const paper=Math.max(0,hi-Math.max(lo,1));let t=0;
  if(prev===0){Snd.play('openFolder',null,t);t+=.35}else if(prev===last){Snd.play('flexSoft',null,t);t+=.2}
  if(paper>0){Snd.play('turnPaper',paper,t);t+=.3+paper*.1}
  if(cur===0||cur===last)Snd.play('closeFolder',null,t);
}
/* Paper plane on the last page */
$('#plane').addEventListener('click',e=>{const b=e.currentTarget;b.classList.remove('fly');void b.offsetWidth;b.classList.add('fly');Snd.play('lift');Snd.play('drop',null,1.2);setTimeout(()=>b.classList.remove('fly'),1800)});
/* Clips: tick and wiggle */
function wiggle(el){el.classList.remove('wig');void el.getBoundingClientRect();el.classList.add('wig')}
listen(document,'click',e=>{const c=e.target.closest('svg.paperclip,svg.binderclip');if(c){Snd.play('clip');wiggle(c)}});
/* Taped employer names stay private */
listen(document,'click',e=>{const t=e.target.closest('.taped');if(!t)return;t.classList.remove('tug');void t.offsetWidth;t.classList.add('tug');Snd.play('peel');Snd.play('stick',null,.28);toast('Nice try. That name stays private.')});

/* ===== Secret terminal on the cover ===== */
const termEl=$('#tpanel'),termOut=$('#termOut'),termIn=$('#termIn'),termBtn=$('#termBtn');
let tHist=[],tPos=0;
function tprint(lines,cls){lines.forEach((l,i)=>setTimeout(()=>{const p=document.createElement('p');p.className='tl '+(cls||'');p.textContent=l;termOut.appendChild(p);termOut.scrollTop=termOut.scrollHeight;if(i===0)Snd.play('blip')},i*70))}
function openTerm(){termEl.classList.add('open');termBtn.setAttribute('aria-expanded','true');Snd.play('tick');if(!termOut.children.length)tprint(['welcome. nothing here is classified.','type "help" for commands.']);setTimeout(()=>termIn.focus(),60)}
function closeTerm(){if(!termEl.classList.contains('open'))return;termEl.classList.remove('open');termBtn.setAttribute('aria-expanded','false');Snd.play('tick')}
const CMDS={
  whoami:()=>['Srijata Moitra','Computer Science Engineer','Builder of things that work.'],
  passion:()=>['software + systems + applied AI'],
  status:()=>['always_building.exe'],
  stack:()=>SKILLS.map(([c,a])=>c+': '+a.slice(0,4).join(', ')+(a.length>4?', ...':'')),
  help:()=>{termEl.classList.remove('flash');void termEl.offsetWidth;termEl.classList.add('flash');return['commands:','  whoami   who is behind this file','  passion  what drives the work','  status   current state','  stack    a peek at the sticker page','  clear    wipe the screen','  exit     close the terminal','','psst: one command is not listed.','hint: it holds papers together.']},
  paperclip:()=>{$$('svg.paperclip').forEach(wiggle);Snd.play('clip');return['*tick*','clip secured. nothing in this file will slip.']},
  'sudo hire srijata':()=>['[sudo] permission denied.','try the contact page instead (page 05).']
};
function runCmd(v){
  const raw=v.trim();if(!raw)return;
  tHist.push(raw);tPos=tHist.length;
  const c=raw.toLowerCase().replace(/\s+/g,' ');
  tprint(['> '+raw],'cmd');
  if(c==='clear'){setTimeout(()=>{termOut.innerHTML=''},60);return}
  if(c==='exit'){setTimeout(closeTerm,200);return}
  if(CMDS[c]){tprint(CMDS[c]())}else tprint(['command not found: '+c,'try "help".'],'err');
}
termBtn.addEventListener('click',()=>termEl.classList.contains('open')?closeTerm():openTerm());
$('#termX').addEventListener('click',()=>{closeTerm();termBtn.focus()});
termIn.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.key==='Enter'){runCmd(termIn.value);termIn.value='';return}
  if(e.key==='Escape'){closeTerm();termBtn.focus();return}
  if(e.key==='ArrowUp'){e.preventDefault();if(tPos>0){tPos--;termIn.value=tHist[tPos]}return}
  if(e.key==='ArrowDown'){e.preventDefault();if(tPos<tHist.length-1){tPos++;termIn.value=tHist[tPos]}else{tPos=tHist.length;termIn.value=''}return}
  if(e.key.length===1)Snd.play('key');
});


/* Boot */
cur=hashIdx();paint(cur);booted=true;
requestAnimationFrame(()=>requestAnimationFrame(()=>folder.classList.add('ready')));

return () => { ac.abort(); Snd.close(); };
}