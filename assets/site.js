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
  if (bar && buy) { const f = () => { const r = buy.getBoundingClientRect(); const hb = (document.querySelector('.hero') || document.body).getBoundingClientRect().bottom; bar.classList.toggle('on', hb < 40 && !(r.top < innerHeight && r.bottom > 0)); }; addEventListener('scroll', f, { passive: true }); f(); }
}
(function(){var f=document.getElementById('cform');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var n=f.nom.value.trim(),m=f.email.value.trim(),t=f.message.value.trim(),s=(f.querySelector('input[name=sujet]:checked')||{}).value||'Contact';var err=f.querySelector('.cferr');if(!n||!t||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){err.hidden=false;return;}err.hidden=true;var b='Nom : '+n+'\nE-mail : '+m+'\n\n'+t;location.href='mailto:contact@polva.tn?subject='+encodeURIComponent('[polva.tn] '+s)+'&body='+encodeURIComponent(b);});})();
/* Agrandir une capture au clic (WA Patron) */
document.querySelectorAll('.split.cap .photo img').forEach(function(im){im.addEventListener('click',function(){var z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label',im.alt||'Capture');var c=document.createElement('img');c.src=im.currentSrc||im.src;c.alt=im.alt;z.appendChild(c);function close(){z.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')close();}z.addEventListener('click',close);document.addEventListener('keydown',k);document.body.appendChild(z);});});
/* Agrandir le tableau de bord (Destination) */
document.querySelectorAll('.browser.zm').forEach(function(f){var im=f.querySelector('img');function open(){var z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label',im.alt);var c=document.createElement('img');c.src=im.currentSrc||im.src;c.alt=im.alt;z.appendChild(c);function close(){z.remove();document.removeEventListener('keydown',k);btn&&btn.focus();}function k(e){if(e.key==='Escape')close();}z.tabIndex=-1;z.addEventListener('click',close);document.addEventListener('keydown',k);document.body.appendChild(z);z.focus();}var btn=f.querySelector('.zbtn');btn&&btn.addEventListener('click',open);im.addEventListener('click',open);});
/* ===== v15 « Le Passage » : chorégraphie au défilement ===== */
(function(){
  var st=[].slice.call(document.querySelectorAll('.pz'));if(!st.length)return;
  var rtl=document.documentElement.dir==='rtl';
  function cl(x){return x<0?0:x>1?1:x}
  function r(p,a,b){return cl((p-a)/(b-a))}
  function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function lp(a,b,t){return a+(b-a)*t}
  var W,H,mob,geo={};
  function size(){W=innerWidth;H=innerHeight;mob=W<900;rtl=document.documentElement.dir==='rtl';
    var h=mob?Math.min(H*.5,430):Math.min(H*.76,660),w=h*0.4605;
    var cx=mob?W/2:(rtl?W*.3:W*.7),cy=mob?H-h/2-Math.max(28,H*.05):H/2+18;
    geo={w:w,h:h,x:cx-w/2,y:cy-h/2};
    var ph=document.querySelector('.pz-ph');if(ph){ph.style.width=w+'px';ph.style.height=h+'px';ph.style.transform='translate3d('+geo.x+'px,'+geo.y+'px,0)';}
  }
  function prog(s){var b=s.getBoundingClientRect();return cl(-b.top/Math.max(1,b.height-H))}
  function vis(s){var b=s.getBoundingClientRect();return b.bottom>0&&b.top<H}
  function set(el,o,tf){if(!el)return;el.style.opacity=o;if(tf!==undefined)el.style.transform=tf}
  function hero(s,p){var q=function(c){return s.querySelector(c)};
    var t1=r(p,0,.12);set(q('.pz-intro'),1-t1,'translateY('+(-60*t1)+'px)');
    var t2=ez(r(p,.08,.42)),g=geo,rad=lp(0,mob?30:42,r(p,.28,.46));
    var T=lp(0,g.y,t2),L=lp(0,g.x,t2),R=lp(0,W-g.x-g.w,t2),B=lp(0,H-g.y-g.h,t2);
    q('.pz-frame').style.clipPath='inset('+T+'px '+R+'px '+B+'px '+L+'px round '+rad+'px)';
    q('.pz-frame').style.setProperty('--sh',1-t2);
    set(q('.l-run'),r(p,.40,.57));
    var t4=r(p,.54,.70);set(q('.s-main'),t4);
    var bz=q('.bezel');bz.style.opacity=r(p,.30,.46);
    q('.pz-ph').style.setProperty('--rad',(mob?30:42)+'px');
    var t5=ez(r(p,.74,.92)),dx=(mob?50:145)*t5;
    set(q('.s-meal'),t5,'translateX('+(-dx)+'px) rotate('+(-8*t5)+'deg) scale('+(mob?.86:.94)+')');
    set(q('.s-mind'),t5,'translateX('+dx+'px) rotate('+(8*t5)+'deg) scale('+(mob?.86:.94)+')');
    var t6=r(p,.76,.94),o=q('.pz-coach');set(o,t6,(mob?'':'translateY(-50%) ')+'translateY('+(30*(1-t6))+'px)');o.classList.toggle('on',t6>.5);
  }
  function wap(s,p){var q=function(c){return s.querySelector(c)};
    var a=r(p,0,.14),b=r(p,.24,.36);set(q('.pz-q'),Math.min(a,1-b),'scale('+lp(.96,1,a)+')');
    var o=ez(r(p,.22,.5)),z=ez(r(p,.22,.8));set(q('.w-office'),o,'scale('+lp(1.28,1,z)+')');
    var v=r(p,.58,.82);q('.pz-veil').style.opacity=v;
    var pn=ez(r(p,.62,.86));set(q('.w-panel'),pn,(mob?'':'translateY(-50%) ')+'translateX('+((rtl?-1:1)*60*(1-pn))+'px)');
    var t=r(p,.72,.94),e=q('.pz-wtxt');set(e,t,(mob?'':'translateY(-50%) ')+'translateY('+(30*(1-t))+'px)');e.classList.toggle('on',t>.5);
  }
  function dst(s,p){var q=function(c){return s.querySelector(c)};
    var o=ez(r(p,.06,.46));var iy=lp(42,0,o),ix=lp(mob?36:44,0,o);
    q('.d-open').style.clipPath='inset('+iy+'% '+ix+'% round '+lp(400,0,o)+'px)';
    set(q('.d-light'),r(p,.5,.68));
    var t=r(p,.62,.88),e=q('.pz-dtxt');set(e,t,(mob?'':'translateY(-50%) ')+'translateY('+(30*(1-t))+'px)');e.classList.toggle('on',t>.5);
    var f=ez(r(p,.66,.92));set(q('.d-phones'),f,(mob?'translateX(-50%) ':'translateY(-50%) ')+'translateY('+(80*(1-f))+'px)');
  }
  function day(s,p){var bg=s.querySelectorAll('.y-bg'),sc=s.querySelectorAll('.y-ph .sc'),stp=s.querySelectorAll('.y-step');
    var w=[1-r(p,.30,.40),Math.min(r(p,.30,.40),1-r(p,.63,.73)),r(p,.63,.73)];
    for(var i=0;i<3;i++){var o=w[i];bg[i].style.opacity=o;bg[i].style.transform='scale('+lp(1.08,1,cl(o))+')';sc[i].style.opacity=i?o:1;
      if(i==0)sc[0].style.opacity=1;stp[i].style.opacity=o;stp[i].style.transform=(mob?'':'translateY(-50%) ')+'translateY('+(24*(1-o))+'px)';}
    sc[1].style.opacity=r(p,.30,.40);sc[2].style.opacity=r(p,.63,.73);
  }
  function two(s,p){var q=function(c){return s.querySelector(c)};
    var o=ez(r(p,.30,.72));
    var ph=mob?{w:Math.min(W*.5,220)}:{w:Math.min(H*.6*0.43,300)};ph.h=ph.w/0.43;
    var top0=mob?H-ph.h-H*.05:H*.34,left0=(W-ph.w)/2;
    var wide=mob?{w:W*.92,h:W*.92*.625}:{w:Math.min(W*.86,1300),h:Math.min(W*.86,1300)*.625};
    if(!mob&&wide.h>H*.6){wide.h=H*.6;wide.w=wide.h/.625}
    var top1=mob?H*.42:H*.3,left1=(W-wide.w)/2;
    var T=lp(top0,top1,o),L=lp(left0,left1,o),w=lp(ph.w,wide.w,o),h=lp(ph.h,wide.h,o);
    q('.t-frame').style.clipPath='inset('+T+'px '+(W-L-w)+'px '+(H-T-h)+'px '+L+'px round '+lp(34,14,o)+'px)';
    var ap=q('.t-app');ap.style.inset='auto';ap.style.left=left0+'px';ap.style.top=top0+'px';ap.style.width=ph.w+'px';ap.style.height=ph.h+'px';ap.style.opacity=1-r(p,.42,.6);
    var bo=q('.t-bo');bo.style.inset='auto';bo.style.left=L+'px';bo.style.top=T+'px';bo.style.width=w+'px';bo.style.height=h+'px';bo.style.opacity=r(p,.42,.6);
    q('.t-a').style.opacity=1-r(p,.3,.42);q('.t-b').style.opacity=r(p,.55,.7);q('.t-cap').style.opacity=r(p,.7,.85);
  }
  var fn={'pz-hero':hero,'pz-wap':wap,'pz-dst':dst,'pz-day':day,'pz-two':two},tick=false;
  function frame(){tick=false;st.forEach(function(s){if(!vis(s))return;var p=prog(s);for(var k in fn)if(s.classList.contains(k))fn[k](s,p)})}
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
  size();frame();addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){size();req()});
  new MutationObserver(function(){size();req()}).observe(document.documentElement,{attributes:true,attributeFilter:['dir','data-lang']});
})();
