/* POLVA TN — langue (français / tunisien) et menu mobile */
{
  const root = document.documentElement;
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l === 'tn' ? 'ar-TN' : 'fr';
    root.dir = l === 'tn' ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
    try { localStorage.setItem('polvatn-lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  };
  let start = 'fr';
  try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('polvatn-lang') || 'fr'; } catch (e) {}
  setLang(start === 'tn' ? 'tn' : 'fr');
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
  const solid = () => top && top.classList.toggle('solid', scrollY > 40 || !document.querySelector('.hero'));
  solid(); addEventListener('scroll', solid, { passive: true });
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));
  const shots = () => { const ar = document.documentElement.dataset.lang === 'tn';
    document.querySelectorAll('img[data-shot]').forEach(i => { const s = `assets/img/app/${i.dataset.shot}-${ar ? 'ar' : 'fr'}.webp`; if (!i.src.endsWith(s)) i.src = (i.getAttribute('src').startsWith('../') ? '../' : '') + s; }); };
  document.addEventListener('langchange', shots); shots();
}

/* Offres pas encore ouvertes : « Disponible bientôt » au clic, aucune commande */
document.querySelectorAll('[data-soon]').forEach(b => b.addEventListener('click', () => {
  const tn = document.documentElement.dataset.lang === 'tn';
  const m = document.querySelector('.soon-msg');
  const txt = tn ? 'قريب يكون متوفّر. ابعثلنا إيمايل ونعلموك كي يخرج.' : 'Disponible bientôt. Écris-nous et nous te préviendrons du lancement.';
  if (m) { m.textContent = txt; m.className = 'note soon-msg ok'; }
  b.querySelectorAll('[data-l]').forEach(s => { s.textContent = s.dataset.l === 'tn' ? 'قريب' : 'Disponible bientôt'; });
}));

/* Guide d'installation : Android / iPhone (iPhone choisi d'office sur un iPhone) */
{
  const tabs = document.querySelectorAll('.seg [data-os]');
  const show = (os) => { tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.os === os))); document.querySelectorAll('.isteps').forEach(g => g.hidden = g.dataset.os !== os); };
  tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.os)));
  if (tabs.length && /iPhone|iPad|iPod/.test(navigator.userAgent)) show('iphone');
}
