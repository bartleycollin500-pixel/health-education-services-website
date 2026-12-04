// Sign-in hub: sends each kind of account holder to the B&S learning platform.
// Change the addresses here when the platform's sign-in paths are final.
const LEARN = 'https://learn.bseducation.org';
const links = {
  signin: `${LEARN}/`,
  signup: `${LEARN}/`,
};

const roles = [
  ['Learners', '#0b5d47', 'L', 'Nurses, therapists, students and other participants taking courses, exam prep or tutoring.', 'Your courses, study plan, practice tests, tutoring sessions and certificates.', 'Learner sign in'],
  ['Instructors and staff', '#1f6fb2', 'S', 'Tutors, instructors and B&S team members.', 'Your sessions, learners, course content and messages.', 'Staff sign in'],
  ['Administrators', '#7a3fb0', 'A', 'B&S administrators and organization training managers.', 'Enrollments, team progress, reports, invoices and settings.', 'Admin sign in'],
];

const signin = () => `<section class="band"><div class="wrap">
  <p class="eyebrow">B&amp;S learning platform</p>
  <h1>Sign in</h1>
  <p class="lead">Everything you're enrolled in lives on our learning platform at <a href="${LEARN}/">learn.bseducation.org</a>. Choose your account type below. We email you a secure sign-in link, so there's no password to remember.</p>
  <div class="grid3">${roles.map(r => `<div class="card aud" style="--c:${r[1]}"><span class="dot" aria-hidden="true">${r[2]}</span><span><h2 style="font-size:20px">${r[0]}</h2><p>${r[3]}</p><p><b>Inside:</b> ${r[4]}</p><div class="btns" style="margin-top:14px"><a class="btn" href="${links.signin}">${r[5]}</a></div></span></div>`).join('')}</div>
 </div></section>
 <section class="band mint"><div class="wrap"><h2>New to B&amp;S?</h2>
  <p class="lead">Create a learner account to enroll in courses, exam prep or tutoring. Training a team? We'll set up your organization and send your staff their invitations.</p>
  <div class="btns"><a class="btn" href="${links.signup}">Create a learner account</a><a class="btn ghost" href="#organizations">Set up my organization</a></div>
  <p class="note">Trouble signing in? <a href="#contact">Contact us</a> or email <a href="mailto:info@bseducation.org">info@bseducation.org</a>.</p>
 </div></section>`;

module.exports = { signin, LEARN };
