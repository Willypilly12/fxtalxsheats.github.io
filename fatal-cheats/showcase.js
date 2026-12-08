/* FXTALX game slots + preview showcase. Reads everything from products.js. */
(()=>{
 const $=s=>document.querySelector(s);
 const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const P=(window.FATAL_PRODUCTS||[]).filter(p=>p.image);
 const MC=(window.FXTALX_CLIENTS||[]).filter(c=>!c.hidden);
 if(MC.length&&!(window.FATAL_SETTINGS||{}).mcSlotOff)P.push({id:'minecraft',href:'#category/minecraft',name:'FXTALX Minecraft',categoryName:'Minecraft',tagline:`${MC.length} clients for DonutSMP, Hypixel SkyBlock and PvP. Click to see them all.`,version:'1.21.11',status:MC.length+' clients',image:((window.FATAL_SETTINGS||{}).mcImage||'images/games/minecraft.jpg'),isMc:true});
 const link=p=>p.href||'#product/'+p.id;
 let active=0,timer=null;const DELAY=5000;

 /* 1. Fanned deck of game previews in the hero */
 function heroDeck(){
  const v=$('.hero-visual');if(!v||v.querySelector('.gs-deck'))return;
  v.classList.add('gs-has-deck');
  v.insertAdjacentHTML('beforeend',`<div class="gs-deck">${P.map((p,i)=>`<a class="gs-deck-card" style="--i:${i};--n:${P.length}" href="${safe(link(p))}"><img src="${safe(p.image)}" alt="${safe(p.name)} preview"><span>${safe(p.categoryName)}</span></a>`).join('')}</div>`);
 }

 /* 2. Game slots section: spotlight + slot rail */
 function slots(){
  const hero=$('#home');if(!hero||$('#gameSlots'))return;
  hero.insertAdjacentHTML('afterend',`<section class="wrap gs-section" id="gameSlots">
   <div class="section-top"><div><div class="eyebrow">00 — GAME SLOTS</div><h2>Pick your <em>game.</em></h2></div><p>${P.length} slots loaded. Hover or click a slot to preview it, then open its product page.</p></div>
   <div class="gs-layout">
    <div class="gs-spot" id="gsSpot">${P.map((p,i)=>`<img class="gs-spot-img${i?'':' on'}" data-i="${i}" src="${safe(p.image)}" alt="${safe(p.name)} preview">`).join('')}
     <div class="gs-spot-shade"></div>
     <div class="gs-spot-info"><small id="gsCat"></small><h3 id="gsName"></h3><p id="gsTag"></p>
      <div class="gs-spot-meta"><span id="gsVer"></span><span class="gs-live"><i></i><b id="gsStatus"></b></span></div>
      <a class="btn primary" id="gsGo" href="#catalog">View product <b>↗</b></a></div>
     <div class="gs-count"><b id="gsNum">01</b>/ ${String(P.length).padStart(2,'0')}</div>
     <div class="gs-bar"><i id="gsBar"></i></div>
    </div>
    <div class="gs-rail">${P.map((p,i)=>`<button class="gs-slot${p.outOfStock?' is-oos':''}" data-i="${i}" type="button"><span class="gs-slot-img"><img src="${safe(p.image)}" alt=""></span><span class="gs-slot-txt"><small>SLOT ${String(i+1).padStart(2,'0')} · ${safe(p.categoryName)}</small><b>${safe(p.name)}</b><em>${p.outOfStock?'OUT OF STOCK':p.isMc?safe(p.status).toUpperCase():'v'+safe(p.version)}</em></span><i class="gs-slot-arrow">↗</i></button>`).join('')}</div>
   </div></section>`);
  document.querySelectorAll('.gs-slot').forEach(b=>{
   b.addEventListener('mouseenter',()=>show(+b.dataset.i,true));
   b.addEventListener('click',()=>{show(+b.dataset.i,true);location.hash=link(P[+b.dataset.i])});
  });
  const spot=$('#gsSpot');spot.addEventListener('mouseenter',()=>clearTimeout(timer));spot.addEventListener('mouseleave',()=>show(active,true));
  show(0,true);
 }
 function show(i,restart){
  if(!$('#gsSpot'))return;active=(i+P.length)%P.length;const p=P[active];
  document.querySelectorAll('.gs-spot-img').forEach(im=>im.classList.toggle('on',+im.dataset.i===active));
  document.querySelectorAll('.gs-slot').forEach(b=>b.classList.toggle('on',+b.dataset.i===active));
  $('#gsCat').textContent='FXTALX / '+p.categoryName.toUpperCase();$('#gsName').textContent=p.name;$('#gsTag').textContent=p.tagline;
  $('#gsVer').textContent=p.isMc?'MC '+p.version:'VERSION '+p.version;$('#gsGo').firstChild.textContent=p.isMc?'See all clients ':'View product ';$('#gsStatus').textContent=p.status;$('#gsSpot').classList.toggle('is-oos',!!p.outOfStock);$('#gsGo').href=link(p);$('#gsNum').textContent=String(active+1).padStart(2,'0');
  const bar=$('#gsBar');bar.style.transition='none';bar.style.width='0';void bar.offsetWidth;bar.style.transition=`width ${DELAY}ms linear`;bar.style.width='100%';
  if(restart){clearTimeout(timer)}timer=setTimeout(()=>show(active+1,false),DELAY);
 }

 /* 3. Product page: preview gallery + other game slots */
 function detailExtras(){
  const page=$('.detail-page');if(!page||page.querySelector('.gs-more'))return;
  const id=(location.hash.split('/')[1]||'');const others=P.filter(p=>p.id!==id);
  const back=page.querySelector('.back-link');
  const html=`<section class="detail-extra gs-more"><div class="eyebrow">MORE GAME SLOTS</div><h2>Explore other games<span>.</span></h2><div class="gs-more-grid">${others.map(p=>`<a class="gs-more-card" href="${safe(link(p))}"><img src="${safe(p.image)}" alt="${safe(p.name)} preview"><div><small>${safe(p.categoryName)}</small><b>${safe(p.name)}</b><span>${p.isMc?safe(p.status):'v'+safe(p.version)} ↗</span></div></a>`).join('')}</div></section>`;
  back?back.insertAdjacentHTML('beforebegin',html):page.insertAdjacentHTML('beforeend',html);
 }

 /* 4. Tilt + glare on cards with preview pics */
 function tilt(){
  if(!matchMedia('(pointer:fine)').matches)return;
  document.addEventListener('pointermove',e=>{
   const c=e.target.closest('.category-card,.product-card,.gs-more-card');
   document.querySelectorAll('.gs-tilting').forEach(x=>{if(x!==c){x.classList.remove('gs-tilting');x.style.transform=''}});
   if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.classList.add('gs-tilting');c.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateY(-4px)`;
   c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%');
  });
 }

 function run(){heroDeck();slots();detailExtras()}
 function init(){run();tilt();new MutationObserver(run).observe($('#view'),{childList:true})}
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
