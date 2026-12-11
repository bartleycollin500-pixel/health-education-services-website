// Builds the static Health Education Services site into dist/.
// Run: node build.js
const fs = require('fs');
const path = require('path');
const { A, pages, esc } = require('./src/content.js');
const { aud } = require('./src/professions.js');
const { aiReadiness } = require('./src/aireadiness.js');
const { faq, notify, notifyThanks, ai, aiStrip, employer, quoteThanks } = require('./src/extras.js');

const SITE = 'Health Education Services';
// Public address of the site (custom domain, primary in Netlify).
const BASE = 'https://bseducation.org';
const out = path.join(__dirname, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(__dirname, 'src/styles.css'), path.join(out, 'styles.css'));
fs.copyFileSync(path.join(__dirname, 'src/site.js'), path.join(out, 'site.js'));
fs.copyFileSync(path.join(__dirname, 'src/share.png'), path.join(out, 'share.png'));
fs.copyFileSync(path.join(__dirname, 'src/favicon.svg'), path.join(out, 'favicon.svg'));
// Self-hosted Red Hat fonts (SIL Open Font License, see fonts/OFL.txt): no third-party font requests.
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, 'src/fonts'))) fs.copyFileSync(path.join(__dirname, 'src/fonts', f), path.join(out, 'fonts', f));

// Security headers for every page (Netlify reads dist/_headers).
// HSTS includes subdomains, so learn.bseducation.org must stay HTTPS-only.
const CSP = ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "font-src 'self'", "img-src 'self' data: https://images.unsplash.com", "connect-src 'self'", "form-action 'self'", "frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'", 'upgrade-insecure-requests'].join('; ');
fs.writeFileSync(path.join(out, '_headers'), `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: ${CSP}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
`);
fs.mkdirSync(path.join(out, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(out, '.well-known', 'security.txt'), `Contact: mailto:info@bseducation.org
Expires: ${new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 19)}Z
Preferred-Languages: en
Canonical: ${BASE}/.well-known/security.txt
Policy: ${BASE}/security/
`);

// "#slug" links become real paths; "#home" is the root.
const toPaths = html => html
  .replace(/href="#home"/g, 'href="/"')
  .replace(/href="#finder"/g, 'href="/exam-prep/#finder"')
  .replace(/href="#main"/g, 'href="@@MAIN"')
  .replace(/href="#([a-z0-9-]+)"/g, 'href="/$1/"')
  .replace(/href="@@MAIN"/g, 'href="#main"');

const { tutoring } = require('./src/tutoring.js');
const { photo, P } = require('./src/photos.js');
const { signin } = require('./src/signin.js');
const nav = [['who-we-serve', 'Who we serve'], ['exam-prep', 'Exam prep'], ['tutoring', 'Tutoring'],['services', 'Services'], ['organizations', 'Organizations'], ['ai-readiness', 'AI readiness'], ['resources', 'Resources'], ['about', 'About']];

const layout = (slug, title, desc, main) => toPaths(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="@@URL">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="@@URL">
<meta property="og:image" content="${BASE}/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE}: clinician-taught exam prep and CE that prepares healthcare teams to practice safely with AI">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b5d47">${slug === 'home' ? `
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: SITE, url: BASE + '/', telephone: '+1-786-623-7097', email: 'info@bseducation.org', address: { '@type': 'PostalAddress', streetAddress: '14103 SW 153rd Terrace', addressLocality: 'Miami', addressRegion: 'FL', postalCode: '33177', addressCountry: 'US' }, description: desc, areaServed: 'US' })}</script>` : ''}
<link rel="preload" href="/fonts/red-hat-text-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/red-hat-display-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="band"><nav class="wrap nav" aria-label="Main">
  <a class="logo" href="#home"><i aria-hidden="true">B<em>&amp;</em>S</i>${SITE}</a>
  ${nav.map(([s, n]) => `<a class="l" href="#${s}"${s === slug || (slug === 'audience' && s === 'who-we-serve') ? ' aria-current="page"' : ''}>${n}</a>`).join('\n  ')}
  <a class="btn ghost signin" href="#sign-in">Sign in</a>
  <a class="btn contact" href="#organizations">Train your team</a>
  <details class="menu"><summary><span aria-hidden="true">&#9776;</span> Menu</summary><div class="menu-panel"><a class="menu-cta" href="#organizations">Train your team</a>
  ${nav.map(([s, n]) => `<a href="#${s}"${s === slug || (slug === 'audience' && s === 'who-we-serve') ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a href="#contact">Contact us</a></div></details>
</nav></header>
<main id="main">
${main}
</main>
<footer class="band"><div class="wrap foot">
  <div><span class="logo foot-logo"><i aria-hidden="true">B<em>&amp;</em>S</i><b>${SITE}</b></span><p>Clinician-taught exam prep and CE that prepares healthcare teams to practice safely with AI, in formats that fit around clinical shifts.</p><p><a href="tel:+17866237097">(786) 623-7097</a><br><a href="mailto:info@bseducation.org">info@bseducation.org</a></p></div>
  <div><b>Professions</b>${A.map(a => `<a href="#${a.s}">${a.n}</a>`).join('')}</div>
  <div><b>Learn</b><a href="#exam-prep">Exam prep</a><a href="#tutoring">Tutoring</a><a href="#services">Services</a><a href="#organizations">Training for organizations</a><a href="#resources">CE requirements by state</a><a href="#ai-readiness">AI readiness for teams</a><a href="#ai-in-healthcare">AI in healthcare</a></div>
  <div><b>Company</b><a href="#sign-in">Sign in to the learning platform</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#privacy">Privacy</a><a href="#security">Security &amp; Data Privacy</a><a href="#terms">Terms</a><a href="#accessibility">Accessibility</a><a href="#faq">FAQ</a></div>
</div><p class="wrap note">&copy; ${new Date().getFullYear()} B&amp;S ${SITE}</p></footer>
<script src="/site.js" defer></script>
</body>
</html>
`);

const write = (rel, html) => {
  const dir = path.join(out, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html.replace(/@@URL/g, `${BASE}/${rel}${rel ? '/' : ''}`));
};

// Exam finder table is rendered in full so it works without JavaScript.
const examRows = A.map(a => `<tr data-prof="${a.s}"><td><a href="#${a.s}">${a.n}</a></td><td>${a.ex.map(esc).join(', ')}</td></tr>`).join('');

const meta = {
  home: [`${SITE} | Clinician-taught exam prep and CE for practicing safely with AI`, 'Clinician-taught exam prep and CE that prepares healthcare teams to practice safely with AI. For nurses, therapists, pharmacy, imaging, lab, home health and allied health professionals.'],
  'who-we-serve': [`Who we serve | ${SITE}`, 'Courses, renewal hours and exam prep for 14 healthcare professions.'],
  'exam-prep': [`Exam prep and tutoring | ${SITE}`, 'Diagnostic tests, study plans, tutoring and practice exams for healthcare licensing and certification exams.'],
  services: [`Services | ${SITE}`, 'Online courses, live workshops, on-site training, exam prep, custom curriculum and patient education materials.'],
  organizations: [`Training for organizations | ${SITE}`, 'Onboarding, compliance, in-service and group exam prep for hospitals, clinics, agencies and schools.'],
  resources: [`Resources | ${SITE}`, 'Continuing education and certification requirements by state for nurses, APRNs, PTs, PTAs, OTs and OTAs.'],
  about: [`About | ${SITE}`, 'Meet the clinicians and educators behind Health Education Services.'],
  contact: [`Contact | ${SITE}`, 'Tell us your role and what you need. We reply within one business day.'],
};

for (const [slug, [title, desc]] of Object.entries(meta)) {
  let main = pages[slug]();
  if (slug === 'exam-prep') main = main.replace('<tbody id="exams"></tbody>', `<tbody id="exams">${examRows}</tbody>`) + aiStrip('Your study plan includes how AI tools show up in real practice, so you are ready for the job, not just test day.') + notify(A, '', 'Get notified when exam prep opens');
  if (slug === 'organizations') main += employer(A);
  write(slug === 'home' ? '' : slug, layout(slug, title, desc, main));
}

for (const a of A) {
  let main = aud(a);
  if (P[a.s]) main = main.replace(`<div class="big" aria-hidden="true">${a.c}</div>`, photo(a.s));
  if (a.levels) {
    // Render every level panel; site.js shows one at a time.
    const panels = a.levels.map((l, i) => `<div class="card lvl" data-l="${i}"${i === 1 ? '' : ' hidden'} style="margin-top:14px"><h3>${l[0]}</h3><p>${esc(l[1])}</p><ul class="list">${l[2].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
    main = main.replace('<div class="card" id="lvl" style="margin-top:14px"></div>', panels);
  }
  main = main.replace('<section class="band"><div class="wrap"><h2>Training your', notify(A, a.n, 'Get notified when courses open') + '\n <section class="band mint"><div class="wrap"><h2>Training your');
  write(a.s, layout('audience', `${a.n} | ${SITE}`, a.who, main));
}

write('tutoring', layout('tutoring', `Tutoring for healthcare professionals | ${SITE}`, 'One-on-one and small-group tutoring from clinicians in your profession: licensure and certification exams, retakes, nursing and allied health courses, and clinical skills.', tutoring(aiStrip) + notify(A, '', 'Get the free sample diagnostic when it\'s ready').replace('<label for="nf-p">', '<input type="hidden" name="interest" value="Tutoring sample diagnostic"><label for="nf-p">')));
write('sign-in', layout('sign-in', `Sign in | ${SITE}`, 'Sign in to the B&S learning platform as a participant, employer, staff member or administrator, or create an account.', signin()));
write('faq', layout('faq', `FAQ | ${SITE}`, 'Answers about renewal credit, certificates, exam prep, tutoring, team training and pricing.', faq()));
write('ai-in-healthcare', layout('ai-in-healthcare', `AI in healthcare training | ${SITE}`, 'Clinician-taught AI training for nurses, therapists, pharmacy, imaging, lab and home health: safety, privacy, bias and the tools for your role.', ai(A).replace('<div class="big" aria-hidden="true">AI</div>', photo('ai-in-healthcare'))));
write('ai-readiness', layout('ai-readiness', `AI readiness for healthcare teams | ${SITE}`, 'Training that helps nurses, therapists and their leaders use AI tools safely, with the clinician always in charge: online course, team workshops, leadership briefings and nursing school modules.', aiReadiness(photo('ai-in-healthcare')).replace('<section class="band deep"><div class="wrap"><h2>Not sure', notify(A, '', 'Self-paced course opening soon').replace('<p>Leave your email and we\'ll tell you when new courses and exam prep open', '<p>AI in Clinical Practice, about 90 minutes online at your own pace. Leave your email and we\'ll tell you when it opens').replace('<label for="nf-p">', '<input type="hidden" name="interest" value="AI in Clinical Practice"><label for="nf-p">') + '\n<section class="band deep"><div class="wrap"><h2>Not sure')));
write('quote/thanks', layout('organizations', `Quote request sent | ${SITE}`, 'Quote request sent', quoteThanks));
write('notify/thanks', layout('notify', `You're on the list | ${SITE}`, 'Sign-up confirmed', notifyThanks));

const legalPages = require('./src/legal.js');
const legal = Object.keys(legalPages);
for (const [slug, p] of Object.entries(legalPages)) {
  write(slug, layout(slug, `${p.name} | ${SITE}`, p.desc, p.html));
}

write('contact/thanks', layout('contact', `Message sent | ${SITE}`, 'Message sent', `<section class="band"><div class="wrap"><h1>Thanks, your message was sent</h1><p class="lead">What happens next: we'll reply from info@bseducation.org within one business day. Need it sooner? Call <a href="tel:+17866237097">(786) 623-7097</a>.</p><div class="btns"><a class="btn" href="#resources">See CE requirements by state</a><a class="btn ghost" href="#exam-prep">Find my exam</a></div></div></section>`));

write('404', layout('404', `Page not found | ${SITE}`, 'Page not found', `<section class="band"><div class="wrap"><h1>Page not found</h1><p class="lead">That page doesn't exist. Try the menu above, or start from the home page.</p><div class="btns"><a class="btn" href="#home">Go to the home page</a></div></div></section>`));
fs.renameSync(path.join(out, '404', 'index.html'), path.join(out, '404.html'));
fs.rmdirSync(path.join(out, '404'));

// lastmod = build date (every deploy rebuilds every page).
const LASTMOD = new Date().toISOString().slice(0, 10);
const urls = ['', ...Object.keys(meta).filter(s => s !== 'home'), ...A.map(a => a.s), ...legal, 'faq', 'ai-readiness', 'ai-in-healthcare', 'tutoring', 'sign-in'];
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${BASE}/${u}${u ? '/' : ''}</loc><lastmod>${LASTMOD}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);

console.log(`Built ${urls.length + 1} pages into dist/`);
