/* FXTALX header: shrink on scroll + sliding active pill */
(()=>{
 const h=document.querySelector('.header'),nav=document.getElementById('nav');if(!h||!nav)return;
 const pill=document.createElement('span');pill.className='fx-pill';nav.prepend(pill);
 let hover=null;
 const place=()=>{const a=hover||nav.querySelector('a.is-active');if(!a){pill.style.opacity=0;return}pill.style.opacity=1;pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px'};
 nav.querySelectorAll('a').forEach(a=>{a.addEventListener('mouseenter',()=>{hover=a;place()})});
 nav.addEventListener('mouseleave',()=>{hover=null;place()});
 new MutationObserver(place).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
 const onScroll=()=>h.classList.toggle('is-scrolled',scrollY>40);
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',place);addEventListener('hashchange',()=>setTimeout(place,50));
 onScroll();setTimeout(place,300);
})();
