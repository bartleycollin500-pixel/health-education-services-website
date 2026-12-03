// Small enhancements; every page still works without JavaScript.
{
  // Nursing level tabs
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.lvl');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-pressed', x === t));
    panels.forEach(p => { p.hidden = p.dataset.l !== t.dataset.l; });
  }));

  // Exam finder filter
  const sel = document.getElementById('prof');
  if (sel) sel.addEventListener('change', () => {
    document.querySelectorAll('#exams tr').forEach(r => { r.hidden = !!sel.value && r.dataset.prof !== sel.value; });
  });

  // Contact form: posts to the form service set in data-endpoint once hosting is chosen.
  const form = document.getElementById('cf');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const ok = document.getElementById('ok');
    const endpoint = form.dataset.endpoint;
    if (!endpoint) { ok.textContent = 'Thanks. Online messages open soon; until then please call (555) 014-2290.'; ok.hidden = false; return; }
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      ok.textContent = res.ok ? 'Thanks, your message was sent. We reply within one business day.' : 'Sorry, that did not send. Please try again or call us.';
    } catch { ok.textContent = 'Sorry, that did not send. Please try again or call us.'; }
    ok.hidden = false;
    if (ok.textContent.startsWith('Thanks, your')) form.reset();
  });
}
