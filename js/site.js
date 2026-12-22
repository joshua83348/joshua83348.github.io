{
  const yr = document.querySelectorAll('.yr');
  yr.forEach(e => { e.textContent = new Date().getFullYear(); });

  const fmt = v => {
    v = v.replace(/\D/g, '').slice(0, 10);
    if (v.length >= 7) return '(' + v.slice(0, 3) + ') ' + v.slice(3, 6) + '-' + v.slice(6);
    if (v.length >= 4) return '(' + v.slice(0, 3) + ') ' + v.slice(3);
    return v.length ? '(' + v : '';
  };

  document.querySelectorAll('form[data-stumpy], #estimate-form').forEach(form => {
    const phone = form.querySelector('input[type=tel]');
    const err = form.querySelector('.err');
    const ok = form.querySelector('#form-ok');
    const fail = form.querySelector('#form-fail');
    if (phone) phone.addEventListener('input', e => { e.target.value = fmt(e.target.value); if (err) err.style.display = 'none'; });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const missing = [...form.querySelectorAll('[required]')].find(f => !f.value.trim());
      if (missing) { missing.focus(); return; }
      if (phone && phone.value.replace(/\D/g, '').length !== 10) { if (err) err.style.display = 'block'; phone.focus(); return; }
      const btn = form.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(r => {
          if (!r.ok) throw new Error('bad');
          [...form.children].forEach(c => { if (c !== ok) c.style.display = 'none'; });
          ok.style.display = 'block';
          if (form.id === 'estimate-form' && typeof window.stumpysQuoteConversion === 'function') window.stumpysQuoteConversion();
        })
        .catch(() => {
          fail.style.display = 'block';
          if (btn) { btn.disabled = false; btn.textContent = 'Try again'; }
        });
    });
  });
}
