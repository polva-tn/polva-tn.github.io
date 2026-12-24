/* Coach Fi Jibi — page d'abonnement : formule, e-mail, code partenaire, redirection vers le paiement (Konnect), retour ?ok=1 / ?ok=0
   Branché sur la fonction Supabase « abonnement » (POST /abonnement/creer {email, plan, partenaire} -> {link}). */
{
  const C = window.POLVATN_CONFIG || {};
  const live = !!C.supabaseUrl;
  const SUP = 'support@' + (location.hostname.replace(/^www\./, '') || 'polva.tn');
  const on = document.getElementById('online'); if (on && C.online) on.hidden = false;
  const lang = () => document.documentElement.dataset.lang || 'fr';
  const T = {
    fr: { email: 'Adresse e-mail invalide.', terms: 'Accepte les conditions de vente pour continuer.', wait: 'Ouverture du paiement sécurisé…',
          fail: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant ou écris à '+SUP+'.', demo: 'Aperçu : aucun paiement réel.',
          plan: { '1': '1 mois', '3': '3 mois', '12': '12 mois' } },
    tn: { email: 'الإيمايل موش صحيح.', terms: 'لازم توافق على شروط البيع باش تكمّل.', wait: 'قاعدين نحلّو صفحة الخلاص…',
          fail: 'الخلاص ما نجمش يبدا. عاود جرّب بعد شوية ولا ابعث لـ '+SUP+'.', demo: 'نسخة تجريبية: حتى خلاص حقيقي.',
          plan: { '1': 'شهر', '3': '3 شهور', '12': '12 شهر' } }
  };
  const t = (k) => (T[lang()] || T.fr)[k];

  /* Retour du paiement */
  const ok = new URLSearchParams(location.search).get('ok');
  if (ok === '1' || ok === '0') {
    const el = document.getElementById(ok === '1' ? 'ret-ok' : 'ret-ko');
    if (el) { el.hidden = false; requestAnimationFrame(() => document.getElementById('abonnement')?.scrollIntoView()); }
  }

  const form = document.getElementById('sub-form');
  if (form) {
    const total = document.getElementById('sum-total'), label = document.getElementById('sum-plan');
    const refresh = () => {
      const p = form.querySelector('input[name=plan]:checked')?.value || '3';
      total.textContent = `${C.plans[p]} DT`;
      label.textContent = t('plan')[p];
    };
    const pre = new URLSearchParams(location.search).get('formule');
    if (pre && C.plans[pre]) { const r = form.querySelector(`input[value="${pre}"]`); if (r) r.checked = true; }
    form.addEventListener('change', refresh);
    document.addEventListener('langchange', refresh);
    refresh();
    if (!live) document.getElementById('demo-note').hidden = false;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('sub-msg');
      const email = form.email.value.trim();
      msg.textContent = ''; msg.className = 'err'; form.email.removeAttribute('aria-invalid');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { form.email.setAttribute('aria-invalid', 'true'); form.email.focus(); msg.textContent = t('email'); return; }
      if (!form.terms.checked) { form.terms.focus(); msg.textContent = t('terms'); return; }
      const body = { email, plan: form.querySelector('input[name=plan]:checked').value, partenaire: form.partner.value.trim().toUpperCase(), source: (()=>{ try { return JSON.parse(localStorage.getItem('ptn_utm') || 'null'); } catch { return null; } })() };
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; msg.className = 'note'; msg.textContent = t('wait');
      if (!live) {
        msg.textContent = t('demo');
        setTimeout(() => { location.href = '?ok=1#abonnement'; }, 900);
        return;
      }
      try {
        const r = await fetch(C.supabaseUrl + C.route, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.link) throw new Error(d.erreur || r.status);
        location.href = d.link;
      } catch (err) {
        btn.disabled = false; msg.className = 'err'; msg.textContent = t('fail');
      }
    });
  }
}
