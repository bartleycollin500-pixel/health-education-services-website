// AI readiness for healthcare teams (Collin's brief, Dec 6, 2026). No prices; CE wording "pending approval" only.
const { statusLine, availLine } = require('./approval.js');
const { aiReadiness: pk } = require('./catalog.js');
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
<div class="grid3">${pk.map(({ name: n, who, format: fmt, key: k, covers: cov, cta: btn, href, approvalStatus: st, group: grp, availability }, i) => `<div class="card pkg"><h3>${n}</h3>${availLine(availability)}<p><b>For:</b> ${who}</p><p><b>Format:</b> ${fmt}</p><p><b>${k}:</b> ${cov}</p>${statusLine(st)}<a class="btn${i < 2 ? '' : ' ghost'}" style="margin-top:auto" href="${href}">${btn}</a>${grp ? `<a class="pkg-cta" style="margin-top:10px" href="${grp[1]}">${grp[0]} &rarr;</a>` : ''}</div>`).join('')}</div></div></section>
<section class="band"><div class="wrap"><h2>Why us</h2><div class="grid3">${why.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="note" style="margin-top:18px">Looking for individual AI courses by profession? See <a href="#ai-in-healthcare">AI in healthcare courses</a>.</p></div></section>
<section class="band deep"><div class="wrap"><h2>Not sure which fits?</h2><p class="lead">Tell us what your team needs and we'll recommend a starting point.</p><div class="btns"><a class="btn" href="/contact/?interest=organizations">Contact us</a></div></div></section>`;

module.exports = { aiReadiness };
