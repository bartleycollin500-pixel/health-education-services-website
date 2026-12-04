// Sign-in hub: the website is the front door to the B&S learning platform.
// Each role has its own sign-in address on the platform. Set ROUTES_LIVE to
// true once the platform's role routes are published; until then every
// button opens the platform's home page.
const LEARN = 'https://learn.bseducation.org';
const ROUTES_LIVE = true;
const SIGNUP_LIVE = false;
const route = q => ROUTES_LIVE ? `${LEARN}/#/signin${q}` : `${LEARN}/`;
const links = {
  participant: route(''),
  employer: route('?role=employer'),
  staff: route('?role=staff'),
  admin: route('?role=admin'),
  // Self-serve sign-up waits for real accounts on the platform (Supabase). Until then it goes to the contact form.
  signup: SIGNUP_LIVE ? route('?new') : '/contact/?interest=enrollment',
};

const roles = [
  ['Participants', '#0b5d47', 'P', 'Nurses, therapists, students and other learners taking courses, exam prep or tutoring.', 'Your courses, study plan, practice tests, tutoring sessions and certificates.', 'Sign in', links.participant],
  ['Employers', '#c2410c', 'E', 'Hospitals, clinics, agencies and schools training a team with B&amp;S.', 'Your team\'s enrollments, progress, certificates and invoices.', 'Sign in', links.employer],
  ['Staff', '#1f6fb2', 'S', 'Tutors, instructors and reviewers on the B&amp;S team. Accounts are by invitation.', 'Your sessions, learners, course content and messages.', 'Sign in', links.staff],
  ['Administrators', '#7a3fb0', 'A', 'B&amp;S administrators. Accounts are by invitation.', 'Enrollments, courses, reports, billing and settings.', 'Sign in', links.admin],
];

const signin = () => `<section class="band"><div class="wrap">
  <p class="eyebrow">B&amp;S learning platform</p>
  <h1>Sign in</h1>
  <p class="lead">Everything you're enrolled in lives on our learning platform. Choose your account type below to sign in. We email you a secure sign-in link, so there's no password to remember.</p>
  <div class="grid3">${roles.map(r => `<div class="card aud role-card" style="--c:${r[1]}"><span class="dot" aria-hidden="true">${r[2]}</span><span class="role-body"><h2 style="font-size:20px">${r[0]}</h2><p>${r[3]}</p><p><b>Inside:</b> ${r[4]}</p><div class="btns role-btn"><a class="btn" href="${r[6]}" aria-label="${r[0]}: sign in">${r[5]}</a></div></span></div>`).join('')}</div>
 </div></section>
 <section class="band mint"><div class="wrap"><h2>New to B&amp;S?</h2>
  <p class="lead">Create an account to enroll in courses, exam prep or tutoring. Employers can create an account to set up their organization and invite their team. Staff and administrator accounts are set up by B&amp;S.</p>
  <div class="btns"><a class="btn" href="${links.signup}">Create an account</a><a class="btn ghost" href="#organizations">Training a team? See options</a></div>
  <p class="note">Trouble signing in? <a href="#contact">Contact us</a> or email <a href="mailto:info@bseducation.org">info@bseducation.org</a>.</p>
 </div></section>`;

module.exports = { signin, LEARN };
