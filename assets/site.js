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
  const solid = () => top && top.classList.toggle('solid', scrollY > 8);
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
/* ===== « Plein jour » (refonte 2027) ===== */
/* Écrans de la nouvelle app dans la langue choisie */
{ const f=()=>{const L=document.documentElement.dataset.lang,sx=L==='tn'?'ar':L==='en'?'en':'fr';
  document.querySelectorAll('img[data-shot2]').forEach(i=>{const s=`assets/img/app-pj/${i.dataset.shot2}-${sx}.webp`;if(!i.src.endsWith(s))i.src=(i.getAttribute('src').startsWith('../')?'../':'')+s;});};
  document.addEventListener('langchange',f);f(); }
/* Accueil : la photo et l'écran changent au défilement (Coach Fi Jibi, WA Patron, Destination) */
(function(){const st=document.getElementById('story');if(!st)return;const hero=st.closest('.hero');
  const set=i=>st.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('on',+e.dataset.s===i));
  const q=new URLSearchParams(location.search);if(q.has('s')){set(+q.get('s'));return;}
  const still=matchMedia('(max-width:900px),(max-height:640px),(prefers-reduced-motion:reduce)');
  let i=0,auto=null;
  const tick=()=>{if(still.matches){return;}const r=hero.getBoundingClientRect(),tot=hero.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/Math.max(1,tot)));set(Math.min(2,Math.floor(p*2.999)));};
  addEventListener('scroll',tick,{passive:true});tick();
  /* Téléphone : défilement automatique toutes les 3,5 s (sauf mouvement réduit) */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){auto=setInterval(()=>{if(!still.matches)return;i=(i+1)%3;set(i);},3500);}
})();
