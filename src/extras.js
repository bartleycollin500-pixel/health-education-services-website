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

module.exports = { faq, notify, notifyThanks };
