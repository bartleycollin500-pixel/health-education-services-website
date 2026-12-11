// Tutoring for healthcare students and professionals (its own program, separate from exam prep courses).
const { photo } = require('./photos.js');
const { statusLine } = require('./approval.js');
const tutors = [
  ['Nursing', '#0b5d47', 'RN', 'Pearl Harrison-Bartley, DNP and Carmen Bartley, PhD, MSN, RN', 'NCLEX-RN and NCLEX-PN, nursing school courses, care plans and clinical judgment.'],
  ['Physical therapy', '#1f6fb2', 'PT', 'Camron Bartley, DPT', 'NPTE for PTs and PTAs, PT program coursework and clinical reasoning.'],
  ['Occupational therapy', '#7a3fb0', 'OT', 'Kathryn Bartley, MS-OT', 'NBCOT for OTRs and COTAs, OT program coursework and fieldwork prep.'],
  ['Nursing students and DNP projects', '#c2410c', 'Ed', 'Collin Bartley, AS, BA, MA, MS, EdS', 'An educator who has worked with nursing students at every level: study skills, test-taking strategy and course support, plus DNP research and project proposals and data analysis.'],
];

const help = [
  ['Licensure and certification exams', 'A study plan built from your diagnostic, then sessions on the content areas and question types that cost you points.'],
  ['Retake recovery', 'We go through your score report, find what went wrong, and rebuild your plan and your confidence before you test again.'],
  ['School course support', 'Help with nursing and allied health courses such as pharmacology, pathophysiology, anatomy and physiology, and med-surg.'],
  ['Clinical skills and confidence', 'Prioritization, care plans, documentation and clinical reasoning, practiced with someone who does the work every day.'],
];

const programs = [
  ['Single session', '60 minutes, one-on-one', 'Work through a hard topic, a practice exam or an upcoming test.'],
  ['Session packs', '5 or 10 sessions', 'Regular weekly tutoring at a lower per-session price, used on your schedule.'],
  ['Retake intensive', '6 weeks', 'Score report review, a new study plan, two sessions a week and timed practice exams.'],
  ['Small group', '2 to 6 learners', 'Classmates or coworkers studying for the same course or exam, sharing one tutor.'],
];

const sel = n => `<a class="pkg-cta" href="/contact/?program=${encodeURIComponent(n)}">Select program &rarr;</a>`;

const tutoring = aiStrip => `<section class="band"><div class="wrap">
  <p class="eyebrow">Tutoring for healthcare professionals</p>
  <h1>One-on-one tutoring from clinicians and educators in your field</h1>
  <p class="lead">For nursing and allied health students, new graduates and working professionals. Content tutoring comes from a clinician who holds the license you're working toward, and study-skills coaching from an educator who has worked with nursing students at every level. Sessions are live online, scheduled around classes and shifts.</p>
  <div class="btns"><a class="btn" href="#contact">Book a tutoring session</a><a class="btn ghost" href="/tutoring/#programs">See programs</a></div>
  ${photo('tutoring', [16, 7], 'wide')}
 </div></section>
 <section class="band"><div class="wrap"><h2>What we help with</h2>
  <div class="grid3">${help.map(h => `<div class="card"><h3>${h[0]}</h3><p>${h[1]}</p></div>`).join('')}</div>
 </div></section>
 <section class="band mint" id="programs"><div class="wrap"><h2>Programs</h2><p class="lead">All sessions are live online.</p>
  <div class="grid3">${programs.map(p => `<div class="card pkg"><h3>${p[0]}</h3><p><b>${p[1]}</b></p><p>${p[2]}</p>${statusLine('professional-development')}${sel(p[0])}</div>`).join('')}</div>
  <div class="card" id="dnp" style="margin-top:16px"><h3>Graduate and DNP project support</h3><p><b>Led by Collin Bartley, AS, BA, MA, MS, EdS</b></p><p>One-on-one guidance for DNP and other graduate nursing students through the scholarly project: developing the research or project proposal, choosing a research design, and analyzing and interpreting your data. Sessions are scheduled around your program's milestones.</p>${sel('Graduate and DNP project support')}</div>
  <div class="btns"><a class="btn" href="/contact/?program=${encodeURIComponent('Free 15-minute consult')}">Book a free 15-min consult</a></div><p class="note">Includes a free 15-minute goal and study plan consult. Pricing is shared on the call.</p>
 </div></section>
 <section class="band"><div class="wrap"><h2>How it works</h2>
  <div class="steps">${[['Tell us your goal', 'The exam, course or skill you are working on, and your timeline.'], ['Take a diagnostic', 'A short assessment shows your tutor where to start. <a href="/tutoring/#notify-signup">Get the free 5-question sample diagnostic when it\'s released &rarr;</a>'], ['Meet your tutor', 'Your clinician or educator tutor builds your plan with you.'], ['Study and track progress', 'Live sessions, practice questions and a check-in before test day.']].map((s, i) => `<div class="step"><b>${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
 </div></section>
 <section class="band mint" id="tutors"><div class="wrap"><h2>Taught by practicing clinicians and educators</h2><p class="lead">You're matched with a tutor from your own field.</p>
  <div class="grid3">${tutors.map(t => `<div class="card aud" style="--c:${t[1]}"><span class="dot" aria-hidden="true">${t[2]}</span><span><h3>${t[0]}</h3><p><b>${t[3]}</b></p><p>${t[4]}</p></span></div>`).join('')}</div>
  <p class="note">More professions are being added. If yours isn't listed, <a href="#contact">tell us what you need</a> and we'll let you know when a tutor is available.</p>
 </div></section>
 ${aiStrip('Tutors show you how AI tools appear in your field and how to check their output, so you build safe habits while you study.')}`;

module.exports = { tutoring };
