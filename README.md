# Ismail Ali — Portfolio

My personal portfolio website, built with React, Vite and Tailwind CSS.

**Live site:** [ismailali.dev](https://ismailali.dev)

![Preview of ismailali.dev](public/og-image.png)

## About

I'm a web developer with 2+ years of professional experience building client websites on WordPress, Shopify, Squarespace and Duda. This portfolio is where I show my work and practise modern frontend development with React.

## Features

- **Client case studies:** 5 real projects with their own pages (`/case-studies/...`), each with its own title, description and canonical URL for SEO
- **5 languages:** English, German, French, Spanish and Arabic, with a full right-to-left layout for Arabic
- **Lazy-loaded translations:** only English ships in the main bundle; other languages load when selected
- **Working contact form:** react-hook-form and yup validation on the client, a Vercel serverless function with server-side validation and a honeypot spam trap
- **SEO and GEO:** meta and Open Graph tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`, `llms.txt` and a plain-HTML fallback for crawlers
- **Accessible:** semantic HTML, keyboard navigation, labelled form fields, ARIA states on menus, and animations that respect `prefers-reduced-motion`
- **Fast:** self-hosted variable font, no render-blocking third-party requests, case study pages loaded as a separate chunk, and analytics loaded only after the page is idle
- **Privacy-friendly analytics:** Vercel Web Analytics, which is cookieless, so no consent banner is needed
- **Responsive:** mobile-first layout tested from small phones to large desktops

## Lighthouse (mobile)

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| 90 | 100 | 100 | 100 |

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite 7 |
| Routing | React Router |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Translations | i18next, react-i18next |
| Forms | react-hook-form, yup |
| Email API | Vercel serverless function, Nodemailer |
| Icons | lucide-react, react-icons |
| Hosting & analytics | Vercel, Vercel Web Analytics |

## Project structure

```
api/
  send-email.js          Serverless function for the contact form
public/
  case-studies/          Case study images (WebP)
                         Plus favicon, Open Graph image, robots.txt, sitemap.xml, llms.txt
src/
  components/            Header, Footer, LanguageSwitcher, DeferredAnalytics
  data/
    caseStudies.js       All case study content (English)
  pages/
    Home.jsx             The one-page portfolio
    CaseStudyPage.jsx    /case-studies/:slug
  sections/              Hero, About, Skills, Projects, CaseStudies, Experience, Contact
  i18n/
    index.js             i18next setup with lazy-loaded languages
    locales/             en, de, fr, es, ar translation files
  utils/                 Page meta helper and section navigation hook
  validation/            Contact form schema (yup)
  App.jsx                Routes
  main.jsx
vercel.json              Sends every page URL to the React app (except /api)
```

## Run it locally

```bash
git clone https://github.com/Ismail-webdev/Personal-Portfolio.git
cd Personal-Portfolio
npm install
npm run dev
```

Open http://localhost:5173.

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

### Adding a case study

1. Add an image (1200×675, WebP) to `public/case-studies/`.
2. Copy one object in `src/data/caseStudies.js` and change the fields. Use only real facts, and don't name private clients.
3. Add the new URL to `public/sitemap.xml` and `public/llms.txt`.

## Contact form environment variables

The form sends email through Gmail. To use it, add these in Vercel (Settings → Environment Variables), or in a local `.env` file that is never committed:

| Variable | Value |
|---|---|
| `MY_EMAIL` | The Gmail address that sends and receives messages |
| `MY_EMAIL_APP_PASSWORD` | A Gmail [app password](https://myaccount.google.com/apppasswords), saved as a Secret in Vercel |

## Adding a language

1. Copy `src/i18n/locales/en.json` to a new file, for example `it.json`, and translate the values.
2. Add the language code to `supportedLanguages` in `src/i18n/index.js`.
3. Add it to the `languages` list in `src/components/LanguageSwitcher.jsx`, for example `{ code: "it", name: "Italiano" }`.

## Contact

- Portfolio: [ismailali.dev](https://ismailali.dev)
- LinkedIn: [linkedin.com/in/ismailali082](https://linkedin.com/in/ismailali082)

© Ismail Ali. The code is shared so others can learn from it; please don't publish it as your own portfolio.