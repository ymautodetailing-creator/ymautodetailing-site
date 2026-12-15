(() => {
  // ── Mobile menu ──────────────────────────────────────────
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('no-scroll', open);
  });

  // ── Services dropdown (click/tap + keyboard; hover handled in CSS) ──
  document.querySelectorAll('.has-dropdown').forEach((item) => {
    const btn = item.querySelector('.dropdown-toggle');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () =>
    document.querySelectorAll('.has-dropdown.open').forEach((i) => {
      i.classList.remove('open');
      i.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
    }),
  );
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-dropdown.open').forEach((i) => i.classList.remove('open'));
    if (header?.classList.contains('nav-open')) toggle.click();
  });

  // Header shadow once scrolled
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Quote form ───────────────────────────────────────────
  const form = document.querySelector('#quote');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  const setStatus = (msg, kind = '') => {
    status.textContent = msg;
    status.className = `form-status ${kind}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // honeypot: bots fill hidden fields

    // basic validation
    const missing = [...form.querySelectorAll('[required]')].filter((el) => !el.value.trim());
    form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    if (missing.length) {
      missing.forEach((el) => el.classList.add('invalid'));
      missing[0].focus();
      setStatus('Please fill in the required fields (marked *).', 'error');
      return;
    }

    const lines = [
      `Quote request from ${data.name}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      `Vehicle: ${data.vehicle} (${data.size})`,
      `Service: ${data.service}`,
      data.city && `Area: ${data.city}`,
      data.date && `Preferred date: ${data.date}`,
      data.message && `Notes: ${data.message}`,
    ].filter(Boolean);

    const key = form.dataset.web3forms;
    if (key) {
      // Email delivery via Web3Forms (free)
      submitBtn.disabled = true;
      setStatus('Sending…');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: key,
            subject: `New quote request: ${data.service} (${data.vehicle})`,
            from_name: 'YM Auto Detailing Website',
            replyto: data.email || undefined,
            ...data,
            botcheck: undefined,
          }),
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.message || 'Send failed');
        form.reset();
        setStatus("Thanks! Your request was sent. We'll get back to you shortly.", 'success');
      } catch (err) {
        setStatus('Sorry, something went wrong sending your request. Please call or text (407) 779-9257.', 'error');
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // No email service configured: open a pre-filled text message instead.
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `${form.dataset.sms}?&body=${body}`;
    setStatus('Opening your messages app with your request filled in. Just hit send! If nothing opened, please call or text (407) 779-9257.', 'success');
  });
})();
