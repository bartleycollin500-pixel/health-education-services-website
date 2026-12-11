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

  // Contact form: pre-fill from links across the site (?profession= ?interest= ?program= ?package= ?exam=).
  const cfm = document.getElementById('cf');
  if (cfm) {
    const rl = document.getElementById('rl'), nd = document.getElementById('nd'), pg = document.getElementById('pg'), ms = document.getElementById('ms'), b2b = document.getElementById('b2b');
    const has = (s, v) => s && [...s.options].some(o => o.value === v);
    const INT = { ce: 'Continuing education', exam: 'Exam prep and tutoring', tutoring: 'Exam prep and tutoring', organizations: 'Training for my organization', organization: 'Training for my organization', syllabus: 'Sample syllabus', enrollment: 'Enrolling in a course or program', 'ai-workshop': 'AI team workshop', 'ai-briefing': 'AI leadership briefing', 'nursing-school': 'Nursing school partnership' };
    const prof = qs.get('profession'), intr = qs.get('interest'), prog = qs.get('program'), pack = qs.get('package'), ex = qs.get('exam');
    if (prof) { const o = [...rl.options].find(o => o.dataset.s === prof || o.value === prof); if (o) rl.value = o.value; }
    const iv = INT[intr] || intr;
    if (has(nd, iv)) nd.value = iv;
    let line = '';
    if (has(pg, prog)) { pg.value = prog; nd.value = 'Exam prep and tutoring'; line = prog === 'Free 15-minute consult' ? "I'd like to book a free 15-minute consult." : `I'm interested in the ${prog} tutoring program.`; }
    if (pack) { if (!intr) nd.value = 'Training for my organization'; line = `I'd like team pricing and a syllabus for the ${pack} package.`; }
    if (ex) { if (!intr && !prog) nd.value = 'Exam prep and tutoring'; line = (line ? line + ' ' : '') + `I'm preparing for the ${ex}.`; }
    if (!line && nd.value === 'Sample syllabus' && intr) line = "I'd like a sample syllabus for my team.";
    if (!line && intr === 'enrollment') line = "I'd like to create an account and enroll.";
    if (line && ms && !ms.value) ms.value = line;
    // Organization fields show only for team requests; the tutoring program only for tutoring.
    const tut = document.getElementById('tut');
    const b2bShow = () => {
      b2b.hidden = !(['Training for my organization', 'Sample syllabus', 'AI team workshop', 'AI leadership briefing', 'Nursing school partnership'].includes(nd.value) || rl.value === 'Organization or school');
      tut.hidden = nd.value !== 'Exam prep and tutoring';
      if (tut.hidden) pg.value = '';
    };
    b2bShow(); nd.addEventListener('change', b2bShow); rl.addEventListener('change', b2bShow);
  }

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
      const team = !document.getElementById('b2b').hidden;
      ok.innerHTML = 'Thanks, your message was sent. What happens next: we\'ll reply from info@bseducation.org within one business day' + (team ? ' to set up a short call about your team.' : '.') + ' Meanwhile, <a href="' + (team ? '/ai-readiness/' : '/resources/') + '">' + (team ? 'see AI workshops for teams' : 'check CE requirements for your state') + '</a>.';
      ok.focus();
      form.reset(); document.getElementById('nd').dispatchEvent(new Event('change'));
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
// Mobile menu: close on outside click or Escape (focus goes back to the Menu button); opening moves focus to the first link.
(() => {
  const m = document.querySelector('.menu');
  if (!m) return;
  const btn = m.querySelector('summary');
  document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; btn.focus(); } });
  m.addEventListener('toggle', () => { if (m.open && matchMedia('(max-width:1379px)').matches) { const a = m.querySelector('.menu-panel a'); if (a) a.focus(); } });
})();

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
