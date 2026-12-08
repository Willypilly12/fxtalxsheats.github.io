/* FXTALX site prep: admin live preview, hidden items, editable site text. */
(()=>{
 // Live preview from admin.html (only when the page is opened with ?preview)
 if(/[?&]preview\b/.test(location.search)){
  try{const d=JSON.parse(localStorage.getItem('fxtalx_preview')||'null');
   if(d){if(d.products)window.FATAL_PRODUCTS=d.products;if(d.settings)window.FATAL_SETTINGS=d.settings;
    if(d.groups)window.FXTALX_MC_GROUPS=d.groups;if(d.clients)window.FXTALX_CLIENTS=d.clients;if(d.defaults)window.FXTALX_MC_DEFAULTS=d.defaults;}
  }catch{}
  document.documentElement.classList.add('is-preview');
 }
 // Hidden products never reach the site
 window.FATAL_PRODUCTS=(window.FATAL_PRODUCTS||[]).filter(p=>!p.hidden);
 window.FATAL_SETTINGS=Object.assign({discord:'https://discord.com/'},window.FATAL_SETTINGS||{});
 // Editable site text
 const S=window.FATAL_SETTINGS,set=(sel,txt)=>{const e=document.querySelector(sel);if(e&&txt)e.textContent=txt};
 const apply=()=>{
  set('.top-strip>span:nth-of-type(2)',S.bannerText);set('.top-strip>a',S.bannerLink);
  if(S.bannerOff){const t=document.querySelector('.top-strip');if(t)t.style.display='none'}
  const h=document.querySelector('#home h1');if(h&&(S.heroLine1||S.heroLine2)){h.innerHTML='';h.append(S.heroLine1||'Built for your',document.createElement('br'));const em=document.createElement('em');em.textContent=S.heroLine2||'next move.';h.append(em)}
  set('#home .hero-copy>p',S.heroText);set('.footer small',S.footerText);
  document.querySelectorAll('a[href^="https://discord"]').forEach(a=>a.href=S.discord);
 };
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',apply):apply();
})();
