/* FXTALX Minecraft clients section. Data lives in clients.js. */
(()=>{
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const G=window.FXTALX_MC_GROUPS||[],C=(window.FXTALX_CLIENTS||[]).filter(c=>!c.hidden),D=window.FXTALX_MC_DEFAULTS||{},DL=window.FXTALX_DOWNLOADS||{};
 const get=(c,k)=>(c[k]&&(!Array.isArray(c[k])||c[k].length))?c[k]:D[k];
 const groupOf=c=>G.find(g=>g.id===c.group)||{name:''};
 const initials=n=>n.replace(/client|mod/ig,'').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'MC';
 const hex=v=>/^#[0-9a-f]{3,8}$/i.test(v||'')?v:'';
 const icon=(c,cls='')=>{const col=hex(c.color);if(c.logo)return `<span class="mc-icon has-logo ${cls}"><img src="${esc(c.logo)}" alt="${esc(c.name)} logo"></span>`;return `<span class="mc-icon ${cls}"${col?` style="background:${col};box-shadow:0 0 24px ${col}66"`:''}>${esc(c.iconText||initials(c.name))}</span>`};
 const shot=(c,cls)=>c.image?`<div class="${cls}"><img src="${esc(c.image)}" alt="${esc(c.name)} GUI" loading="lazy"></div>`:'';
 C.forEach(c=>{const d=DL['minecraft/'+c.id];if(d){c.file=d.file;c.fileName=d.fileName;c.size=d.size;c.updated=d.updated}});

 /* Register Minecraft as a category on the home page */
 if(typeof categories!=='undefined'&&!categories.some(c=>c.id==='minecraft')){
  categories.push({id:'minecraft',name:'Minecraft',desc:`${C.length} clients for DonutSMP, Hypixel SkyBlock and PvP.`,symbol:'M',index:String(categories.length+1).padStart(2,'0'),image:((window.FATAL_SETTINGS||{}).mcImage||'images/games/minecraft.jpg')});
  if(typeof renderCatalog==='function'&&$('#categoryGrid'))renderCatalog();
 }

 const ST={new:['NEW','st-new'],updated:['UPDATED','st-upd'],disabled:['DOWNLOADS DISABLED','st-off'],broken:['BROKEN','st-bad']};
 const off=c=>c.status==='disabled'||c.status==='broken'||c.outOfStock;
 const typeCls=t=>'ty-'+String(t||'utility').toLowerCase().replace(/[^a-z]/g,'');
 const tags=c=>(c.tags||[]).map(t=>`<span>#${esc(t)}</span>`).join('');
 const btn=(c,big)=>off(c)?`<span class="mc-dl is-off">${c.status==='broken'?'⚠ BROKEN':'⚠ DISABLED'}</span>`:c.file?`<span class="mc-dl ${typeCls(c.type)}">⤓ DOWNLOAD</span>`:`<span class="mc-dl is-soon">COMING SOON</span>`;
 const tile=c=>{const st=ST[c.status];const alt=c.instead&&C.find(x=>x.id===c.instead);return `<a class="mc-card ${typeCls(c.type)}${off(c)?' is-off':''}${c.image?' has-shot':''}" href="#client/${esc(c.id)}">${shot(c,'mc-shot')}
  <div class="mc-badges"><span class="mc-type">${esc((c.type||'Client').toUpperCase())}</span>${st?`<span class="mc-st ${st[1]}">${st[0]}</span>`:''}<em>v${esc(c.version||'1.0.0')}</em></div>
  <div class="mc-title">${icon(c)}<div><h3>${esc(c.name)}</h3><small>${esc((c.tagline||groupOf(c).name+' client').toUpperCase())}</small></div></div>
  <p>${esc(c.bio||'Details coming soon.')}</p>
  ${(c.highlights||[]).length?`<ul class="mc-hl">${c.highlights.slice(0,3).map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}
  ${(c.tags||[]).length?`<div class="mc-tags">${tags(c)}</div>`:''}
  ${off(c)&&alt?`<div class="mc-alt"><b>${c.status==='broken'?'Being fixed':'Downloads paused'}</b> Try <u>${esc(alt.name)}</u> instead.</div>`:''}
  <div class="mc-card-foot"><div><small>SIZE</small><b>${esc(c.file?(c.size||'—'):(c.size||'—'))}</b></div>${btn(c)}</div></a>`};

 function hub(){
  showView(`<section class="wrap mc-page"><a class="fx-top-back" href="#catalog">← <span>BACK TO CATEGORIES</span></a>
   <div class="breadcrumbs"><a href="#home">Home</a> / <a href="#catalog">Browse products</a> / Minecraft</div>
   <div class="mc-hero"><img src="${esc((window.FATAL_SETTINGS||{}).mcImage||'images/games/minecraft.jpg')}" alt=""><div><div class="eyebrow">FXTALX / MINECRAFT</div><h1>Minecraft <em>clients.</em></h1><p>${C.length} clients across ${G.length} sections. Pick a client to see its features, install steps and download.</p>
   <div class="mc-tabs">${G.map(g=>`<a href="#mc-${esc(g.id)}">${esc(g.name)} <b>${C.filter(c=>c.group===g.id).length}</b></a>`).join('')}</div></div></div>
   ${G.map((g,i)=>`<section class="mc-group" id="mc-${esc(g.id)}"><div class="mc-group-head"><div><div class="eyebrow">${String(i+1).padStart(2,'0')} — ${esc(g.name.toUpperCase())}</div><h2>${esc(g.name)}<span>.</span></h2></div><p>${esc(g.desc)}</p></div><div class="mc-grid">${C.filter(c=>c.group===g.id).map(tile).join('')}</div></section>`).join('')}
   <a class="back-link" href="#catalog">← Back to all categories</a></section>`);
  document.querySelectorAll('.mc-tabs a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'})}));
  window.scrollTo(0,0);
 }

 function page(id){
  const c=C.find(x=>x.id===id);if(!c){location.hash='#category/minecraft';return}
  const g=groupOf(c),st=ST[c.status],feats=c.features||[],reqs=get(c,'requirements')||[],usage=get(c,'usage')||[],install=get(c,'install')||[];
  const related=C.filter(x=>x.group===c.group&&x.id!==c.id);const alt=c.instead&&C.find(x=>x.id===c.instead);
  let n=0;const num=()=>String(++n).padStart(2,'0');
  const dl=off(c)?`<button class="mc-bigbtn is-off" disabled>⚠ ${c.status==='broken'?'Broken — fix in progress':'Downloads disabled'}</button>`:c.file?`<a class="mc-bigbtn ${typeCls(c.type)}" href="${esc(c.file)}" download>⤓ Download mod JAR</a>`:`<button class="mc-bigbtn is-off" disabled>Coming soon</button>`;
  const discord=(window.FATAL_SETTINGS||{}).discord||'#support';
  const paths=[['WINDOWS','%appdata%\\.minecraft\\mods'],['MACOS','~/Library/Application Support/minecraft/mods'],['LINUX','~/.minecraft/mods']];
  const faq=[
   [`Which Minecraft versions does ${c.name} support?`,`${c.name} supports Minecraft ${get(c,'versions')} on ${get(c,'loader')}.`],
   [`What does ${c.name} require?`,reqs.length?`You need ${reqs.join(' and ')}.`:'No extra requirements.'],
   [`How do I install ${c.name}?`,install.join(' ')],
   [`How do I open or use ${c.name}?`,usage.join(' ')],
   [`Can using ${c.name} get me banned?`,`It can. Servers set their own rules on client mods, so check a server's rules before you join with it.`]
  ];
  const html=`<section class="wrap mc-page mc-client"><a class="fx-top-back" href="#category/minecraft">← <span>BACK TO ALL CLIENTS</span></a>
   <div class="breadcrumbs"><a href="#home">Home</a> / <a href="#category/minecraft">Minecraft</a> / ${esc(g.name)} / ${esc(c.name)}</div>
   ${off(c)&&alt?`<div class="mc-banner"><div><b>⚠ ${esc(c.name)} is unavailable right now</b><p>Downloads are ${c.status==='broken'?'paused while a fix is made':'temporarily paused and will be back later'}. ${esc(alt.name)} is the recommended alternative.</p></div><a class="mc-bigbtn ${typeCls(alt.type)}" href="#client/${esc(alt.id)}">View ${esc(alt.name)} →</a></div>`:''}
   <div class="mc-layout">
    <aside class="mc-side ${typeCls(c.type)}">
     ${icon(c,'big')}
     <div class="mc-badges center"><span class="mc-type">${esc((c.type||'Client').toUpperCase())}</span>${st?`<span class="mc-st ${st[1]}">${st[0]}</span>`:''}</div>
     <h1>${esc(c.name)}</h1><p class="mc-tagline">${esc(c.tagline||g.name+' client')}</p>
     <div class="mc-stats"><div><small>VERSION</small><b>v${esc(c.version||'1.0.0')}</b></div><div><small>FILE SIZE</small><b>${esc(c.size||'—')}</b></div><div><small>COMPATIBILITY</small><b>${esc(get(c,'loader'))} ${esc(get(c,'versions'))}</b></div><div><small>STATUS</small><b class="${off(c)?'red':'green'}">${off(c)?(c.status==='broken'?'Broken':'Disabled'):c.file?'Active':'Coming soon'}</b></div></div>
     ${dl}
     <a class="mc-ghostbtn" href="${esc(discord)}" target="_blank" rel="noreferrer">Discord support</a>
     <div class="mc-help"><b>Download not working or game crashed?</b><p>Join the Discord and we'll help you get it running.</p></div>
    </aside>
    <div class="mc-main">
     <section class="mc-panel"><div class="eyebrow">${num()} / OVERVIEW</div><h2>What is ${esc(c.name)}<span>?</span></h2>${shot(c,'mc-pageshot')}<p>${esc(c.about||c.bio||'Add a description for this client in clients.js.')}</p>
      ${(c.highlights||[]).length?`<div class="mc-hlgrid">${c.highlights.map(h=>`<div><i>✓</i><b>${esc(h)}</b></div>`).join('')}</div>`:''}</section>
     <section class="mc-panel cf-section"><div class="cf-head"><div><div class="eyebrow">${num()} / FEATURES</div><h2>Cheat features<span>.</span></h2></div>${feats.length?'<button class="cf-toggle-all" type="button" id="cfAll">Expand all</button>':''}</div>
      ${feats.length?`<div class="cf-list">${feats.map((f,i)=>`<div class="cf-group${i===0?' open':''}"><button class="cf-row" type="button"><small>${String(i+1).padStart(2,'0')}</small><b>${esc(f.title)}</b><em>${f.items.length}</em><i class="cf-chev"></i></button><div class="cf-body"><div class="cf-inner"><ul>${f.items.map(x=>`<li><i>✓</i>${esc(x)}</li>`).join('')}</ul></div></div></div>`).join('')}</div>`:`<p class="mc-empty">Features coming soon.</p>`}</section>
     <section class="mc-panel mc-steps"><div class="eyebrow">${num()} / USAGE</div><h2>How do you use it<span>?</span></h2><ol>${usage.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>
     <section class="mc-panel mc-steps"><div class="eyebrow">${num()} / INSTALL</div><h2>How do you install it<span>?</span></h2>
      ${reqs.length?`<div class="mc-reqs">${reqs.map(r=>`<span>${esc(r)}</span>`).join('')}</div>`:''}
      <ol>${install.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
      <div class="mc-paths"><small>YOUR MODS FOLDER</small>${paths.map(p=>`<div><b>${p[0]}</b><code>${esc(p[1])}</code><button type="button" data-copy="${esc(p[1])}">Copy path</button></div>`).join('')}</div></section>
     <section class="mc-panel faq-extra"><div><div class="eyebrow">${num()} / ANSWERS</div><h2>Frequently asked questions<span>.</span></h2></div><div class="faq-list">${faq.map(q=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div></section>
     ${related.length?`<section class="mc-panel"><div class="eyebrow">${num()} / KEEP BROWSING</div><h2>Related ${esc(g.name)} clients<span>.</span></h2><div class="mc-related">${related.map(r=>`<a href="#client/${esc(r.id)}"><small>${esc(get(r,'versions'))}${r.status?' · '+esc(ST[r.status]?.[0]||''):''}</small><b>${esc(r.name)}</b><i>↗</i></a>`).join('')}</div></section>`:''}
    </div>
   </div>
   <a class="back-link" href="#category/minecraft">← Back to Minecraft clients</a></section>`;
  showView(html);
  const all=()=>[...document.querySelectorAll('.cf-group')],sync=()=>{const b=$('#cfAll');if(b)b.textContent=all().every(x=>x.classList.contains('open'))?'Collapse all':'Expand all'};
  document.querySelectorAll('.cf-row').forEach(r=>r.addEventListener('click',()=>{r.parentElement.classList.toggle('open');sync()}));
  $('#cfAll')?.addEventListener('click',()=>{const o=!all().every(x=>x.classList.contains('open'));all().forEach(x=>x.classList.toggle('open',o));sync()});sync();
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard?.writeText(b.dataset.copy).then(()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy path',1500)}).catch(()=>{})}));
  window.scrollTo(0,0);
 }
 function mcRoute(){const h=location.hash;if(h==='#category/minecraft')hub();else if(h.startsWith('#client/'))page(h.split('/')[1])}
 window.addEventListener('hashchange',mcRoute);mcRoute();
})();
