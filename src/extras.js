// FAQ page and the "get notified" sign-up form.
// "#slug" links become real paths at build time.

const faqs = [
  ['Courses and credit', [
    ['Will your courses count toward my license renewal?',
      'Each course page will say exactly which board or organization approves it and how many hours it carries. We are completing these approvals profession by profession. Until a course shows an approval, treat it as professional development, not renewal credit.'],
    ['How do I know how many hours my state requires?',
      'Our <a href="#resources">CE requirements by state</a> page lists verified rules for nurses, APRNs, PTs, PTAs, OTs and OTAs, with links to each board. Rules change, so always confirm with your board before you enroll.'],
    ['Do I get a certificate?',
      'Yes. Every completed course comes with a certificate for your renewal records.'],
    ['Are courses online or in person?',
      'Both. We offer self-paced online courses, live workshops (in person or virtual) and on-site training for teams. See <a href="#services">Services</a>.'],
  ]],
  ['Exam prep and tutoring', [
    ['Which exams do you help with?',
      'Licensing and certification exams across 14 professions, from the NCLEX to specialty certifications. Use the <a href="#finder">exam finder</a> to see yours.'],
    ['How does tutoring work?',
      'You start with a diagnostic, get a study plan built around your test date, and work with a tutor from your own profession. Sessions fit around your shifts.'],
    ['Do you guarantee I will pass?',
      'No one can honestly guarantee a pass. We build a plan around your weak areas, and if you need to retest, we help you make a retake plan.'],
  ]],
  ['Organizations and getting started', [
    ['Do you train whole teams?',
      'Yes. Hospitals, clinics, home health agencies and schools get group pricing, custom programs and completion reports. See <a href="#organizations">Training for organizations</a>.'],
    ['How much does it cost?',
      'Prices depend on the course, the format and group size. Tell us what you need on the <a href="#contact">contact page</a> and we will send a quote within one business day.'],
    ['Who teaches the courses?',
      'Licensed clinicians and educators, including two Doctors of Nursing Practice, a physical therapist and an occupational therapist. Meet them on the <a href="#about">About</a> page.'],
  ]],
];

const faq = () => `<section class="band"><div class="wrap prose">
<h1>Frequently asked questions</h1>
<p class="lead">Quick answers about courses, renewal credit, exam prep and team training. Don't see your question? <a href="#contact">Ask us</a>.</p>
${faqs.map(([h, qs]) => `<h2>${h}</h2>${qs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('\n')}
</div></section>`;

// Sign-up for course launch news. Netlify Forms collects these as "notify".
// prof: preselected profession name, or '' for a chooser.
const notify = (A, prof, heading) => `<section class="band notify"><div class="wrap"><div class="card notify-card">
<div><h2>${heading}</h2><p>Leave your email and we'll tell you when new courses and exam prep open${prof ? ` for ${prof.toLowerCase()}` : ''}. We only use it for course news.</p></div>
<form name="notify" method="POST" action="/notify/thanks/" data-netlify="true" netlify-honeypot="company"><input type="hidden" name="form-name" value="notify"><p hidden><label>Leave this empty <input name="company"></label></p>
${prof ? `<input type="hidden" name="profession" value="${prof}">` : `<label for="nf-p">Profession</label><select id="nf-p" name="profession">${A.map(a => `<option>${a.n}</option>`).join('')}</select>`}
<label for="nf-e${prof ? '' : '2'}">Email</label><div class="inline"><input id="nf-e${prof ? '' : '2'}" name="email" type="email" autocomplete="email" required placeholder="you@example.com"><button class="btn" type="submit">Notify me</button></div>
</form></div></div></section>`;

const notifyThanks = `<section class="band"><div class="wrap"><h1>You're on the list</h1><p class="lead">We'll email you when new courses and exam prep open. To be removed from the list, just <a href="#contact">tell us</a>.</p><div class="btns"><a class="btn" href="#home">Back to the home page</a></div></div></section>`;

// AI in healthcare track. Courses are in development; topics below are planned.
const aiCore = [
  ['How clinical AI works', 'What these tools can and can\'t do, in plain language, with no coding.'],
  ['Safety and spotting errors', 'How AI gets things wrong, how to double-check it, and how to report a problem.'],
  ['Privacy and HIPAA', 'What patient information can and can\'t go into an AI tool.'],
  ['Bias and fairness', 'How AI can treat patient groups differently, and what to watch for.'],
  ['Ethics and your license', 'Documentation, accountability and what your board expects when you use AI.'],
  ['Talking with patients', 'Answering patient questions about AI in their care, honestly and simply.'],
];
const aiNursing = [
  ['AI in Nursing Practice: What It Is and What It Isn\'t', '1 hour'],
  ['Ambient Scribes and AI Documentation', '1.5 hours'],
  ['Verifying AI Output Safely', '2 hours'],
  ['AI Ethics, Bias and Patient Safety', '2 hours'],
  ['Patient Privacy and AI (HIPAA)', '1 hour, for every profession'],
  ['Clinical Decision Support and Early Warning Tools', '1.5 hours'],
  ['AI for Nurse Educators and Preceptors', '1 hour'],
  ['Leading AI Adoption on Your Unit', '2 hours, also for employers'],
];
const aiRoles = [
  ['Home health and hospice', 'Remote patient monitoring, AI scheduling and patient-messaging tools in the home.'],
  ['Radiology technologists', 'AI image triage and quality tools, and how they change the imaging workflow.'],
  ['Pharmacy', 'AI clinical decision support, interaction checking and automated dispensing.'],
];

const ai = A => `<section class="band"><div class="wrap"><div class="hero split" style="--c:#1f6fb2"><div>
<h1>AI in healthcare</h1>
<p class="lead">Practical training for the AI tools already arriving on your unit, in your clinic and in patients' homes. Taught by clinicians, built for each role, vendor-neutral, with no coding required.</p>
<p>The AI track leads our catalog, and it runs alongside every course and exam prep plan: you apply AI to real cases in your own profession as you learn.</p>
<div class="btns"><a class="btn" href="/ai-in-healthcare/#ai-notify">Get notified when courses open</a><a class="btn ghost" href="#organizations">Train my team</a></div></div>
<div class="big" aria-hidden="true">AI</div></div></div></section>
<section class="band mint"><div class="wrap"><h2>The core course, for every role</h2><p class="lead">Everyone who uses AI at work needs the same foundation: how it works, where it fails, and how to protect patients.</p>
<div class="grid3">${aiCore.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap"><h2>First up: AI for nurses</h2><p class="lead">Eight short courses, coming soon. Each is offered live, live online and self-paced.</p>
<div class="scroll"><table><thead><tr><th>Course</th><th>Length</th></tr></thead><tbody>${aiNursing.map(([c, l]) => `<tr><td>${c}</td><td>${l}</td></tr>`).join('')}</tbody></table></div>
<h2 style="margin-top:40px">Coming next</h2><div class="grid3">${aiRoles.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="note">More professions will follow. Courses are in development, vendor-neutral, and not yet approved for continuing education credit; titles and lengths may change.</p></div></section>
<section class="band deep"><div class="wrap"><h2>Rolling out AI tools at your organization?</h2><p class="lead">We train your staff before go-live, so new tools are used safely and actually adopted. Custom sessions for nurses, therapists, pharmacy and support staff, with completion reports.</p><div class="btns"><a class="btn" href="#contact">Talk to us</a></div></div></section>
<div id="ai-notify">${notify(A, '', 'Get notified when AI courses open').replace('<label for="nf-p">', '<input type="hidden" name="interest" value="AI in healthcare"><label for="nf-p">')}</div>`;

// Short AI band for profession and exam prep pages: AI runs alongside every course.
const aiStrip = text => `<section class="band"><div class="wrap"><div class="card ai-strip"><span class="tag" aria-hidden="true">AI</span><div><h3>AI is part of the learning</h3><p>${text}</p></div><a class="btn ghost" href="#ai-in-healthcare">See the AI track</a></div></div></section>`;

module.exports = { faq, notify, notifyThanks, ai, aiStrip };
