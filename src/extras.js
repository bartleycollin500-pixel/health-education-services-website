const { statusLine } = require('./approval.js');
const { phiBlock } = require('./legal.js');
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
      'Both. We offer self-paced online courses, live workshops (in person or virtual) and on-site training for teams, all designed to fit around clinical shifts. See <a href="#services">Services</a>.'],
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
      'Yes. Hospitals, clinics, home health agencies and schools get group pricing, custom programs, scheduling around staffing and completion reports. See <a href="#organizations">Training for organizations</a>.'],
    ['How much does it cost?',
      'Prices depend on the course, the format and group size. Tell us what you need on the <a href="#contact">contact page</a> and we will send a quote within one business day.'],
    ['Who teaches the courses?',
      'Licensed clinicians and educators, including two doctorally prepared nurses, a physical therapist and an occupational therapist. Meet them on the <a href="#about">About</a> page.'],
  ]],
];

const faq = () => `<section class="band"><div class="wrap prose">
<h1>Frequently asked questions</h1>
<p class="lead">Quick answers about courses, renewal credit, exam prep and team training. Don't see your question? <a href="#contact">Ask us</a>.</p>
${faqs.map(([h, qs]) => `<h2>${h}</h2>${qs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('\n')}
</div></section>`;

// Sign-up for course launch news. Netlify Forms collects these as "notify".
// prof: preselected profession name, or '' for a chooser.
const notify = (A, prof, heading) => `<section class="band notify" id="notify-signup"><div class="wrap"><div class="card notify-card">
<div><h2>${heading}</h2><p>Leave your email and we'll tell you when new courses and exam prep open${prof ? ` for ${prof.toLowerCase()}` : ''}. We only use it for course news.</p></div>
<form name="notify" method="POST" action="/notify/thanks/" data-netlify="true" netlify-honeypot="company"><input type="hidden" name="form-name" value="notify"><p hidden><label>Leave this empty <input name="company"></label></p>
${prof ? `<input type="hidden" name="profession" value="${prof}">` : `<label for="nf-p">Profession</label><select id="nf-p" name="profession">${A.map(a => `<option>${a.n}</option>`).join('')}</select>`}
${phiBlock(prof ? 'nf-phi' : 'nf-phi2', true)}
<label for="nf-e${prof ? '' : '2'}">Email</label><div class="inline"><input id="nf-e${prof ? '' : '2'}" name="email" type="email" autocomplete="email" required placeholder="you@example.com"><button class="btn" type="submit">Notify me</button></div>
</form></div></div></section>`;

const notifyThanks = `<section class="band"><div class="wrap"><h1>You're on the list</h1><p class="lead">We'll email you when new courses and exam prep open. To be removed from the list, just <a href="#contact">tell us</a>.</p><p>While you wait, check what your state requires for renewal, or find the exam you're preparing for.</p><div class="btns"><a class="btn" href="#resources">See CE requirements by state</a><a class="btn ghost" href="#exam-prep">Find my exam</a></div></div></section>`;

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
<div class="btns"><a class="btn" href="/ai-readiness/">Train my team</a><a class="btn ghost" href="/ai-in-healthcare/#ai-notify">Notify me when courses open</a></div></div>
<div class="big" aria-hidden="true">AI</div></div></div></section>
<section class="band mint"><div class="wrap"><h2>The core course, for every role</h2><p class="lead">Everyone who uses AI at work needs the same foundation: how it works, where it fails, and how to protect patients.</p>
<div class="grid3">${aiCore.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap"><h2>First up: AI for nurses</h2><p class="lead">Eight short courses, coming soon. Each is offered live, live online and self-paced.</p>
<div class="scroll"><table><thead><tr><th>Course</th><th>Length</th><th>Approval status</th></tr></thead><tbody>${aiNursing.map(([c, l]) => `<tr><td>${c}</td><td>${l}</td><td>${statusLine('pending').replace(/<\/?p[^>]*>/g, '')}</td></tr>`).join('')}</tbody></table></div>
<h2 style="margin-top:40px">Coming next</h2><div class="grid3">${aiRoles.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="note">More professions will follow. Courses are in development, vendor-neutral, and not yet approved for continuing education credit; titles and lengths may change.</p></div></section>
<section class="band deep"><div class="wrap"><h2>Rolling out AI tools at your organization?</h2><p class="lead">We train your staff before go-live, so new tools are used safely and actually adopted. Custom sessions for nurses, therapists, pharmacy and support staff, with completion reports.</p><div class="btns"><a class="btn" href="#contact">Talk to us</a></div></div></section>
<div id="ai-notify">${notify(A, '', 'Get notified when AI courses open').replace('<label for="nf-p">', '<input type="hidden" name="interest" value="AI in healthcare"><label for="nf-p">')}</div>`;

// Employer AI packages and quote form (Organizations page). Prices by quote for now.
const packages = [
  ['AI Essentials for Teams', 'About 4 to 5 hours', 'The foundation every staff member needs before using AI tools.', ['AI in Nursing Practice: What It Is and What It Isn\'t', 'Verifying AI Output Safely', 'Patient Privacy and AI (HIPAA)']],
  ['AI-Ready Clinical Staff', 'Essentials plus three courses', 'For units adopting AI documentation and decision support.', ['Everything in AI Essentials for Teams', 'Ambient Scribes and AI Documentation', 'AI Ethics, Bias and Patient Safety', 'Clinical Decision Support and Early Warning Tools']],
  ['AI Leadership Package', 'For managers, educators and preceptors', 'For the people leading AI adoption, with a hands-on policy workshop.', ['AI in Nursing Practice: What It Is and What It Isn\'t', 'Patient Privacy and AI (HIPAA)', 'AI for Nurse Educators and Preceptors', 'Leading AI Adoption on Your Unit', 'AI policy workshop: your team leaves with a one-page AI policy draft']],
];

const employer = A => `<section class="band mint"><div class="wrap"><p class="eyebrow">For employers</p><h2>AI training packages for your staff</h2><p class="lead">Get your team ready before AI tools go live. Every package is clinician-taught and vendor-neutral. Available now as live workshops and custom cohorts; self-paced modules opening soon.</p>
<div class="grid3">${packages.map(([n, len, who, items]) => `<div class="card pkg"><h3>${n}</h3><p class="note">${len}</p><p>${who}</p><ul class="list">${items.map(i => `<li>${i}</li>`).join('')}</ul>${statusLine('pending')}<p class="price">Pricing by quote</p><a class="pkg-cta" href="/organizations/?package=${encodeURIComponent(n)}#quote">Request team pricing &amp; syllabus &rarr;</a></div>`).join('')}</div>
<div class="card" style="margin-top:18px"><h3>Every package includes</h3><ul class="list"><li>Live on site, live online or self-paced</li><li>Group pricing</li><li>Completion reports for your records and surveys</li><li>A certificate for each learner (continuing education credit only for courses once they are approved; otherwise a training certificate)</li></ul></div>
<div class="card" style="margin-top:18px"><h3>Training for aides and CNAs too</h3><p>In-service and skills training for home health aides, CNAs and support staff, tracked per employee.</p></div></div></section>
<section class="band" id="quote"><div class="wrap form"><h2>Request team pricing or a syllabus</h2><p class="lead">Tell us about your team and we'll reply within one business day.</p>
<form name="organization-quote" method="POST" action="/quote/thanks/" data-netlify="true" netlify-honeypot="company"><input type="hidden" name="form-name" value="organization-quote"><p hidden><label>Leave this empty <input name="company"></label></p>
<label for="q-need">What would you like?</label><select id="q-need" name="request"><option>Team pricing and syllabus</option><option value="Sample syllabus">A sample syllabus</option><option>A consultation call</option></select>
<label for="q-org">Organization</label><input id="q-org" name="organization" autocomplete="organization" required>
<label for="q-type">Type of organization</label><select id="q-type" name="org-type"><option>Hospital</option><option>Clinic or practice</option><option>Home health or hospice agency</option><option>Nursing home or assisted living</option><option>Pharmacy</option><option>School or training program</option><option>Other</option></select>
<label for="q-name">Your name</label><input id="q-name" name="name" autocomplete="name" required>
<label for="q-email">Work email</label><input id="q-email" name="email" type="email" autocomplete="email" required>
<label for="q-phone">Phone (optional)</label><input id="q-phone" name="phone" type="tel" autocomplete="tel">
<label for="q-size">Number of learners</label><select id="q-size" name="learners"><option>1 to 10</option><option>11 to 50</option><option>51 to 200</option><option>More than 200</option></select>
<label for="q-pkg">Interest area</label><select id="q-pkg" name="package">${packages.map(p => `<option>${p[0]}</option>`).join('')}<option>Aide and CNA training</option><option>Compliance and in-service</option><option>Group exam prep</option><option>Something custom</option></select>
<label for="q-fmt">Preferred format</label><select id="q-fmt" name="format"><option>Online, self-paced</option><option>Live online</option><option>On site at our location</option><option>A mix</option></select>
<label for="q-msg">Anything else?</label><textarea id="q-msg" name="message" rows="4" aria-describedby="q-phi-warn"></textarea>
${phiBlock('q-phi')}
<div class="btns"><button class="btn" type="submit">Send request</button></div></form></div></section>`;

const quoteThanks = `<section class="band"><div class="wrap"><h1>Thanks, we got your request</h1><p class="lead">What happens next: we'll email you from info@bseducation.org within one business day to set up a short call about your team's needs, then send a written quote. Need it sooner? Call <a href="tel:+17866237097">(786) 623-7097</a>.</p><div class="btns"><a class="btn" href="#ai-readiness">See AI workshops for teams</a><a class="btn ghost" href="#organizations">Back to training for organizations</a></div></div></section>`;

// Short AI band for profession and exam prep pages: AI runs alongside every course.
const aiStrip = text => `<section class="band"><div class="wrap"><div class="card ai-strip"><span class="tag" aria-hidden="true">AI</span><div><h3>AI is part of the learning</h3><p>${text}</p></div><a class="btn ghost" href="#ai-in-healthcare">See the AI track</a></div></div></section>`;

module.exports = { faq, notify, notifyThanks, ai, aiStrip, employer, quoteThanks };
