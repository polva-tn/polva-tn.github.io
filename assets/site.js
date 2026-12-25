/* POLVA TN — langue (français / anglais / tunisien) et menu mobile */
{
  const root = document.documentElement;
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l === 'tn' ? 'ar-TN' : l;
    root.dir = l === 'tn' ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
    try { localStorage.setItem('polvatn-lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  };
  let start = 'fr';
  try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('polvatn-lang') || 'fr'; } catch (e) {}
  setLang(['tn', 'en'].includes(start) ? start : 'fr');
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
}

/* Mesure d'audience simple : garde la provenance (?utm_source=facebook&utm_campaign=...) 30 jours, envoyée avec la commande */
try { const q = new URLSearchParams(location.search); if (q.get('utm_source')) localStorage.setItem('ptn_utm', JSON.stringify({ s: q.get('utm_source'), m: q.get('utm_medium') || '', c: q.get('utm_campaign') || '', t: Date.now() })); const v = JSON.parse(localStorage.getItem('ptn_utm') || 'null'); if (v && Date.now() - v.t > 2592e6) localStorage.removeItem('ptn_utm'); } catch (e) {}

/* En-tête opaque au défilement, apparition douce des blocs, captures de l'app dans la langue choisie */
{
  const top = document.querySelector('.top');
  const solid = () => top && top.classList.toggle('solid', scrollY > 40 || !document.querySelector('.hero,.pz'));
  solid(); addEventListener('scroll', solid, { passive: true });
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));
  const shots = () => { const L = document.documentElement.dataset.lang, sx = L === 'tn' ? 'ar' : L === 'en' ? 'en' : 'fr';
    document.querySelectorAll('img[data-shot]').forEach(i => { const s = `assets/img/app/${i.dataset.shot}-${sx}.webp`; if (!i.src.endsWith(s)) i.src = (i.getAttribute('src').startsWith('../') ? '../' : '') + s; }); };
  document.addEventListener('langchange', shots); shots();
}

/* Offres pas encore ouvertes : « Disponible bientôt » au clic, aucune commande */
document.querySelectorAll('[data-soon]').forEach(b => b.addEventListener('click', () => {
  const M = { fr: ['Disponible bientôt. Écris-nous et nous te préviendrons du lancement.', 'Disponible bientôt'],
    en: ['Coming soon. Write to us and we’ll let you know at launch.', 'Coming soon'],
    tn: ['قريب يكون متوفّر. ابعثلنا إيمايل ونعلموك كي يخرج.', 'قريب'] };
  const m = document.querySelector('.soon-msg');
  if (m) { m.textContent = (M[document.documentElement.dataset.lang] || M.fr)[0]; m.className = 'note soon-msg ok'; }
  b.querySelectorAll('[data-l]').forEach(s => { s.textContent = (M[s.dataset.l] || M.fr)[1]; });
}));

/* Guide d'installation : Android / iPhone (iPhone choisi d'office sur un iPhone) */
{
  const tabs = document.querySelectorAll('.seg [data-os]');
  const show = (os) => { tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.os === os))); document.querySelectorAll('.isteps').forEach(g => g.hidden = g.dataset.os !== os); };
  tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.os)));
  if (tabs.length && /iPhone|iPad|iPod/.test(navigator.userAgent)) show('iphone');
}

/* Bouton « Choisir ma formule » fixe sur téléphone, caché en haut et dans la zone d'achat */
{
  const bar = document.querySelector('.cbar'), buy = document.getElementById('abonnement');
  if (bar && buy) { const f = () => { const r = buy.getBoundingClientRect(); const hb = (document.querySelector('.hero') || document.body).getBoundingClientRect().bottom; const ft = document.querySelector('footer'); const fo = ft && ft.getBoundingClientRect().top < innerHeight; bar.classList.toggle('on', hb < 40 && !fo && !(r.top < innerHeight && r.bottom > 0)); }; addEventListener('scroll', f, { passive: true }); f(); }
}
(function(){var f=document.getElementById('cform');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var n=f.nom.value.trim(),m=f.email.value.trim(),t=f.message.value.trim(),s=(f.querySelector('input[name=sujet]:checked')||{}).value||'Contact';var err=f.querySelector('.cferr');if(!n||!t||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){err.hidden=false;return;}err.hidden=true;var b='Nom : '+n+'\nE-mail : '+m+'\n\n'+t;location.href='mailto:contact@polva.tn?subject='+encodeURIComponent('[polva.tn] '+s)+'&body='+encodeURIComponent(b);});})();
/* Agrandir une capture au clic (WA Patron) */
document.querySelectorAll('.split.cap .photo img').forEach(function(im){im.addEventListener('click',function(){var z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label',im.alt||'Capture');var c=document.createElement('img');c.src=im.currentSrc||im.src;c.alt=im.alt;z.appendChild(c);function close(){z.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}z.addEventListener('click',close);document.addEventListener('keydown',k);document.body.appendChild(z);});});
/* Agrandir le tableau de bord (Destination) */
document.querySelectorAll('.browser.zm').forEach(function(f){var im=f.querySelector('img');function open(){var z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label',im.alt);var c=document.createElement('img');c.src=im.currentSrc||im.src;c.alt=im.alt;z.appendChild(c);function close(){z.remove();document.removeEventListener('keydown',k);btn&&btn.focus();}function k(e){if(e.key==='Escape')close();}z.tabIndex=-1;z.addEventListener('click',close);document.addEventListener('keydown',k);document.body.appendChild(z);z.focus();}var btn=f.querySelector('.zbtn');btn&&btn.addEventListener('click',open);im.addEventListener('click',open);});
/* ===== v16 « Le Passage » : chorégraphie au défilement ===== */
(function(){
  var st=[].slice.call(document.querySelectorAll('.pz'));if(!st.length)return;
  var rtl;
  function cl(x){return x<0?0:x>1?1:x}
  function r(p,a,b){return cl((p-a)/(b-a))}
  function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function lp(a,b,t){return a+(b-a)*t}
  function th(el,p,x){if(!el)return;var on=el.classList.contains('vis');if(!on&&p>x+.004)el.classList.add('vis');else if(on&&p<x-.004)el.classList.remove('vis')}
  var W,H,mob,G={};
  function size(){W=innerWidth;H=innerHeight;mob=W<900;rtl=document.documentElement.dir==='rtl';
    var h=mob?Math.min(H*.6,500):Math.min(H*.8,720);G.h=h;G.w=h*0.4605;
    G.door=null;var d=document.querySelector('.d-door');if(d)archClip(d);
  }
  function archClip(img){var w=img.clientWidth,h=img.clientHeight;if(!w)return;var k=Math.max(w/1600,h/1065),ox=(w-1600*k)/2,oy=(h-1065*k)/2;
    function P(x,y){return (x*k+ox).toFixed(1)+' '+(y*k+oy).toFixed(1)}
    var path='M0 0 H'+w+' V'+h+' H0 Z M'+P(287,1065)+' L'+P(273,560)+' C'+P(290,330)+' '+P(470,150)+' '+P(693,118)+' C'+P(900,138)+' '+P(1062,330)+' '+P(1100,560)+' L'+P(1106,1065)+' Z';
    img.style.clipPath="path(evenodd, '"+path+"')";img.style.webkitClipPath=img.style.clipPath;
    var o=P(693,620).split(' ');G.door={ox:o[0],oy:o[1]};
    [img,document.querySelector('.d-full')].forEach(function(e){e.style.transformOrigin=o[0]+'px '+o[1]+'px'});
  }
  function prog(s){var b=s.getBoundingClientRect();return cl(-b.top/Math.max(1,b.height-H))}
  function vis(s){var b=s.getBoundingClientRect();return b.bottom>0&&b.top<H}
  function tf(el,v){if(el)el.style.transform=v}
  function hero(s,p){var q=function(c){return s.querySelector(c)};
    var t1=r(p,0,.12);q('.pz-intro').style.opacity=1-t1;tf(q('.pz-intro'),'translateY('+(-60*t1)+'px)');
    var w=G.w,h=G.h;
    var c0x=W/2,c0y=mob?H*.52:H/2+18;
    var c1x=mob?W/2:(rtl?W*.28:W*.72),c1y=mob?H*.70:H/2+18;
    if(mob){h=Math.min(h,H*.5);w=h*.4605}
    var m=ez(r(p,.60,.78)),cx=lp(c0x,c1x,m),cy=lp(c0y,c1y,m);
    var hh=mob?lp(G.h,h,m):h,ww=hh*.4605;
    var x=cx-ww/2,y=cy-hh/2;
    var t2=ez(r(p,.06,.32)),rad=lp(0,mob?30:42,r(p,.22,.34));
    q('.pz-frame').style.clipPath='inset('+lp(0,y,t2)+'px '+lp(0,W-x-ww,t2)+'px '+lp(0,H-y-hh,t2)+'px '+lp(0,x,t2)+'px round '+rad+'px)';
    q('.pz-frame').style.setProperty('--sh',1-t2);
    var ph=q('.pz-ph');ph.style.width=ww+'px';ph.style.height=hh+'px';ph.style.transform='translate3d('+x+'px,'+y+'px,0)';
    q('.bezel').style.opacity=r(p,.24,.34);
    th(q('.l-run'),p,.36);th(q('.s-main'),p,.50);
    q('.l-dark').style.opacity=.32*r(p,.28,.4)*(1-r(p,.62,.8));
    var t5=ez(r(p,.80,.98)),dx=(mob?50:145)*t5,sc=mob?.86:.94;
    var me=q('.s-meal'),mi=q('.s-mind');me.style.opacity=mi.style.opacity=t5>0.02?1:0;
    tf(me,'translateX('+(-dx)+'px) rotate('+(-8*t5)+'deg) scale('+sc+')');tf(mi,'translateX('+dx+'px) rotate('+(8*t5)+'deg) scale('+sc+')');
    var o=q('.pz-coach');th(o,p,.68);
  }
  function wap(s,p){var q=function(c){return s.querySelector(c)};
    th(q('.pz-q'),1-p,1-.28);
    var z=ez(r(p,0,.62));tf(q('.w-office'),'scale('+lp(1.45,1,z)+')');q('.w-office').style.opacity=1;
    var v=p<.5?lp(.75,.05,ez(r(p,0,.5))):lp(.05,.55,r(p,.55,.85));q('.pz-veil').style.opacity=v;
    var pn=q('.w-panel');th(pn,p,.66);tf(pn,(mob?'':'translateY(-50%) ')+'translateX('+((rtl?-1:1)*40*(1-ez(r(p,.62,.8))))+'px)');
    th(q('.pz-wtxt'),p,.74);
  }
  function dst(s,p){var q=function(c){return s.querySelector(c)};
    th(q('.d-full'),1-p,1-.15);
    var z=ez(r(p,.30,.62)),sc=lp(1,3.2,z);tf(q('.d-door'),'scale('+sc+')');tf(q('.d-full'),'scale('+sc+')');
    q('.d-door').style.visibility=z>=.999?'hidden':'visible';
    tf(q('.d-beach'),'scale('+lp(1.08,1,ez(r(p,.15,.7)))+')');
    th(q('.d-light'),p,.76);th(q('.pz-dtxt'),p,.79);th(q('.d-phones'),p,.81);
  }
  function day(s,p){var bg=s.querySelectorAll('.y-bg'),sc=s.querySelectorAll('.y-ph .sc'),stp=s.querySelectorAll('.y-step');
    var k=p<.36?0:p<.68?1:2;
    for(var i=0;i<3;i++){var on=i===k;bg[i].classList.toggle('vis',on);stp[i].classList.toggle('vis',on);if(i)sc[i].classList.toggle('vis',i<=k);}
    for(i=0;i<3;i++)tf(bg[i],'scale('+lp(1.06,1,cl((p-[0,.36,.68][i])/.32))+')');
  }
  function two(s,p){var q=function(c){return s.querySelector(c)};
    var ph={h:mob?Math.min(H*.56,480):Math.min(H*.68,640)};ph.w=ph.h*.43;
    var top=mob?H*.36:H*.27;if(top+ph.h>H*.97)top=H*.97-ph.h;
    var wide=Math.min(W*(mob?.94:.9),mob?W*.94:ph.h*1.6*1.25);if(!mob)wide=Math.min(W*.9,ph.h*1.6);
    var o=ez(r(p,.30,.72)),w=lp(ph.w,wide,o),L=(W-w)/2,hh=mob?lp(ph.h,wide*.625,o):ph.h,T=mob?lp(top,H*.42,o):top;
    q('.t-frame').style.clipPath='inset('+T+'px '+(W-L-w)+'px '+(H-T-hh)+'px '+L+'px round '+lp(38,16,o)+'px)';
    var ap=q('.t-app');ap.style.inset='auto';ap.style.left=(W-ph.w)/2+'px';ap.style.top=(mob?lp(top,H*.42,o):top)+'px';ap.style.width=ph.w+'px';ap.style.height=ph.h+'px';
    var bo=q('.t-bo');bo.style.inset='auto';bo.style.left=L+'px';bo.style.top=T+'px';bo.style.width=w+'px';bo.style.height=hh+'px';
    var rv=ez(r(p,.40,.74));bo.style.clipPath='inset(0 '+(50*(1-rv))+'% 0 '+(50*(1-rv))+'% )';bo.style.opacity=rv>0?1:0;
    var mp=q('.t-map');if(mp){mp.style.opacity=.22*r(p,0,.12)*(1-r(p,.32,.5));}
    th(q('.t-b'),p,.56);th(q('.t-a'),1-p,1-.40);th(q('.t-cap'),p,.72);
  }
  var fn={'pz-hero':hero,'pz-wap':wap,'pz-dst':dst,'pz-day':day,'pz-two':two},tick=false;
  function frame(){tick=false;st.forEach(function(s){if(!vis(s))return;var p=prog(s);for(var k in fn)if(s.classList.contains(k))fn[k](s,p)})}
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
  size();frame();addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){size();req()});addEventListener('load',function(){size();req()});
  new MutationObserver(function(){size();req()}).observe(document.documentElement,{attributes:true,attributeFilter:['dir','data-lang']});
})();
