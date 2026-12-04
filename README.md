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

- Contact phone and email are temporary until the company domain exists: (786) 623-7097 and bartleycollin500@gmail.com, in `build.js`, `src/content.js` and `src/site.js`.
- Contact form uses Netlify Forms (form name `contact`). Turn on email notifications in Netlify: Project configuration > Notifications > Emails and webhooks > Form submission notifications.
- Expert profiles on the About page: fields, photos and resumes.
- Privacy policy, terms and accessibility statement text.
- The public address is `BASE` in `build.js` (https://bseducation.org). It feeds canonical links, link previews, the sitemap and robots.txt.
- Confirm exam names and renewal-hour figures.
