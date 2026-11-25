//@@SYM
const SYM={
display:['স্ক্রিন ফেটে গেছে বা ভেঙে গেছে','স্ক্রিনে লাইন, কালো দাগ বা ঝিলমিল','ল্যাপটপ চলে কিন্তু ডিসপ্লে আসে না','আলো খুব কম, ছবি অন্ধকার দেখায়'],
keyboard:['কিছু কী কাজ করে না','কী নিজে নিজে চাপ পড়ে বা টাইপ ভুল আসে','কিবোর্ডে পানি/চা পড়েছিল','কী-ক্যাপ উঠে গেছে বা ভেঙে গেছে'],
battery:['চার্জ খুব দ্রুত শেষ হয়ে যায়','চার্জার খুললেই ল্যাপটপ বন্ধ হয়ে যায়','ব্যাটারি ফুলে টাচপ্যাড/বডি উঁচু হয়ে গেছে','“Plugged in, not charging” দেখায়'],
'charger':['চার্জার লাগালে চার্জ হয় না','চার্জার খুব গরম হয়','কেবল কেটে গেছে বা পিন ঢিলা','আসল চার্জার হারিয়ে গেছে'],
motherboard:['ল্যাপটপ একদম চালু হয় না (ডেড)','পাওয়ার লাইট জ্বলে কিন্তু ডিসপ্লে আসে না','পানি পড়ে নষ্ট হয়ে গেছে','বারবার রিস্টার্ট বা হ্যাং হয়'],
'hinges':['ডালা খুলতে-বন্ধ করতে কটকট শব্দ','হিঞ্জ ভেঙে গেছে, স্ক্রিন ঢিলা','বডির কোণা ফেটে যাচ্ছে'],
'top-cover':['ডালার পেছনের কভার ফেটে গেছে','কভারে দাগ বা রং উঠে গেছে','হিঞ্জের জায়গা ভেঙে গেছে'],
'bottom-base':['নিচের কভার ভাঙা বা স্ক্রু হোল ফেটে গেছে','রাবার ফিট হারিয়ে গেছে','কভার ঠিকমতো বসে না'],
palmrest:['কিবোর্ডের পাশের বডি ফেটে গেছে','পামরেস্টে দাগ, রং উঠে গেছে','হিঞ্জের জায়গা ভেঙে গেছে'],
touchpad:['টাচপ্যাড কাজ করে না','ক্লিক আটকে থাকে বা কাজ করে না','কার্সার নিজে নিজে নড়ে'],
'cooling-fan':['ল্যাপটপ অনেক গরম হয়','ফ্যানে জোরে শব্দ হয়','গরম হয়ে নিজে নিজে বন্ধ হয়ে যায়','গেম/কাজের সময় খুব স্লো হয়ে যায়'],
'dc-jack':['চার্জার নাড়ালে চার্জ আসে-যায়','চার্জিং পোর্ট ঢিলা বা ভেঙে গেছে','চার্জ লাইট জ্বলে না'],
ioboard:['USB পোর্ট কাজ করে না','হেডফোন জ্যাক কাজ করে না','কার্ড রিডার কাজ করে না'],
'wifi-card':['ওয়াইফাই খুঁজে পায় না','ইন্টারনেট বারবার কেটে যায়','ব্লুটুথ কাজ করে না'],
webcam:['ক্যামেরা চালু হয় না','ভিডিও কলে ছবি ঝাপসা আসে','“No camera found” দেখায়'],
speaker:['শব্দ খুব কম বা ফাটা ফাটা','একপাশের স্পিকারে শব্দ নেই','কোনো শব্দই আসে না'],
lcdcable:['ডালা নাড়ালে ডিসপ্লে ঝিলমিল করে','স্ক্রিনে লাইন আসে-যায়','কিছুক্ষণ পর ডিসপ্লে চলে যায়'],
bezel:['স্ক্রিনের চারপাশের ফ্রেম ভেঙে গেছে','বেজেল ঢিলা হয়ে উঠে আসছে']
};
//@@HL
const HL={screen:[150,90],kbd:[150,190],battery:[150,90],chip:[150,90],fan:[150,90],hinge:[78,163],frame:[150,90],tray:[150,213],port:[10,195],wifi:[150,90],cam:[150,27],spk:[52,212],flex:[150,150],plug:[150,90],ram:[150,90],ssd:[150,90]};
function phoneSVG(p){
  const k=p.k,t=p.i,R='#ea580c';
  const xray=['battery','motherboard','fan','wifi','ioboard','bottom-base'].includes(k);
  let [x,y]=HL[t]||[150,90];
  if(k==='top-cover'||k==='bezel'){x=150;y=90}
  let scr=`<rect x="48" y="30" width="204" height="120" rx="4" fill="url(#lgS)"/><path d="M48 120 L150 30 L210 30 L80 150 L48 150Z" fill="#fff" opacity=".07"/>`;
  if(xray){scr=`<rect x="48" y="30" width="204" height="120" rx="4" fill="#dde5f3"/>
   <rect x="60" y="40" width="110" height="46" rx="5" fill="${k==='battery'?'#1d4ed8':'#94a3b8'}" ${k==='battery'?`stroke="${R}" stroke-width="3"`:''}/><text x="115" y="68" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="13" fill="#fff">BATTERY</text>
   <rect x="60" y="94" width="120" height="48" rx="5" fill="${k==='motherboard'?'#2e7d5b':'#7c9a8c'}" ${k==='motherboard'?`stroke="${R}" stroke-width="3"`:''}/><rect x="110" y="104" width="26" height="26" rx="3" fill="#14213d"/>
   <circle cx="215" cy="70" r="26" fill="${k==='cooling-fan'?'#334155':'#64748b'}" ${k==='cooling-fan'?`stroke="${R}" stroke-width="3"`:''}/><path d="M215 70 l0 -20 a10 10 0 0 1 10 10z M215 70 l18 8 a10 10 0 0 1-12 6z M215 70 l-18 8 a10 10 0 0 1 2-14z" fill="#cbd5e1"/>
   <rect x="190" y="110" width="44" height="18" rx="3" fill="${k==='wifi-card'?'#475569':'#94a3b8'}" ${k==='wifi-card'?`stroke="${R}" stroke-width="3"`:''}/><rect x="238" y="96" width="10" height="44" rx="2" fill="${k==='ioboard'?'#475569':'#94a3b8'}" ${k==='ioboard'?`stroke="${R}" stroke-width="3"`:''}/>
   ${k==='bottom-base'?`<rect x="50" y="32" width="200" height="116" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`:''}`;
   [x,y]={battery:[115,63],motherboard:[123,117],'cooling-fan':[215,70],'wifi-card':[212,119],ioboard:[243,118],'bottom-base':[150,90]}[k];}
  let extra='';
  if(k==='display')extra=`<rect x="48" y="30" width="204" height="120" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`;
  if(k==='bezel')extra=`<rect x="40" y="22" width="220" height="136" rx="8" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/><rect x="48" y="30" width="204" height="120" rx="4" fill="none" stroke="#fff" stroke-width="1" opacity=".3"/>`;
  if(k==='top-cover')extra=`<rect x="36" y="18" width="228" height="144" rx="10" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="10 7"/>`;
  if(k==='keyboard')extra=`<rect x="44" y="171" width="212" height="34" rx="4" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="8 6"/>`;
  if(k==='touchpad')extra=`<rect x="120" y="207" width="60" height="14" rx="3" fill="none" stroke="${R}" stroke-width="3"/>`;
  if(k==='palmrest')extra=`<path d="M22 168 L278 168 L296 226 L4 226Z" fill="none" stroke="${R}" stroke-width="3.5" stroke-dasharray="9 7"/>`;
  if(k==='hinges')extra=`<rect x="64" y="157" width="28" height="12" rx="4" fill="${R}"/><rect x="208" y="157" width="28" height="12" rx="4" fill="${R}"/>`;
  if(k==='speaker')extra=`<g fill="${R}">${[0,1,2,3].map(i=>`<circle cx="${40+i*7}" cy="212" r="2"/><circle cx="${240+i*7}" cy="212" r="2"/>`).join('')}</g>`;
  if(k==='dc-jack')extra=`<rect x="2" y="190" width="12" height="9" rx="2" fill="${R}"/>`;
  if(k==='lcdcable'){extra=`<path d="M150 150 L150 165" stroke="${R}" stroke-width="5"/>`;y=157}
  if(k==='charger')extra=`<g transform="translate(232 208)"><rect width="56" height="30" rx="6" fill="#1f2937" stroke="${R}" stroke-width="3"/><path d="M0 15 C-30 15 -40 -5 -60 -15" stroke="#1f2937" stroke-width="4" fill="none"/></g>`;
  const keys=[];for(let r=0;r<4;r++)for(let c=0;c<14;c++)keys.push(`<rect x="${50+c*14.3}" y="${174+r*7.6}" width="12" height="5.6" rx="1.2" fill="#334155"/>`);
  return `<svg class="ph" viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="lgS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset=".55" stop-color="#1d4ed8"/><stop offset="1" stop-color="#0b1f5c"/></linearGradient></defs>
  <ellipse cx="150" cy="238" rx="140" ry="8" fill="#000" opacity=".12"/>
  <rect x="40" y="22" width="220" height="136" rx="8" fill="#1e293b"/>
  ${scr}<circle cx="150" cy="26" r="2.4" fill="#475569"/>
  <path d="M22 160 L278 160 L298 228 L2 228Z" fill="#cbd5e1"/><path d="M22 160 L278 160 L280 166 L20 166Z" fill="#94a3b8"/>
  ${keys.join('')}<rect x="120" y="207" width="60" height="14" rx="3" fill="#b6c2d1"/>
  ${extra}
  <circle class="pl" cx="${x}" cy="${y}" r="14" fill="none" stroke="${R}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="${R}"/>
  </svg>`;
}
//@@MODELART
const MCOL=[['#1f2937','#4b5563'],['#1e3a8a','#3b82f6'],['#334155','#94a3b8'],['#c0c7d1','#f1f5f9'],['#0f172a','#334155'],['#7c2d12','#c2410c'],['#115e59','#2dd4bf'],['#4c1d95','#8b5cf6'],['#9f1239','#fb7185'],['#3f3f46','#a1a1aa']];
function modelArt(m){
  const s=h(m.slug),ci=s%MCOL.length,[c1,c2]=MCOL[ci],gid='la'+ci,light=ci===3;
  return `<svg viewBox="0 0 100 70" role="img" aria-label="${esc(m.full)}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient><linearGradient id="lsc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#0b1f5c"/></linearGradient></defs>
  <rect x="11" y="3" width="78" height="50" rx="4" fill="url(#${gid})"/><rect x="15" y="7" width="70" height="42" rx="2" fill="url(#lsc)"/><path d="M15 40 L52 7 L70 7 L33 49 L15 49Z" fill="#fff" opacity=".08"/>
  <text x="50" y="31" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="8" fill="#fff" opacity=".9">${esc(m.brand.toUpperCase())}</text>
  <path d="M3 54 L97 54 L100 62 Q100 64 98 64 L2 64 Q0 64 0 62Z" fill="${light?'#cbd5e1':'url(#'+gid+')'}"/><rect x="42" y="54" width="16" height="2.5" rx="1" fill="rgba(0,0,0,.25)"/></svg>`;
}
//@@UNIV
function univAll(){const out=[];UNIV.forEach(g=>g.items.forEach(([n,pn,pu])=>{const sl=slug(n);out.push({g:g.g,i:g.i,name:n,slug:sl,new:pn,used:pu})}));return out}
const UNIV_ITEMS=univAll();
function univOffers(u){const o=[{id:'univ-'+u.slug+'|u|no',c:COND[0],price:u.new,mrp:Math.round(u.new*1.15/10)*10,stock:3+(h(u.slug)%9),seller:SELLERS[h(u.slug)%SELLERS.length],grade:''}];
  if(u.used)o.push({id:'univ-'+u.slug+'|u|us',c:COND[2],price:u.used,mrp:Math.round(u.used*1.15/10)*10,stock:1+(h(u.slug+'u')%5),seller:SELLERS[(h(u.slug)>>>3)%SELLERS.length],grade:'A'});
  return o.map(applyOV)}
function viewUniv(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › ইউনিভার্সাল পার্টস</div><h1>ইউনিভার্সাল পার্টস: স্পেক দেখে কিনুন</h1><p>RAM, SSD, HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ড অনেক মডেলে একই লাগে। আপনার ল্যাপটপের স্পেক মিলিয়ে কিনুন। নিশ্চিত না হলে WhatsApp করুন: 01974585757</p></div></div>
  <div class="wrap">${UNIV.map(g=>`<section style="padding:22px 0 0"><div class="sh"><div><h2>${esc(g.g)}</h2></div></div><div class="pgrid" style="margin-top:0">${UNIV_ITEMS.filter(u=>u.g===g.g).map(u=>`<div class="pcard"><div class="hd"><span class="ib">${icon(u.i)}</span><div style="flex:1"><b>${esc(u.name)}</b><small>${esc(u.g)} · সব সামঞ্জস্যপূর্ণ ল্যাপটপে</small></div></div>${univOffers(u).map(o=>`<div class="orow"><div class="l"><span><span class="tag ${o.c.cls}">${o.c.bn}${o.grade?' · গ্রেড '+o.grade:''}</span></span><span class="meta">🛡 ${o.c.w}</span></div><div class="r"><span class="pr"><s>${tk(o.mrp)}</s>${tk(o.price)}</span>${o.stock?`<button class="btn sm" data-addun="${o.id}">কার্টে যোগ</button>`:'<span class="stock no">স্টক আউট</span>'}</div></div>`).join('')}<div class="orow"><a class="btn wa sm" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, '+u.name+' কিনতে চাই। আমার ল্যাপটপের মডেল: ')}">💬 মিলিয়ে নিতে WhatsApp</a></div></div>`).join('')}</div></section>`).join('')}
  <div class="panel" style="margin:26px 0 10px"><h3 style="margin:0 0 4px">কোন RAM/SSD লাগবে বুঝতে পারছেন না?</h3><p style="margin:0;color:var(--mut)">ল্যাপটপের মডেল বা নিচের স্টিকারের ছবি WhatsApp করুন (01974585757), আমরা সঠিকটা বলে দেব।</p></div></div>`;
}
function findUnivOffer(id){const sl=id.split('|')[0].slice(5);const u=UNIV_ITEMS.find(x=>x.slug===sl);if(!u)return null;const o=univOffers(u).find(x=>x.id===id);return o&&{o,u}}
/* part numbers saved by admin (overrides.pn) */
function pnFor(m,p){const set=new Set();for(const c of COND){const v=OV[m.slug+'|'+p.k+'|'+c.k];if(v&&v.pn)String(v.pn).split(/[,;\/]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>set.add(x))}return [...set]}
function searchPN(q){const n=q.toLowerCase().replace(/[\s-]/g,'');if(n.length<3)return [];const hits=[];const seen=new Set();
  for(const [id,v] of Object.entries(OV)){if(!v.pn)continue;if(String(v.pn).toLowerCase().replace(/[\s-]/g,'').includes(n)){const [ms,pk]=id.split('|');const k=ms+'|'+pk;if(seen.has(k)||!BY[ms]||!PBY[pk])continue;seen.add(k);hits.push([BY[ms],PBY[pk]])}}return hits}
/* ---- old-site compatibility: resolve old model slugs (e.g. lenovo-thinkpad-t-t480 → lenovo-thinkpad-t480) ---- */
function resolveSlug(old){if(BY[old])return old;const tk=old.split('-').filter(t=>t.length>1||/\d/.test(t));if(tk.length<2)return null;
  let best=null,bs=1e9;for(const m of MODELS){const mt=m.slug.split('-');if(!tk.every(t=>mt.includes(t)))continue;const extra=mt.length-tk.length;if(extra<bs){bs=extra;best=m.slug}}return best}
/* ---- model finder: brand → series → model ---- */
function seriesOf(m){const w=m.name.split(' ');if(/^\d/.test(w[0]))return 'সাধারণ সিরিজ';if(['Galaxy','Surface','MateBook','MagicBook','Gram'].includes(w[0]))return w.slice(0,2).join(' ').replace(/\(.*$/,'').trim();return w[0]}
function viewFinder(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › মডেল ফাইন্ডার</div><h1>আপনার ল্যাপটপ খুঁজে নিন</h1><p>ব্র্যান্ড → সিরিজ → মডেল বেছে নিন, তারপর দরকারি পার্টস। মডেল জানা না থাকলে ল্যাপটপের নিচের স্টিকারের ছবি WhatsApp করুন: 01974585757</p></div></div>
  <div class="wrap"><div class="finder"><div><h3>১. ব্র্যান্ড</h3><div id="fb1" class="flist">${BRANDS.map(b=>`<button data-fb="${esc(b.name)}">${brandMark(b,'width:30px;height:30px;font-size:11px;display:inline-grid;margin:0')} ${esc(b.name)} <small>${bn(b.models.length)}</small></button>`).join('')}</div></div>
  <div><h3>২. সিরিজ</h3><div id="fb2" class="flist"><p class="amut">আগে ব্র্যান্ড বাছুন</p></div></div><div><h3>৩. মডেল</h3><div id="fb3" class="flist"><p class="amut">আগে সিরিজ বাছুন</p></div></div></div>
  ${labelCard()}</div>`;
  let brand=null;
  $('#fb1').onclick=e=>{const b=e.target.closest('[data-fb]');if(!b)return;brand=BRANDS.find(x=>x.name===b.dataset.fb);$('#fb1').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    const ser={};brand.models.forEach(m=>{const s=seriesOf(m);ser[s]=(ser[s]||0)+1});
    $('#fb2').innerHTML=Object.entries(ser).sort((a,c)=>c[1]-a[1]).map(([s,n])=>`<button data-fs="${esc(s)}">${esc(s)} <small>${bn(n)}</small></button>`).join('');$('#fb3').innerHTML='<p class="amut">সিরিজ বাছুন</p>';if(innerWidth<800)$('#fb2').scrollIntoView({behavior:'smooth'})};
  $('#fb2').onclick=e=>{const b=e.target.closest('[data-fs]');if(!b)return;$('#fb2').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    $('#fb3').innerHTML=brand.models.filter(m=>seriesOf(m)===b.dataset.fs).sort((a,c)=>a.name.localeCompare(c.name,'en',{numeric:true})).map(m=>`<a href="#model-${m.slug}">${esc(m.name)}</a>`).join('');fixLinks($('#fb3'));if(innerWidth<800)$('#fb3').scrollIntoView({behavior:'smooth'})};
}
function labelCard(){return `<div class="labelcard"><div><h2>🏷 লেবেল মিলিয়ে নিন: ভুল পার্টস কেনার ঝুঁকি নেই</h2><p>পুরনো ব্যাটারি/চার্জার/পার্টসের গায়ের লেবেল অথবা ল্যাপটপের নিচের স্টিকারের একটা ছবি তুলে WhatsApp করুন। আমরা পার্ট নম্বর মিলিয়ে সঠিক পার্টস আর দাম জানিয়ে দেব।</p></div><a class="btn wa" target="_blank" rel="noopener" href="${waLink('আসসালামু আলাইকুম, আমার পার্টসের লেবেলের ছবি পাঠাচ্ছি। মিলিয়ে দাম জানাবেন।')}">📷 লেবেলের ছবি পাঠান: 01974585757</a></div>`}
function viewRequest(){
  app.innerHTML=`<div class="phead"><div class="wrap"><div class="crumb"><a href="#">হোম</a> › পার্টস রিকোয়েস্ট</div><h1>যে পার্টস খুঁজছেন তা জানান</h1><p>সাইটে না পেলেও চিন্তা নেই। রিকোয়েস্ট দিন, স্টক জোগাড় করে আমরা কল/SMS দেব।</p></div></div>
  <section><div class="wrap">${labelCard()}<div class="panel" style="margin-top:16px"><h3 style="margin:0 0 12px">রিকোয়েস্ট ফর্ম</h3>${reqForm('','battery')}</div></div></section>`;
}
