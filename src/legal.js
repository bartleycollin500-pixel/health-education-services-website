// Privacy policy, terms of use and accessibility statement.
// Plain HTML; "#slug" links become real paths at build time.
const UPDATED = 'December 3, 2026';
const NAME = 'Health Education Services';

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
<p>Please don't send patient information or other protected health information through the form. We don't need it to help you.</p>

<h2>Information collected automatically</h2>
<p>This website doesn't use advertising, tracking cookies, or analytics tools. Like most websites, our hosting provider records basic technical information when you visit, such as your IP address, browser type and the pages requested, to keep the site running and secure.</p>

<h2>Services that help run this site</h2>
<ul>
<li><b>Netlify</b> hosts the website and receives contact form messages on our behalf.</li>
<li><b>Google Fonts</b> supplies the typefaces on our pages, so your browser contacts Google's servers to load them.</li>
</ul>
<p>Each service handles information under its own privacy policy. We don't sell, rent or trade your personal information, and we don't share it for others' marketing.</p>

<h2>How long we keep it</h2>
<p>We keep contact messages for as long as we need them to respond and to keep a record of our work with you, and then delete them.</p>

<h2>Your choices</h2>
<p>You can ask us to see, correct or delete the personal information you've sent us. You can also ask us to stop contacting you at any time. Use our <a href="#contact">contact page</a> or the email address at the bottom of this page.</p>

<h2>Children</h2>
<p>This website is for healthcare professionals, students and organizations. It isn't directed to children under 13, and we don't knowingly collect their information.</p>

<h2>Security</h2>
<p>The site is served over an encrypted (HTTPS) connection. No method of sending or storing information online is completely secure, but we take reasonable steps to protect what you send us.</p>

<h2>Changes to this policy</h2>
<p>If we change this policy, we'll post the new version here and update the date above.</p>`);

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
<p>We may update these terms and will post the new version here with a new date. Questions are welcome through our <a href="#contact">contact page</a>.</p>`);

const accessibility = page('Accessibility',
  `${NAME} wants everyone, including people with disabilities, to be able to use this website and our courses.`,
  `<h2>Our goal</h2>
<p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.</p>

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
<p>If something on this site is hard to use, please let us know through our <a href="#contact">contact page</a>, or call or email us using the details at the bottom of this page. Tell us the page and what happened, and we'll respond within one business day.</p>`);

module.exports = {
  privacy: { name: 'Privacy policy', desc: `How ${NAME} collects, uses and protects the information you share through this website.`, html: privacy },
  terms: { name: 'Terms of use', desc: `The terms for using the ${NAME} website, courses information and exam prep.`, html: terms },
  accessibility: { name: 'Accessibility', desc: `${NAME}'s commitment to an accessible website and courses, and how to report a problem.`, html: accessibility },
};
