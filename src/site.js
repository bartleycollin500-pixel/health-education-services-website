// Small enhancements; every page still works without JavaScript.
{
  // Nursing level tabs
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.lvl');
  // Profession hero preview card follows the level tab and the state filter.
  const hst = document.getElementById('hst');
  const cards = document.querySelectorAll('.pc');
  const sync = () => {
    const on = document.querySelector('.tab[aria-pressed=true]');
    const l = on ? on.dataset.l : '0', st = hst ? hst.value : '';
    cards.forEach(c => { c.hidden = !(c.dataset.l === l && c.dataset.st === st); });
  };
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-pressed', x === t));
    panels.forEach(p => { p.hidden = p.dataset.l !== t.dataset.l; });
    sync();
  }));
  if (hst) hst.addEventListener('change', () => {
    sync();
    // Keep the state requirements section below in step.
    // The state requirements section below follows; a state it doesn't cover yet shows "coming soon".
    const st = document.getElementById('st');
    if (st) { st.value = [...st.options].some(o => o.value === hst.value) ? hst.value : 'other'; st.dispatchEvent(new Event('change')); }
  });

  // Exam finder filter
  const sel = document.getElementById('prof');
  if (sel) sel.addEventListener('change', () => {
    document.querySelectorAll('#exams tr').forEach(r => { r.hidden = !!sel.value && r.dataset.prof !== sel.value; });
  });

  // Home role picker: go to the profession's page, with the chosen goal highlighted.
  const pk = document.getElementById('picker');
  if (pk) {
    const prof = document.getElementById('pk-prof'), goal = document.getElementById('pk-goal'), go = document.getElementById('pk-go');
    const label = () => { const o = prof.selectedOptions[0]; go.innerHTML = (prof.value ? 'View the ' + o.textContent.replace(/ \(.*\)$/, '') + ' track' : 'View my track') + ' &rarr;'; };
    prof.addEventListener('change', label);
    pk.addEventListener('submit', e => {
      if (!prof.value) return;
      e.preventDefault();
      location.href = '/' + prof.value + '/?goal=' + goal.value + '#' + goal.value;
    });
  }

  // Profession pages: mark the section chosen on the home page.
  const g = new URLSearchParams(location.search).get('goal');
  const sec = g && document.getElementById(g);
  if (sec) document.querySelectorAll('.subnav a').forEach(a => { if (a.hash === '#' + g) a.setAttribute('aria-current', 'true'); });

  // Profession pages: switch profession.
  const sw = document.getElementById('sw');
  if (sw) sw.addEventListener('change', () => { if (sw.value) location.href = '/' + sw.value + '/'; });

  // Profession pages: state renewal lookup. Without JavaScript every state shows.
  const st = document.getElementById('st');
  if (st) {
    const outs = document.querySelectorAll('.state-out');
    const show = () => outs.forEach(o => { o.hidden = o.dataset.st !== st.value; });
    show();
    st.addEventListener('change', show);
    // Picking a state in the lower box updates the top "Your state" filter too.
    st.addEventListener('change', () => {
      if (!hst || hst.value === st.value || ![...hst.options].some(o => o.value === st.value)) return;
      hst.value = st.value; sync();
    });
    // Start both boxes on the same state.
    if (hst && [...st.options].some(o => o.value === hst.value)) { st.value = hst.value; show(); }
  }

  // Organizations quote form: preselect the package or request type from the link that was clicked.
  const qs = new URLSearchParams(location.search), qp = document.getElementById('q-pkg'), qn = document.getElementById('q-need');
  if (qp && qs.get('package') && [...qp.options].some(o => o.value === qs.get('package'))) qp.value = qs.get('package');
  if (qn && qs.get('request') === 'syllabus') qn.value = 'Sample syllabus';

  // Contact form: preselect a tutoring program passed as ?program= from the Tutoring page.
  const pg = document.getElementById('pg'), pq = qs.get('program');
  if (pg && pq && [...pg.options].some(o => o.value === pq)) { pg.value = pq; const nd = document.getElementById('nd'); if (nd) nd.value = 'Exam prep and tutoring'; }

  // Exam finder: preselect a profession passed as ?prof=
  const pp = new URLSearchParams(location.search).get('prof');
  if (sel && pp && [...sel.options].some(o => o.value === pp)) { sel.value = pp; sel.dispatchEvent(new Event('change')); }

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
      ok.textContent = 'Sorry, that did not send. Please call (786) 623-7097 or email info@bseducation.org.';
    }
    ok.hidden = false;
  });
}

// Home hero preview: switch between license tabs (arrow keys move between tabs).
(() => {
  const tabs = [...document.querySelectorAll('.mock-tabs [role=tab]')];
  if (!tabs.length) return;
  const pick = t => tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); } });
  });
})();
// Close the mobile menu when clicking outside it.
document.addEventListener('click', e => { const m = document.querySelector('.menu[open]'); if (m && !m.contains(e.target)) m.removeAttribute('open'); });

// Profession pages: choosing an exam chip updates the "Start ___ prep" button.
(() => {
  const cta = document.getElementById('exam-cta');
  const chips = document.querySelectorAll('.exam-pick [data-exam]');
  if (!cta || !chips.length) return;
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    cta.textContent = 'Start ' + c.dataset.cta + ' prep';
    cta.href = cta.dataset.base + '&exam=' + encodeURIComponent(c.dataset.exam) + '#finder';
  }));
})();
