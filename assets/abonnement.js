/* Coach Fi Jibi — page d'abonnement : formule, moyen de paiement, e-mail, code partenaire.
   Fonction Supabase « abonnement » :
   GET  /abonnement/moyens -> {moyens:[...]} : ces moyens fonctionnent ; konnect, flouci, clictopay et virement sont toujours affichés, les autres disent « Disponible bientôt »
   POST /abonnement/creer {email, plan, partenaire, moyen, source} -> {link} (Konnect, Flouci) ou {virement:{ref, montant, plan, titulaire, banque, rib, iban, bic}, mail}
   Retour du paiement : ?ok=1 / ?ok=0 */
{
  const C = window.POLVATN_CONFIG || {};
  const live = !!C.supabaseUrl;
  const SUP = 'support@' + (location.hostname.replace(/^www\./, '') || 'polva.tn');
    const lang = () => document.documentElement.dataset.lang || 'fr';
  const T = {
    fr: { email: 'Adresse e-mail invalide.', terms: 'Accepte les conditions de vente pour continuer.', wait: 'Ouverture du paiement sécurisé…',
          fail: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant ou écris à ' + SUP + '.', demo: 'Aperçu : aucun paiement réel.',
          moyen: 'Ce moyen de paiement n’est plus disponible. Choisis-en un autre.', trop: 'Tu as déjà des commandes par virement en attente. Écris à ' + SUP + '.',
          choose: 'Choisis un moyen de paiement.', soon: 'Ce moyen de paiement sera disponible bientôt.',
          nomail: 'Note bien ces coordonnées : l’e-mail n’a pas pu partir.', copied: 'Copié',
          vir: { titulaire: 'Titulaire', banque: 'Banque', rib: 'RIB', iban: 'IBAN', bic: 'BIC', ref: 'Référence à indiquer', montant: 'Montant' },
          plan: { '1': '1 mois', '3': '3 mois', '12': '12 mois' } },
    en: { email: 'Invalid e-mail address.', terms: 'Accept the terms of sale to continue.', wait: 'Opening secure payment…',
          fail: 'The payment could not start. Try again in a moment or write to ' + SUP + '.', demo: 'Preview: no real payment.',
          moyen: 'This payment method is no longer available. Choose another one.', trop: 'You already have bank-transfer orders pending. Write to ' + SUP + '.',
          choose: 'Choose a payment method.', soon: 'This payment method is coming soon.',
          nomail: 'Write these details down: the e-mail could not be sent.', copied: 'Copied',
          vir: { titulaire: 'Account holder', banque: 'Bank', rib: 'RIB', iban: 'IBAN', bic: 'BIC', ref: 'Reference to include', montant: 'Amount' },
          plan: { '1': '1 month', '3': '3 months', '12': '12 months' } },
    tn: { email: 'الإيمايل موش صحيح.', terms: 'لازم توافق على شروط البيع باش تكمّل.', wait: 'قاعدين نحلّو صفحة الخلاص…',
          fail: 'الخلاص ما نجمش يبدا. عاود جرّب بعد شوية ولا ابعث لـ ' + SUP + '.', demo: 'نسخة تجريبية: حتى خلاص حقيقي.',
          moyen: 'طريقة الخلاص هاذي ما عادش موجودة. اختار وحدة أخرى.', trop: 'عندك طلبات بالفيرمون مازالت تستنّى. ابعث لـ ' + SUP + '.',
          choose: 'اختار طريقة الخلاص.', soon: 'طريقة الخلاص هاذي قريب تكون متوفّرة.',
          nomail: 'اكتب المعلومات هاذي: الإيمايل ما خرجش.', copied: 'تنسخ',
          vir: { titulaire: 'صاحب الحساب', banque: 'البنك', rib: 'RIB', iban: 'IBAN', bic: 'BIC', ref: 'المرجع اللي تكتبو', montant: 'المبلغ' },
          plan: { '1': 'شهر', '3': '3 شهور', '12': '12 شهر' } }
  };
  const t = (k) => (T[lang()] || T.fr)[k];
  const api = (p) => C.supabaseUrl + C.route.replace(/\/creer$/, '/' + p);

  /* Tous les moyens prévus sont affichés. Ceux que le serveur annonce (GET /moyens) fonctionnent ;
     les autres affichent « Disponible bientôt » quand on les choisit, et aucune commande ne part. */
  let open = [];
  const box = document.getElementById('pay-choices');
  const mark = () => { if (!box) return;
    box.querySelectorAll('label[data-moyen]').forEach(l => {
      const ok = open.includes(l.dataset.moyen), sel = l.querySelector('input').checked;
      l.classList.toggle('off', !ok); l.querySelector('.soon').hidden = ok || !sel;
    });
    if (!box.querySelector('input:checked')) { const f = box.querySelector(`label[data-moyen="${open[0]}"] input`); if (f) f.checked = true; }
  };
  if (box) box.addEventListener('change', mark);
  if (live) fetch(api('moyens')).then(r => r.ok ? r.json() : { moyens: [] }).then(d => { open = Array.isArray(d.moyens) ? d.moyens : []; mark(); }).catch(mark);
  else mark();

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
    if (pre && C.plans[pre]) { const r = form.querySelector(`input[name=plan][value="${pre}"]`); if (r) r.checked = true; }
    form.addEventListener('change', refresh);
    document.addEventListener('langchange', refresh);
    refresh();
    

    const showVirement = (v, mailOk) => {
      const box = document.getElementById('vir-box'), rows = document.getElementById('vir-rows');
      rows.textContent = '';
      const L = t('vir');
      ['montant', 'ref', 'titulaire', 'banque', 'rib', 'iban', 'bic'].forEach(k => {
        if (!v[k] && v[k] !== 0) return;
        const d = document.createElement('div'), s = document.createElement('span'), b = document.createElement('b');
        s.textContent = L[k]; b.textContent = k === 'montant' ? `${v[k]} DT` : String(v[k]);
        d.append(s, b);
        if (k === 'rib' || k === 'ref' || k === 'iban') {
          const c = document.createElement('button'); c.type = 'button'; c.textContent = '⧉';
          c.setAttribute('aria-label', L[k]);
          c.addEventListener('click', () => navigator.clipboard?.writeText(String(v[k])).then(() => { c.textContent = t('copied'); }));
          d.append(c);
        }
        rows.append(d);
      });
      document.getElementById('vir-nomail').hidden = mailOk !== false;
      document.getElementById('vir-nomail').textContent = t('nomail');
      form.hidden = true; box.hidden = false; box.scrollIntoView({ block: 'start' });
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('sub-msg');
      const email = form.email.value.trim();
      msg.textContent = ''; msg.className = 'err'; form.email.removeAttribute('aria-invalid');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { form.email.setAttribute('aria-invalid', 'true'); form.email.focus(); msg.textContent = t('email'); return; }
      if (!form.terms.checked) { form.terms.focus(); msg.textContent = t('terms'); return; }
      const moyen = form.querySelector('input[name=moyen]:checked')?.value;
      if (!moyen) { msg.textContent = t('choose'); return; }
      if (!open.includes(moyen)) { msg.className = 'note'; msg.textContent = t('soon'); mark(); return; }
      const source = (() => { try { return JSON.parse(localStorage.getItem('ptn_utm') || 'null'); } catch (e) { return null; } })();
      const body = { email, plan: form.querySelector('input[name=plan]:checked').value, partenaire: form.partner.value.trim().toUpperCase(), moyen,
                     source: source ? { s: source.s, m: source.m, c: source.c } : null };
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; msg.className = 'note'; msg.textContent = t('wait');
      try {
        const r = await fetch(C.supabaseUrl + C.route, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (d.virement) { btn.disabled = false; msg.textContent = ''; showVirement(d.virement, d.mail); return; }
        if (!r.ok || !d.link) throw new Error(d.erreur || r.status);
        location.href = d.link;
      } catch (err) {
        btn.disabled = false; msg.className = 'err';
        msg.textContent = err.message === 'moyen' ? t('moyen') : err.message === 'trop' ? t('trop') : t('fail');
      }
    });
  }
}
