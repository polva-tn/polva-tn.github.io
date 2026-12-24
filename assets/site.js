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
