// One template for all 14 profession pages. Profession data lives in P below;
// the shared list (name, code, exams, needs) lives in content.js.
const { A, esc } = require('./content.js');
const { statusLine } = require('./approval.js');

// Verified state CE rules (checked Dec 4, 2026 on each board's site). Only Florida and Georgia so far.
const FL_NURSE = 'https://floridasnursing.gov/registered-nurse-renewal/';
const STATES = {
  nurses: {
    Florida: ['RNs and LPNs complete 24 contact hours every two years: 16 general hours, 2 Prevention of Medical Errors, 2 Florida Laws and Rules, 2 Human Trafficking and 2 Recognizing Impairment in the Workplace (every other renewal). Add 2 hours of Domestic Violence every third renewal and 1 hour of HIV/AIDS before the first renewal.', ['Medical errors', 'Laws and rules', 'Human trafficking', 'Impairment'], 'Florida Board of Nursing', FL_NURSE],
    California: ['RNs complete 30 contact hours every two years. Newly licensed RNs are exempt for their first two years except for 1 hour of implicit bias training. There is no limit on home-study hours.', ['Implicit bias (new licensees)'], 'California Board of Registered Nursing', 'https://www.rn.ca.gov/licensees/ce-renewal.shtml'],
    Georgia: ['RNs renew every two years with one of several options, such as 30 CE hours from a board-approved provider, national certification, or 500 practice hours verified by an employer. LPNs complete 20 CE hours from a board-approved provider or an accredited RN program. No specific topics are required.', [], 'Georgia Board of Nursing, Rule 410-13', 'https://rules.sos.ga.gov/gac/410-13'],
    Texas: ['RNs and LVNs complete 20 contact hours every two years in their area of practice, or hold a board-approved national certification. Every nurse must also complete the board\'s nursing jurisprudence and ethics CE, which certification cannot replace, plus any targeted topics that apply to their practice.', ['Jurisprudence and ethics'], 'Texas Board of Nursing', 'https://www.bon.texas.gov/education_continuing_education.asp.html'],
  },
  'physical-therapy': {
    Florida: ['PTs and PTAs complete 24 contact hours every two years, including 2 hours of Prevention of Medical Errors, plus 1 hour of HIV/AIDS before the first renewal.', ['Medical errors'], 'Florida Board of Physical Therapy', 'https://floridasphysicaltherapy.gov/physical-therapist-renewal/'],
    California: ['PTs and PTAs complete 30 hours every two years: 4 hours of Basic Life Support (hands-on), 2 hours of Ethics, Laws and Regulations, and 24 other hours. At the first renewal the total is 15 hours if you renew on time.', ['Basic Life Support', 'Ethics and law'], 'Physical Therapy Board of California', 'https://www.ptbc.ca.gov/licensees/continuing_competency/index.shtml'],
    Georgia: ['PTs and PTAs complete 30 hours every two years (renewal by December 31 of odd years), including at least 4 hours of Georgia Ethics and Jurisprudence. The board has proposed changes to these rules, so check before you renew.', ['Ethics and jurisprudence'], 'Georgia Board of Physical Therapy, Rule 490-4', 'https://rules.sos.ga.gov/gac/490-4'],
    'New York': ['PTs and PTAs complete 36 hours every three years from approved providers. No specific topics are required, and there is no limit on online hours.', [], 'NYSED Office of the Professions, PT CE FAQ', 'https://www.op.nysed.gov/professions/physical-therapists/continuing-education/faqs'],
    Texas: ['PTs complete 30 continuing competence units and PTAs 20, approved by the board, each renewal period.', [], 'Texas Board of PT Examiners rules, 22 TAC 341.2 (May 2026)', 'https://ptot.texas.gov/wp-content/uploads/2026/05/PTrules_2026.05.pdf'],
  },
  'occupational-therapy': {
    Florida: ['OTs and OTAs complete 26 contact hours every two years, including 2 hours of Prevention of Medical Errors and 2 hours of Laws and Rules. At least 14 hours must be live, and up to 12 can be home study.', ['Medical errors', 'Laws and rules'], 'Florida Board of Occupational Therapy', 'https://floridasoccupationaltherapy.gov/occupational-therapist-renewal/'],
    Georgia: ['OTs and OTAs complete 24 hours every two years (licenses expire March 31 of even years), including 12 hours on hands-on patient care and 2 hours of ethics. Up to 12 hours can be online or home study.', ['Ethics', 'Hands-on care'], 'Georgia Board of Occupational Therapy FAQ', 'https://sos.ga.gov/page/occupational-therapy-faq'],
  },
};

// Team members who teach each profession today. Everyone else shows "instructors being added".
const TEAM = {
  nurses: [['Pearl Harrison-Bartley, DNP', 'PH', '#0b5d47', 'Nursing'], ['Carmen Bartley, PhD, MSN, RN', 'CB', '#1f6fb2', 'Nursing', 'Registered nurse and educator with more than 35 years in acute care, oncology, hospice and home health. Former clinical instructor and current CPR instructor.'], ['Collin Bartley, AS, BA, MA, MS, EdS', 'CB', '#b4233c', 'Nursing students, study skills and DNP projects']],
  'physical-therapy': [['Camron Bartley, DPT', 'CB', '#7a4cc2', 'Physical therapy']],
  'occupational-therapy': [['Kathryn Bartley, MS-OT', 'KB', '#a16207', 'Occupational therapy']],
};

// Short exam name used in headings.
const EX = { nurses: 'NCLEX', 'physical-therapy': 'NPTE', 'occupational-therapy': 'NBCOT', pharmacists: 'NAPLEX', 'pharmacy-technicians': 'PTCE', radiology: 'ARRT', phlebotomy: 'phlebotomy certification', 'home-health': 'CNA exam', respiratory: 'NBRC', laboratory: 'ASCP', 'medical-assistants': 'CMA', 'speech-language': 'Praxis', dental: 'NBDHE', surgical: 'CST' };

// Who the headline names.
const FOR = { nurses: 'nurses', 'physical-therapy': 'PTs and PTAs', 'occupational-therapy': 'OTs and OTAs', pharmacists: 'pharmacists', 'pharmacy-technicians': 'pharmacy technicians', radiology: 'radiologic technologists', phlebotomy: 'phlebotomists', 'home-health': 'home health teams', respiratory: 'respiratory therapists', laboratory: 'lab professionals', 'medical-assistants': 'medical assistants', 'speech-language': 'SLPs', dental: 'dental teams', surgical: 'surgical technologists' };

// [audience, short name for "Not a ___?", clinical focus, [AI use cases]]
const P = {
  nurses: ['LPNs, RNs and advanced practice nurses', 'nurse', 'bedside assessment, medication safety, care coordination and nursing scope of practice', [
    ['Shift handoff and SBAR summaries', 'Organize patient status updates into clear SBAR handoffs, and check that critical changes are not dropped.'],
    ['Discharge education', 'Turn medication schedules and warning signs into readable handouts, including other languages.'],
    ['Care plan support', 'Compare nursing diagnoses and evidence-based care pathways for patients with several conditions.']]],
  'physical-therapy': ['physical therapists and PTAs', 'PT', 'rehab workflows, functional outcome tracking and PT scope of practice', [
    ['Faster SOAP and progress notes', 'Turn structured session observations into draft evaluations, daily notes and discharge summaries you review and sign.'],
    ['Home exercise programs', 'Write plain-language exercise instructions matched to literacy level, language and the equipment at home.'],
    ['Evidence and protocol summaries', 'Summarize clinical practice guidelines and rehab studies for complex cases, then check them against the source.']]],
  'occupational-therapy': ['occupational therapists and OTAs', 'OT', 'ADL independence, sensory strategies, adaptive equipment and OT scope of practice', [
    ['Functional goals and evaluations', 'Turn ADL assessments and home safety observations into measurable functional goals.'],
    ['Activity modifications', 'Brainstorm graded task adaptations and sensory strategies for pediatric, neuro or older adult clients.'],
    ['Caregiver and school guides', 'Draft jargon-free carryover instructions for families, teachers and care teams.']]],
  pharmacists: ['pharmacists', 'pharmacist', 'pharmacotherapy, interaction screening, MTM and patient counseling', [
    ['MTM summaries', 'Organize comprehensive medication reviews and polypharmacy action plans for prescribers and patients.'],
    ['Literature and guideline summaries', 'Compare trial endpoints, dosing adjustments and guideline updates, then verify against primary sources.'],
    ['Counseling scripts', 'Write plain-language explanations for high-alert medications, inhalers and injectables.']]],
  'pharmacy-technicians': ['pharmacy technicians', 'pharmacy technician', 'dispensing accuracy, inventory, sterile compounding and technician scope of practice', [
    ['Calculation practice', 'Generate dosage and compounding calculation drills with worked answers to check your math.'],
    ['Inventory and workflow checklists', 'Draft checklists for counts, expiring stock and recalls that your pharmacist reviews.'],
    ['Spotting AI errors in pharmacy software', 'Learn where automated checks and AI suggestions miss look-alike, sound-alike drugs.']]],
  radiology: ['radiologic technologists', 'radiologic technologist', 'positioning, radiation safety, image quality and modality protocols', [
    ['AI image triage', 'How AI flags and prioritizes studies, and what a technologist should still check.'],
    ['Protocol quick references', 'Turn department protocols into short positioning and technique reference cards.'],
    ['Patient prep instructions', 'Write clear prep and contrast instructions in plain language and other languages.']]],
  phlebotomy: ['phlebotomists', 'phlebotomist', 'venipuncture, specimen handling, order of draw and patient safety', [
    ['Order of draw and tube guides', 'Build quick-reference guides from your lab\'s requirements and check them against the source.'],
    ['Patient communication', 'Practice calming scripts for anxious, pediatric and hard-stick patients.'],
    ['Labeling and error prevention', 'How AI-assisted labeling and tracking systems work, and where errors still happen.']]],
  'home-health': ['home health aides, CNAs, home health nurses and agencies', 'home health worker', 'safe transfers, fall prevention, dementia care and visit documentation', [
    ['Visit notes', 'Turn quick visit observations into clear notes your supervisor reviews.'],
    ['Family care instructions', 'Write simple care and safety instructions for families and caregivers.'],
    ['Remote monitoring alerts', 'What AI-powered monitoring devices flag in the home, and when to call the nurse.']]],
  respiratory: ['respiratory therapists', 'respiratory therapist', 'mechanical ventilation, ABG interpretation, airway management and pulmonary diagnostics', [
    ['Ventilator weaning summaries', 'Summarize breathing trial results and ABG trends into clear updates for the ICU team.'],
    ['COPD and asthma action plans', 'Write personalized inhaler technique steps and zone-based action plans for patients.'],
    ['Case simulation and review', 'Work through ARDS, neonatal and cardiopulmonary scenarios step by step.']]],
  laboratory: ['medical laboratory scientists and technicians', 'lab professional', 'quality control, test methods, safety and result reporting', [
    ['AI in the lab', 'How AI supports digital microscopy and result flagging, and how to verify what it reports.'],
    ['QC troubleshooting', 'Use AI to organize QC trends and possible causes, then confirm against your procedures.'],
    ['Procedure summaries', 'Turn long SOPs into short bench references that you check against the source.']]],
  'medical-assistants': ['medical assistants', 'medical assistant', 'vitals, injections, EKGs, scheduling and patient communication', [
    ['Ambient scribe basics', 'How AI scribes capture visits, and what the MA should check before the note is signed.'],
    ['Patient messages', 'Draft clear replies and reminders for the provider to review.'],
    ['Front-office workflows', 'Use AI for scheduling and intake without exposing patient information.']]],
  'speech-language': ['speech-language pathologists and SLPAs', 'SLP', 'articulation, dysphagia, AAC and cognitive-communication therapy', [
    ['Therapy stimuli and word lists', 'Generate age-appropriate targets, minimal pairs and reading passages built around client interests.'],
    ['Evaluation and IEP reports', 'Turn test scores and language samples into draft reports that are easy for parents to read.'],
    ['Dysphagia and diet texture handouts', 'Create clear IDDSI-aligned food and liquid guides for patients and caregivers.']]],
  dental: ['dental hygienists, assistants and dental teams', 'dental professional', 'periodontal care, infection control, radiography and chairside communication', [
    ['Treatment plan explanations', 'Turn periodontal charting and treatment recommendations into clear summaries for patients.'],
    ['Insurance narratives', 'Draft clinical narratives for scaling and root planing and other claims, reviewed by the clinician.'],
    ['Home care guides', 'Customize post-op and oral hygiene instructions for each patient\'s risks.']]],
  surgical: ['surgical technologists and sterile processing staff', 'surgical technologist', 'sterile technique, instrumentation, case preparation and OR safety', [
    ['Preference card upkeep', 'Organize surgeon preference cards and flag outdated items for review.'],
    ['Instrument and procedure study', 'Quiz yourself on instruments and procedure steps with AI-made flashcards you verify.'],
    ['AI in the OR', 'How instrument tracking and AI video tools are used in surgery, and their limits.']]],
};


// Hours per renewal for the hero preview card, from the verified rules in STATES.
// Keys: state -> { level or 'all': hours }, plus cycle length in years.
const HRS = {
  nurses: { Florida: { LPN: 24, RN: 24 }, Georgia: { LPN: 20, RN: 30 }, Texas: { LPN: 20, RN: 20 }, California: { RN: 30 } },
  'physical-therapy': { Florida: { all: 24 }, Georgia: { all: 30 }, California: { all: 30 }, 'New York': { all: 36, years: 3 }, Texas: { all: 30 } },
  'occupational-therapy': { Florida: { all: 26 }, Georgia: { all: 24 } },
};
// Per nursing level: [code, exam, AI case]. Other professions use one panel.
const NLEV = [['LPN', 'NCLEX-PN', 'Check an AI-drafted medication pass reminder against the MAR before you act on it.'],
  ['RN', 'NCLEX-RN', 'Check an AI-drafted discharge note for medication errors before it reaches the patient.'],
  ['APN', 'NP boards', 'Compare an AI-suggested differential diagnosis with your own assessment and the evidence.']];
const IC = {
  ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 6.5V10l2.5 1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};
// Professions without verified rules still get the state filter, with these states.
const DEFAULT_STATES = ['Florida', 'Georgia', 'California', 'New York', 'Texas'];
const stateOrder = s => { const k = STATES[s] ? Object.keys(STATES[s]) : DEFAULT_STATES; const launch = ['Florida', 'Georgia'].filter(x => k.includes(x)); return [launch, k.filter(x => !launch.includes(x)).sort()]; };

// Hero preview card: one panel per (level, state); site.js shows the selected one.
const heroCard = (a, ai) => {
  const st = STATES[a.s] || {};
  const [launch, rest] = stateOrder(a.s);
  const states = [...launch, ...rest];
  const levels = a.levels ? NLEV.map((l, i) => [i, ...l]) : [[0, a.c, EX[a.s], `${ai[0][0]}: ${ai[0][1]}`]];
  const defL = a.levels ? 1 : 0, defS = states[0] || '';
  const panel = ([i, code, exam, aiCase], state) => {
    const h = state && HRS[a.s] && HRS[a.s][state] ? (HRS[a.s][state][a.levels ? code : 'all']) : null;
    const yrs = (HRS[a.s] && HRS[a.s][state] && HRS[a.s][state].years) || 2;
    const topics = state && st[state] ? st[state][1] : [];
    const done = h ? Math.round(h * 0.7) : 0;
    const ready = [64, 72, 58][i % 3];
    const fl = state === 'Florida' && a.s === 'nurses';
    return `<div class="mock-body pc" data-l="${i}" data-st="${state}"${i === defL && state === defS ? '' : ' hidden'}>
    <p class="mock-k">My license renewal</p>
    <div class="mock-row"><b>${state ? state + ' ' : ''}${code}</b>${h ? `<span class="mock-tag">${yrs}-year cycle</span>` : ''}</div>
    ${h ? `<div class="mock-bar" role="img" aria-label="${done} of ${h} hours complete"><span style="width:${Math.round(done / h * 100)}%"></span></div><p class="mock-num"><b>${done} of ${h}</b> hours</p>
    ${topics.length ? `<ul class="mock-list">${topics.map((t, j) => `<li${j < topics.length - 1 ? ' class="done"' : ''}>${j < topics.length - 1 ? IC.ok : IC.clock}${esc(t)} <span>${j < topics.length - 1 ? 'Done' : 'In progress'}</span></li>`).join('')}</ul>` : `<p class="mock-num">No specific topics required.</p>`}`
      : `<p class="mock-num">${state ? `${state} renewal rules for ${a.levels ? code + 's' : FOR[a.s]} are being added. Check your board before you renew.` : 'State renewal rules for this profession are being added.'}</p>`}
    <p class="mock-appr">${IC.clock}<span>${fl ? 'B&amp;S provider approval with the Florida Board of Nursing: in progress' : 'Approval status is shown on each course before you enroll'}</span></p>
    <p class="mock-k" style="margin-top:14px">${esc(exam)} prep readiness</p>
    <div class="mock-bar"><span style="width:${ready}%"></span></div><p class="mock-num"><b>${ready}%</b> on your last practice set</p>
    <div class="mock-ai"><span class="mock-badge">AI case</span><p>${esc(aiCase)}</p></div>
   </div>`;
  };
  return `<figure class="mock prof-mock" aria-label="Illustrative preview of the B&amp;S learning platform for ${esc(a.n.toLowerCase())}">
   <div class="mock-top"><span class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>learn.bseducation.org</span></div>
   ${levels.map(l => (states.length ? states : ['']).map(stt => panel(l, stt)).join('')).join('')}
   <figcaption>Illustrative preview with sample progress. Individual course approval status is shown prior to enrollment.</figcaption>
  </figure>`;
};

// Role tabs (nursing) and a compact state filter under the hero.
const roleBar = a => {
  const [launch, rest] = stateOrder(a.s);
  const sel = launch.length || rest.length ? `<label class="hst"><span>Your state</span><select id="hst">${launch.length ? `<optgroup label="Launch states">${launch.map(k => `<option>${k}</option>`).join('')}</optgroup>` : ''}${rest.length ? `<optgroup label="More states">${rest.map(k => `<option>${k}</option>`).join('')}</optgroup>` : ''}</select></label>` : '';
  if (!a.levels && !sel) return '';
  return `<div class="rolebar">${a.levels ? `<div class="tabs" role="group" aria-label="Nursing level">${a.levels.map((l, i) => `<button class="tab" data-l="${i}" aria-pressed="${i == 1}">${l[0]}</button>`).join('')}</div>` : ''}${sel}</div>`;
};


// Profession-specific CE cards: [tag, extra class, title, text (HTML), optional [link text, href], approvalStatus].
const CE_CARDS = {
  nurses: [
    ['Coming soon', '', 'Contact hours for license renewal', 'Florida\'s mandatory renewal topics: Prevention of Medical Errors, Human Trafficking, and Laws and Rules. See the topic list and join the waitlist.', ['Join the waitlist', '/nurses/#notify-signup'], 'pending'],
    ['Taking requests', ' live', 'Specialty certification prep', 'Exam readiness and clinical review for CCRN, CEN and Med-Surg certification, with a nurse tutor.', ['Request a tutor', '/tutoring/'], 'professional-development'],
    ['Taking requests', ' live', 'Clinical AI and bedside skills refreshers', 'Practical workshops for individuals and teams on clinical AI and bedside skills.', ['Ask about a workshop', '/contact/'], 'professional-development'],
  ],
};

const states = s => {
  const st = STATES[s];
  if (!st) return `<div class="card"><p>State-by-state renewal rules for this profession are coming soon. Until then, check your state board before you enroll, or <a href="#contact">ask us</a>.</p></div>`;
  return `<div class="card statebox"><label for="st">Check your state's renewal requirements</label><select id="st">${Object.keys(st).sort().map(k => `<option value="${k}"${k === (st.Florida ? 'Florida' : Object.keys(st).sort()[0]) ? ' selected' : ''}>${k}</option>`).join('')}<option value="other">Another state (coming soon)</option></select>
  ${Object.entries(st).sort().map(([k, v]) => `<div class="state-out" data-st="${k}"><h3>${k}</h3><p>${esc(v[0])}</p>${v[1].length ? `<div class="chips">${v[1].map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}<p class="note">Source: <a href="${v[3]}" rel="noopener" target="_blank">${esc(v[2])}</a>. Checked December 2026. Always confirm with your board before you renew.</p></div>`).join('')}
  <div class="state-out" data-st="other" hidden><p>We're adding more states. For now, check your state board's site, or <a href="#contact">ask us</a> and we'll help.</p></div></div>`;
};


// Team entries: [name, initials, color, focus, bio (1-2 lines, optional), headshot path (optional)].
// Bios and headshots are added here when Collin sends them.

// Exam chips: default selection and the name used in "Start ___ prep".
const defExam = a => (a.s === 'nurses' ? a.ex.indexOf('NCLEX-RN') : 0);
const ctaName = e => ({ 'NP boards (AANP, ANCC)': 'NP board', 'CNA state exams': 'CNA exam', 'Home health aide competency': 'home health aide', 'Regional clinical boards': 'clinical board', 'Praxis Speech-Language Pathology': 'Praxis SLP' })[e] || e;

// "See an example" drawers for AI cases: [before, after, safety check]. Made-up examples only.
const DRAWER = {
  nurses: [
    ['Scattered shift notes: "Rm 12 ok mostly, BP lower this afternoon, gave 1400 meds, wife worried, labs pending, PT saw him."',
     'An SBAR draft: Situation, post-op day 1, BP down from 124/78 to 98/60 since noon. Background, hip repair, on a new antihypertensive. Assessment, alert, no dizziness, urine output adequate. Recommendation, recheck BP in 1 hour, follow up on the pending BMP, update the provider if systolic drops below 90.',
     'Check every value and time against the chart and MAR before handoff. AI can drop a detail or invent one, and you own the report.'],
    ['A discharge medication list in clinical shorthand: "metoprolol 25 mg PO BID, furosemide 20 mg PO daily, hold if SBP < 90."',
     'A plain-language schedule: "Morning: metoprolol (heart) and furosemide (water pill). Evening: metoprolol. Weigh yourself every morning and call if you gain 3 pounds in a day." Offered in English and Spanish.',
     'Match every drug, dose and time to the discharge orders, keep it at a readable level, and confirm understanding with teach-back.'],
    ['A patient with heart failure, type 2 diabetes and a recent fall, and a long list of possible nursing diagnoses.',
     'A ranked draft: risk for falls, excess fluid volume and risk for unstable blood glucose, each with goals and interventions you can edit.',
     'Treat it as a starting point. Check it against your assessment, facility policy and current evidence. Your clinical judgment sets the priorities.'],
  ],
};

const aud = a => {
  const [who, one, focus, ai] = P[a.s];
  const team = TEAM[a.s];
  const exam = EX[a.s];
  const peers = team ? ` with practicing ${a.s === 'nurses' ? 'nurses' : a.c + 's'}` : '';
  return `<section class="band"><div class="wrap">
  <div class="crumbbar"><p class="crumb"><a href="#home">Home</a> / <a href="#who-we-serve">Professions</a> / ${a.n}</p>
   <form class="switch" action="/who-we-serve/" method="get"><label for="sw">Not a ${one}?</label><select id="sw" name="p"><option value="">Switch profession</option>${A.filter(x => x.s !== a.s).map(x => `<option value="${x.s}">${x.n}</option>`).join('')}</select></form></div>
  <div class="hero split" style="--c:${a.k}"><div><p class="eyebrow">Training for ${esc(who)}</p><h1>CE, ${esc(exam)} prep and clinical AI for ${FOR[a.s]}${team ? `, built${peers}` : ''}</h1>
   <p class="lead">Complete your state renewal hours, pass your exam, or learn practical clinical AI with curriculum built around ${esc(focus)}.</p>
   <div class="btns"><a class="btn" href="/${a.s}/#ce">CE courses</a><a class="btn ghost" href="/${a.s}/#exam">Exam prep</a><a class="btn ghost" href="#tutoring">Tutoring</a></div>${roleBar(a)}</div>${heroCard(a, ai)}</div>
  ${a.levels ? `<div class="card" id="lvl" style="margin-top:14px"></div>` : ''}</div></section>
 <nav class="subnav" aria-label="On this page"><div class="wrap"><a href="/${a.s}/#ce">CE courses</a><a href="/${a.s}/#exam">Exam prep</a><a href="/${a.s}/#ai">Clinical AI</a><a href="/${a.s}/#states">State requirements</a></div></nav>
 <section class="band sec" id="ce"><div class="wrap"><p class="eyebrow">Continuing education</p><h2>Continuing education for ${a.n.toLowerCase()}</h2><p class="lead">Renewal hours chosen for your license and your state's rules. ${a.s === 'nurses' ? "We're applying for board provider approval, starting with Florida nursing, and each course will show its approval status before you enroll." : "We're pursuing board provider approval across disciplines, and each course will show its approval status before you enroll."}</p>
  <div class="grid3">${(CE_CARDS[a.s] || a.needs.slice(0, 3).map(n => ['In development', '', n, 'Contact hours will be listed when the course opens.', null, 'professional-development'])).map(([tag, cls, h, p, link, st]) => `<div class="card"><p class="tag-soon${cls}">${tag}</p><h3>${esc(h)}</h3><p>${p}</p>${statusLine(st)}${link ? `<p style="margin-top:10px"><a href="${link[1]}">${link[0]} &rarr;</a></p>` : ''}</div>`).join('')}</div>
  <div class="btns"><a class="btn" href="/${a.s}/#notify-signup">Get notified when courses open</a></div>
  <p class="note">Need ${esc(EX[a.s])} prep or one-on-one tutoring now? <a href="#tutoring">Book tutoring</a> or <a href="/exam-prep/?prof=${a.s}#finder">explore exam prep &rarr;</a></p></div></section>
 <section class="band mint sec" id="states"><div class="wrap"><h2>State renewal requirements</h2>${states(a.s)}</div></section>
 <section class="band sec" id="exam"><div class="wrap"><p class="eyebrow">Exam prep</p><h2>${a.s === 'nurses' ? 'Nursing exam' : 'Exam'} prep built around the official content outline</h2><p class="lead">Skip the generic healthcare flashcards. Prep follows your exam's published content outline, with questions written in the style you'll see on test day.</p>${statusLine('professional-development')}
  <div class="grid3"><div class="card"><h3>Blueprint-based modules</h3><p>Modules organized by the content areas on the official ${esc(exam)} outline.</p></div><div class="card"><h3>Timed practice exams</h3><p>Exam-style questions with explained answers and a score report.</p></div><div class="card"><h3>Weak-area focus</h3><p>See which content areas cost you points, so your study time goes where it counts.</p></div></div>
  <p class="exam-pick-h" id="exam-pick-h">Choose your exam</p>
  <div class="chips exam-pick" role="group" aria-labelledby="exam-pick-h">${a.ex.map((e, i) => `<button type="button" class="chip" data-exam="${esc(e)}" data-cta="${esc(ctaName(e))}" aria-pressed="${i === defExam(a)}">${esc(e)}</button>`).join('')}</div>
  <div class="btns"><a class="btn" id="exam-cta" data-base="/exam-prep/?prof=${a.s}" href="/exam-prep/?prof=${a.s}&amp;exam=${encodeURIComponent(a.ex[defExam(a)])}#finder">Start ${esc(ctaName(a.ex[defExam(a)]))} prep</a><a class="btn ghost" href="/contact/?profession=${a.s}&amp;interest=tutoring">Work with a tutor</a></div>
  <p class="note">Not ready to enroll? <a href="/${a.s}/#notify-signup">Get 5 free sample questions when they're released &rarr;</a></p></div></section>
 <section class="band deep sec" id="ai"><div class="wrap"><p class="eyebrow">Clinical AI</p><h2>Practical AI for ${a.n.toLowerCase()}</h2><p class="lead">Use AI tools to cut documentation time and make clearer patient materials, without compromising clinical judgment or patient privacy.</p>
  <ul class="ai-points ai-cases">${ai.map(([t, d], i) => { const x = (DRAWER[a.s] || [])[i]; return x ? `<li><details class="ai-ex"><summary><b>${esc(t)}</b>${esc(d)}<span class="ai-more">See an example</span></summary><div class="ai-ex-body"><p><b>Before</b>${esc(x[0])}</p><p><b>After, with AI</b>${esc(x[1])}</p><p class="ai-safe"><b>Clinical safety check</b>${esc(x[2])}</p><p class="note">Made-up example. Never enter real patient information into an AI tool your employer hasn't approved.</p></div></details></li>` : `<li><b>${esc(t)}</b>${esc(d)}</li>`; }).join('')}</ul>
  <div class="btns"><a class="btn" href="#ai-in-healthcare">Explore AI training</a></div>
  <p class="note">Training a team or school cohort? <a href="#organizations">Book a team demo &rarr;</a></p></div></section>
 <section class="band sec" id="team"><div class="wrap"><h2>${team ? `Taught by practicing clinicians` : `Instructors for ${a.n.toLowerCase()}`}</h2>
  ${team ? `<p class="lead">Courses are written and reviewed by clinicians who hold the license you're working on.</p><div class="grid3">${team.map(t => `<div class="card person">${t[5] ? `<img class="av" src="${t[5]}" alt="" width="56" height="56">` : `<span class="av" style="background:${t[2]}" aria-hidden="true">${t[1]}</span>`}<div><h3>${t[0]}</h3><p>${t[3]}</p>${t[4] ? `<p class="bio">${esc(t[4])}</p>` : ''}</div></div>`).join('')}</div>` : `<p class="lead">We're recruiting ${esc(who)} to write and teach these courses. Do you work in this field and love to teach? <a href="#contact">Tell us about yourself</a>.</p>`}</div></section>
 <section class="band"><div class="wrap"><h2>Training your ${a.n.toLowerCase()} team?</h2><p class="lead">Group pricing, on-site sessions and completion reports.</p><div class="btns"><a class="btn" href="#organizations">Request team training</a></div></div></section>`;
};

module.exports = { aud };
