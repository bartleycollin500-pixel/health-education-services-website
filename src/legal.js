// Privacy policy, terms of use and accessibility statement.
// Plain HTML; "#slug" links become real paths at build time.
const UPDATED = 'December 11, 2026';
const NAME = 'Health Education Services';
const MAIL = '14103 SW 153rd Terrace<br>Miami, FL 33177';
const contactBlock = `<h2>How to reach us</h2>
<p>${NAME}<br>${MAIL}<br>Email: <a href="mailto:info@bseducation.org">info@bseducation.org</a><br>Phone: <a href="tel:+17866237097">(786) 623-7097</a></p>`;

const page = (title, intro, body) => `<section class="band"><div class="wrap prose">
<h1>${title}</h1>
<p class="lead">${intro}</p>
<p class="note">Last updated ${UPDATED}</p>
${body}
</div></section>`;

const privacy = page('Privacy policy',
  `This policy explains what information ${NAME} collects through this website, how we use it, and the choices you have.`,
  `<h2>Information you give us</h2>
<p>When you use our contact form, you give us your name, email address, profession, the topic you're interested in, and your message. We use this only to answer you, and, if you ask, to arrange courses, tutoring or training.</p>
<p>When you sign up to be notified about new courses, you give us your email address and profession. We use these only to send you course news, and we remove you whenever you ask.</p>
<p>When you ask for team pricing or a syllabus, you give us your name, work email, organization, the number of learners, and the format and topics you're interested in. We use these only to prepare a quote and follow up with you.</p>
<p><b>We don't collect patient information.</b> This website isn't built to receive protected health information (PHI), and every form asks you to confirm that you won't send it. If PHI reaches us by mistake, we delete it.</p>

<h2>Information collected automatically</h2>
<p>This website doesn't use advertising, tracking cookies, or analytics tools. Like most websites, our hosting provider records basic technical information when you visit, such as your IP address, browser type and the pages requested, to keep the site running and secure.</p>

<h2>Subprocessors: services that help run this site</h2>
<ul>
<li><b>Netlify</b> hosts the website and receives form submissions (contact, quote and course news sign-ups) on our behalf.</li>
<li><b>Google Workspace</b> is our business email, where we read and answer your messages.</li>
<li><b>Unsplash</b> serves some of the photos on our pages, so your browser loads those images from Unsplash's servers, which receive your IP address and browser type.</li>
</ul>
<p>Each service handles information under its own privacy policy. We don't sell, rent or trade your personal information, and we don't share it for others' marketing.</p>

<h2>How long we keep it</h2>
<ul>
<li><b>Contact and quote requests:</b> kept for up to 2 years after our last conversation with you, then deleted.</li>
<li><b>Course news sign-ups:</b> kept until you unsubscribe or ask us to remove you.</li>
<li><b>Hosting logs:</b> kept by Netlify for a short period under its own policy to run and secure the site.</li>
<li><b>Anything containing patient information sent by mistake:</b> deleted as soon as we find it.</li>
</ul>

<h2>Your choices</h2>
<p>You can ask us to see, correct or delete the personal information you've sent us. You can also ask us to stop contacting you at any time. Use our <a href="#contact">contact page</a> or the email address at the bottom of this page.</p>

<h2>Children</h2>
<p>This website is for healthcare professionals, students and organizations. It isn't directed to children under 13, and we don't knowingly collect their information.</p>

<h2>Security</h2>
<p>The site is served over an encrypted (HTTPS) connection. No method of sending or storing information online is completely secure, but we take reasonable steps to protect what you send us.</p>

<h2>Changes to this policy</h2>
<p>If we change this policy, we'll post the new version here and update the date above.</p>

${contactBlock}`);

const terms = page('Terms of use',
  `By using this website, you agree to these terms. If you don't agree, please don't use the site.`,
  `<h2>About our content</h2>
<p>${NAME} provides continuing education, exam preparation and training for healthcare professionals. The information on this website is for general educational purposes. It isn't medical advice, and it doesn't replace your own professional judgment or your employer's policies.</p>

<h2>Licensing, renewal and certification rules</h2>
<p>Continuing education and certification requirements are set by state boards and certifying organizations, and they change. We work to keep the information on this site accurate, but you are responsible for confirming current requirements with your board or certifying body before you enroll or renew.</p>

<h2>Exam preparation</h2>
<p>Our exam prep and tutoring are designed to help you prepare. We can't guarantee that you'll pass any licensing or certification exam. We aren't affiliated with, or endorsed by, the organizations that write or give those exams, and exam names belong to their owners.</p>

<h2>Courses and services</h2>
<p>Prices, schedules, credit hours and other details for specific courses, tutoring or training are confirmed when you enroll or sign an agreement with us. If those details differ from this website, the enrollment details or agreement apply.</p>

<h2>Using this website</h2>
<p>Please don't misuse the site: for example, by trying to disrupt it, gain unauthorized access, or send spam through the contact form. The text, design and materials on this site belong to ${NAME}. You may view and print pages for your own use, but please don't copy or republish them without our permission.</p>

<h2>Links to other websites</h2>
<p>We link to state boards and other organizations for your convenience. We don't control those sites and aren't responsible for their content.</p>

<h2>No warranty</h2>
<p>This website is provided "as is." We don't promise that it will always be available, error-free or up to date. To the extent the law allows, ${NAME} isn't liable for losses that come from using, or being unable to use, this website.</p>

<h2>Governing law</h2>
<p>These terms are governed by the laws of the State of Florida, without regard to its conflict-of-law rules.</p>

<h2>Changes and questions</h2>
<p>We may update these terms and will post the new version here with a new date. Questions are welcome through our <a href="#contact">contact page</a>.</p>

${contactBlock}`);

const accessibility = page('Accessibility',
  `${NAME} wants everyone, including people with disabilities, to be able to use this website and our courses.`,
  `<h2>Our goal</h2>
<p>We are committed to meeting the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA, on this website and in our courses. We test new pages against this standard before they go live and fix problems we find.</p>

<h2>What we've done</h2>
<ul>
<li>Every page has a "Skip to content" link and works with a keyboard alone, with a visible focus outline.</li>
<li>Pages use clear headings, labeled form fields and descriptive links, so screen readers can follow them.</li>
<li>Text and buttons are designed for strong color contrast, and pages resize for phones and zoom.</li>
<li>Every page works without JavaScript.</li>
</ul>

<h2>Courses and materials</h2>
<p>If you need a course, tutoring session or handout in another format, such as captions, a transcript, large print or extra exam-prep time, tell us when you enroll and we'll work with you to provide it.</p>

<h2>Tell us about a problem</h2>
<p>If something on this site is hard to use, email <a href="mailto:info@bseducation.org?subject=Accessibility%20issue">info@bseducation.org</a> with the subject "Accessibility issue", use our <a href="#contact">contact page</a>, or call <a href="tel:+17866237097">(786) 623-7097</a>. Tell us the page and what happened, and we'll respond within one business day.</p>`);

const security = page('Security and data privacy',
  `How ${NAME} protects this website, our learning platform and the information you share with us. We describe only what is true today, and we mark what is still being built.`,
  `<h2>We don't need patient information</h2>
<p>Our courses, exam prep and AI practice tools are built so you never have to enter protected health information (PHI): no patient names, record numbers, dates of birth, Social Security numbers or other details that could identify a patient. Practice cases use made-up patients. Please don't type real patient details into our forms, emails or tools.</p>
<ul>
<li><b>On this website (in place now):</b> our contact and quote forms remind you not to include patient information.</li>
<li><b>On the learning platform (being built into launch):</b> free-text boxes and AI practice tools will show a no-PHI warning, ask you to confirm before you start, and check for common identifiers, such as Social Security, phone and record numbers, before anything is sent.</li>
</ul>

<h2>Your work isn't used to train AI</h2>
<p>We don't use what you type, upload or submit to train AI models. When the learning platform uses an outside AI service, we'll use business settings that don't keep your inputs or use them for training, and we won't store the full text of your AI prompts in our logs.</p>

<h2>How this website is protected (in place now)</h2>
<ul>
<li>Every page is served only over HTTPS, using modern TLS encryption (TLS 1.2 or newer), and browsers are told never to load our site without it.</li>
<li>Security headers stop other sites from framing our pages, limit what code can run, and keep the full page address private when you follow a link away from our site.</li>
<li>No advertising, tracking pixels, analytics tools or tracking cookies. See our <a href="#privacy">privacy policy</a>.</li>
<li>Form messages go only to our team, and our email runs on Google Workspace.</li>
</ul>

<h2>How the learning platform is designed (being built into launch)</h2>
<ul>
<li><b>Encryption:</b> data is encrypted in transit with TLS and stored by our database provider with AES-256 encryption at rest.</li>
<li><b>No passwords to steal:</b> you sign in with a secure, one-time link sent to your email, so we never store a password for you.</li>
<li><b>Role-based access:</b> participants, employers, staff and administrators each see only what their role needs. An employer sees their own team's enrollments and progress, never another organization's. Staff and administrator accounts are by invitation only.</li>
<li><b>No ads behind sign-in:</b> pages you see after signing in carry no marketing or advertising code.</li>
</ul>

<h2>Report a security concern</h2>
<p>If you think you've found a security problem, or you accidentally sent us patient information, email <a href="mailto:info@bseducation.org?subject=Security">info@bseducation.org</a> with "Security" in the subject. We'll confirm we got it within one business day, and we'll delete any patient information we received.</p>`);

// Shown on every form, above the submit button, with a required acknowledgment.
const phiBlock = (id, short) => `<p class="phi-warn" id="${id}-warn"><b>Do not send patient information.</b> ${short ? 'Only your email and profession are needed.' : 'Leave out patient names, dates of birth, record numbers and any other protected health information (PHI). We don\'t need it to help you.'}</p>
<label class="check" for="${id}"><input type="checkbox" id="${id}" name="phi-acknowledgment" value="Acknowledged" required> I understand I must not submit patient or protected health information.</label>`;

module.exports = {
  phiBlock,
  privacy: { name: 'Privacy policy', desc: `How ${NAME} collects, uses and protects the information you share through this website.`, html: privacy },
  terms: { name: 'Terms of use', desc: `The terms for using the ${NAME} website, courses information and exam prep.`, html: terms },
  security: { name: 'Security and data privacy', desc: `How ${NAME} protects this website and our learning platform: no patient information, encryption, sign-in and access controls, and no AI training on your work.`, html: security },
  accessibility: { name: 'Accessibility', desc: `${NAME}'s commitment to an accessible website and courses, and how to report a problem.`, html: accessibility },
};
