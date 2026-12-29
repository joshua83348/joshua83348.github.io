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
    const subject = form.elements['subject'];
    const title = subject ? subject.value : '';
    if (phone) phone.addEventListener('input', e => { e.target.value = fmt(e.target.value); if (err) err.style.display = 'none'; });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const missing = [...form.querySelectorAll('[required]')].find(f => !f.value.trim());
      if (missing) { missing.focus(); return; }
      if (phone && phone.value.replace(/\D/g, '').length !== 10) { if (err) err.style.display = 'block'; phone.focus(); return; }
      const box = form.querySelector('#text-ok');
      if (box) form.elements['Text Consent'].value = box.checked ? box.dataset.yes : 'No';
      if (subject) { // email title, like "Customer Quote Request: Jane Smith, Tree Removal, 32223"; words typed all in lowercase get capitals
        const proper = t => /[A-Z]/.test(t) ? t : t.replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
        const val = n => proper((form.elements[n] ? form.elements[n].value : '').replace(/\s+/g, ' ').trim().slice(0, 45));
        const parts = [val('Name'), val('Service') || val('Position'), val('ZIP Code') || val('Address')].filter(Boolean);
        subject.value = title + (parts.length ? ': ' + parts.join(', ') : '');
      }
      const reply = form.elements['replyto'];
      if (reply) { // job form: Reply in the email goes to the applicant
        reply.value = form.elements['Email'].value.trim();
        reply.disabled = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply.value);
      }
      const data = new FormData(form);
      data.append('Date Sent', new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'long', timeStyle: 'short' }) + ' Eastern');
      if (data.has('Form')) { const kind = data.get('Form'); data.delete('Form'); data.append('Form', kind); } // last line of the email
      if (data.has('Page')) { // quote emails: the order sales asked for, page name last
        try { const from = sessionStorage.getItem('stumpysFrom'); if (from) data.append('Came From', from); } catch (e) {} // set by the printed pieces' short links (piece word + design number, such as /flyer1; older /mailer, /hanger, /card, /businesscard stay live); gone when the tab closes
        const order = ['Name', 'Phone', 'Service', 'Address', 'City', 'State', 'ZIP Code', 'Stump Details', 'Estimated Price Range', 'Message', 'Text Consent', 'Date Sent', 'Came From', 'Page'];
        if (data.has('Stump Details')) data.delete('Service'); // the stump estimator says it in the title
        order.forEach(k => { if (data.has(k)) { const v = data.get(k); data.delete(k); data.append(k, v); } });
      }
      const btn = form.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(r => r.json().then(d => {
          if (!r.ok || d.success !== true) throw new Error('bad'); // the form service can say no inside a normal answer
          [...form.children].forEach(c => { if (c !== ok) c.style.display = 'none'; });
          ok.style.display = 'block';
          ok.scrollIntoView({ block: 'center' }); // the form just got much shorter, so bring the message into view
          if (form.id === 'estimate-form' && typeof window.stumpysQuoteConversion === 'function') window.stumpysQuoteConversion();
        }))
        .catch(() => {
          fail.style.display = 'block';
          fail.scrollIntoView({ block: 'center' });
          if (btn) { btn.disabled = false; btn.textContent = 'Try again'; }
        });
    });
  });
}

// Phone menu button: opens the top menu links; closes on a link tap, a tap outside, Escape, or a wider screen
{
  const top = document.querySelector('header.top');
  const btn = top && top.querySelector('.menu-btn');
  const menu = document.getElementById('site-menu');
  if (btn && menu) {
    const set = open => {
      top.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', e => { e.stopPropagation(); set(!top.classList.contains('menu-open')); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', e => { if (top.classList.contains('menu-open') && !top.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('menu-open')) { set(false); btn.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) set(false); });
  }
}
