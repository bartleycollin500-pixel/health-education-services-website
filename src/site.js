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

  // Contact form: submits to Netlify Forms in the background and shows a confirmation.
  const form = document.getElementById('cf');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const ok = document.getElementById('ok');
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      ok.textContent = 'Thanks, your message was sent. We reply within one business day.';
      form.reset();
    } catch {
      ok.textContent = 'Sorry, that did not send. Please call (786) 623-7097 or email bartleycollin500@gmail.com.';
    }
    ok.hidden = false;
  });
}
