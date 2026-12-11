// AI readiness for healthcare teams (Collin's brief, Dec 6, 2026). No prices; CE wording "pending approval" only.
const { statusLine } = require('./approval.js');
// Last two entries: approvalStatus, optional group-booking link.
const pk = [
  ['Team workshop', 'Hospital units, home health agencies and hospices', 'A 2 to 3 hour live session, on site or online', 'Covers', 'The AI tools your team actually uses, realistic patient scenarios, and a skills check at the end.', 'Request a workshop', '/contact/?interest=ai-workshop', 'professional-development'],
  ['Leadership briefing and policy kit', 'Directors of nursing, CNOs and administrators', 'A working session plus ready-to-use templates', 'Includes', 'An AI use policy, staff guidelines, a privacy checklist and a rollout plan.', 'Schedule a briefing', '/contact/?interest=ai-briefing', 'professional-development'],
  ['Curriculum module for nursing schools', 'Nursing programs', 'Ready-to-teach lessons on AI in practice, taught by our team or your faculty', 'Covers', 'Safe AI use for students before they meet these tools on the job.', 'Talk with us', '/contact/?interest=nursing-school', 'professional-development'],
  ['AI in Clinical Practice (opening soon)', 'Individual nurses, physical therapists and occupational therapists, or a whole group', 'three ways to take it<br>&bull; Self-paced online, about 90 minutes<br>&bull; Live online with a facilitator on Google Meet, for groups, about 2 hours 15 minutes<br>&bull; In person at your site, for groups, about 2 hours 10 minutes', 'Covers', 'What AI tools can and can\'t do, spotting errors, privacy basics, and documenting AI-assisted work.', 'Notify me when it opens', '/ai-readiness/#notify-signup', 'pending', ['Book it for a group', '/contact/?interest=ai-workshop']],
];
const why = [
  ['Clinician-taught', 'Every course is led by practicing nurses and therapists.'],
  ['Built by educators', 'Designed by a career teacher with deep experience in AI in education.'],
  ['Skills-checked', 'Organizations get proof their staff can apply what they learned.'],
  ['Clinician-reviewed', 'Any AI-assisted material is checked by a licensed clinician before use.'],
];

const aiReadiness = photo => `<section class="band"><div class="wrap"><div class="hero split" style="--c:#1f6fb2"><div>
<p class="eyebrow">For nurses, therapists and their leaders</p>
<h1>AI readiness for healthcare teams</h1>
<p class="lead">Training that helps nurses, therapists and their leaders use AI tools safely, with the clinician always in charge.</p>
<p>Hospitals and agencies are adding AI to documentation, scheduling and decision support faster than staff are being trained to use it. Our courses teach judgment, not just buttons: when to trust AI output, when to question it, how to protect patient privacy, and how to document correctly when AI helped. Every course is taught by practicing clinicians and designed by a career educator.</p>
<div class="btns"><a class="btn" href="/contact/?interest=ai-workshop">Request a workshop</a><a class="btn ghost" href="/contact/?interest=ai-briefing">Schedule a briefing</a><a class="btn link" href="#packages">See all options</a></div></div>
${photo}</div></div></section>
<section class="band mint sec" id="packages"><div class="wrap"><h2>Four ways to get your team ready</h2><p class="lead">Organization packages are quoted on request.</p>
<div class="grid3">${pk.map(([n, who, fmt, k, cov, btn, href, st, grp], i) => `<div class="card pkg"><h3>${n}</h3><p><b>For:</b> ${who}</p><p><b>Format:</b> ${fmt}</p><p><b>${k}:</b> ${cov}</p>${statusLine(st)}<a class="btn${i < 2 ? '' : ' ghost'}" style="margin-top:auto" href="${href}">${btn}</a>${grp ? `<a class="pkg-cta" style="margin-top:10px" href="${grp[1]}">${grp[0]} &rarr;</a>` : ''}</div>`).join('')}</div></div></section>
<section class="band"><div class="wrap"><h2>Why us</h2><div class="grid3">${why.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="note" style="margin-top:18px">Looking for individual AI courses by profession? See <a href="#ai-in-healthcare">AI in healthcare courses</a>.</p></div></section>
<section class="band deep"><div class="wrap"><h2>Not sure which fits?</h2><p class="lead">Tell us what your team needs and we'll recommend a starting point.</p><div class="btns"><a class="btn" href="/contact/?interest=organizations">Contact us</a></div></div></section>`;

module.exports = { aiReadiness };
