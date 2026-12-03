# Health Education Services website

A fast static website: 7 main pages, 14 profession pages, exam prep and contact, built from the prototype approved on 3 December 2026.

## Build

```
node build.js
```

That writes the finished site into `dist/`. It needs Node.js 18 or newer and no other packages.

- `src/content.js`: all page text and the 14 professions (names, needs, exams). Edit this to change wording.
- `src/styles.css`: colours, fonts and layout.
- `src/site.js`: nursing level tabs, exam finder filter and the contact form.

## Free hosting

Connect this repository to Netlify or Cloudflare Pages (both free for a site this size):

- Build command: `node build.js`
- Publish (output) directory: `dist`

Every push to `main` then publishes the site automatically. Add your domain in the host's domain settings.

## Before launch

- Real phone number and email (now `(555) 014-2290` and `hello@example.com` in `build.js` and `src/site.js`).
- Contact form: create a free form endpoint (for example Formspree) and put its URL in the form's `data-endpoint` attribute in `src/content.js`.
- Expert profiles on the About page: fields, photos and resumes.
- Privacy policy, terms and accessibility statement text.
- When a custom domain is added, replace `https://health-education-services.netlify.app` in `build.js` (sitemap and robots.txt).
- Confirm exam names and renewal-hour figures.
