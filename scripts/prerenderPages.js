// Vite build plugin: writes a separate HTML file for each page below, with that
// page's own title, description, canonical URL, link-preview tags (WhatsApp,
// LinkedIn, Slack), structured data and plain-HTML fallback text.
// Link previews and many crawlers don't run JavaScript, so without this they
// would show the homepage's details for every page.
// vercel.json must have a matching rewrite for each page (the build checks this).
import fs from "node:fs";
import path from "node:path";
import {
  WHITE_LABEL_URL,
  WHITE_LABEL_TITLE,
  WHITE_LABEL_DESCRIPTION,
  whiteLabelSchema,
} from "../src/data/whiteLabelSeo.js";
import { caseStudies } from "../src/data/caseStudies.js";

const SITE = "https://ismailali.dev";
const PERSON = { "@type": "Person", "@id": `${SITE}/#person`, name: "Ismail Ali", url: `${SITE}/` };

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const link = (href, text) => `<a href="${esc(href)}" style="color: #f0abfc">${esc(text)}</a>`;

function pages() {
  const list = [
    {
      route: "/white-label",
      url: WHITE_LABEL_URL,
      title: WHITE_LABEL_TITLE,
      description: WHITE_LABEL_DESCRIPTION,
      ogType: "website",
      ogTitle: "White-label WordPress developer for agencies",
      ogDescription:
        "You win the client. I build the site, under your brand. Speed fixes, Elementor and WooCommerce builds, landing pages and Shopify edits.",
      schema: whiteLabelSchema,
      body: [
        `<h1 style="color: #fff; font-size: 40px; margin: 0">White-label WordPress developer for agencies</h1>`,
        `<p style="font-size: 20px">You win the client. I build the site, under your brand.</p>`,
        `<p>Speed fixes, Elementor and WooCommerce builds, landing pages, Shopify edits and Duda sites, by Ismail Ali.</p>`,
        `<p>Reply within 24 hours, Mon–Sat. Small fixes in 1–2 working days, page builds in 3–5 working days.</p>`,
        `<p>Recent result: ${link("/case-studies/wordpress-speed-optimization", "mobile PageSpeed 64 to 92")}.</p>`,
        `<p>${link("mailto:ismail@ismailali.dev", "ismail@ismailali.dev")} · ${link("/", "Portfolio")}</p>`,
      ],
    },
  ];

  for (const study of caseStudies) {
    const url = `${SITE}/case-studies/${study.slug}`;
    list.push({
      route: `/case-studies/${study.slug}`,
      url,
      title: study.seoTitle,
      description: study.metaDescription,
      ogType: "article",
      ogTitle: `${study.title}: ${study.highlight}`,
      ogDescription: study.summary,
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.metaDescription,
        url,
        mainEntityOfPage: url,
        image: `${SITE}${study.image}`,
        inLanguage: "en",
        author: PERSON,
        publisher: PERSON,
        keywords: study.tags.join(", "),
        about: study.category,
      },
      body: [
        `<p>${link("/#case-studies", "← Ismail Ali, case studies")}</p>`,
        `<p style="color: #f0abfc">${esc(study.category)} · ${esc(study.highlight)}</p>`,
        `<h1 style="color: #fff; font-size: 36px; margin: 0">${esc(study.title)}</h1>`,
        `<p>${esc(study.summary)}</p>`,
        `<h2 style="color: #fff; font-size: 20px">Result</h2>`,
        `<p>${esc(study.result)}</p>`,
        `<p>${esc(study.role)}, ${esc(study.company)}, ${esc(study.year)}. Tools: ${esc(study.tags.join(", "))}.</p>`,
      ],
    });
  }
  return list;
}

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in index.html`);
  return html.replace(pattern, () => replacement);
}

function pageHtml(html, page) {
  const tags = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`, "title"],
    [/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(page.description)}" />`, "description"],
    [/<link rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${page.url}" />`, "canonical"],
    [/<meta property="og:type"[^>]*\/>/, `<meta property="og:type" content="${page.ogType}" />`, "og:type"],
    [/<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${page.url}" />`, "og:url"],
    [/<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${esc(page.ogTitle)}" />`, "og:title"],
    [/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(page.ogDescription)}" />`, "og:description"],
    [/<meta name="twitter:title"[^>]*\/>/, `<meta name="twitter:title" content="${esc(page.ogTitle)}" />`, "twitter:title"],
    [/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${esc(page.ogDescription)}" />`, "twitter:description"],
    [
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, "\\u003c")}</script>`,
      "structured data",
    ],
    [
      /<main[\s\S]*?<\/main>/,
      `<main style="max-width: 720px; margin: 0 auto; padding: 96px 20px; color: #cbd5e1; font-family: system-ui, sans-serif; line-height: 1.6">\n        ${page.body.join("\n        ")}\n      </main>`,
      "fallback content",
    ],
  ];
  for (const [pattern, replacement, label] of tags) html = replaceOnce(html, pattern, replacement, label);
  return html;
}

export default function prerenderPages() {
  let root = ".";
  let outDir = "dist";
  return {
    name: "prerender-pages",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const rewrites = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8")).rewrites;
      for (const page of pages()) {
        const file = `${page.route}/index.html`;
        if (!rewrites.some((r) => r.source === page.route && r.destination === file)) {
          throw new Error(`prerender: add { "source": "${page.route}", "destination": "${file}" } to vercel.json`);
        }
        fs.mkdirSync(path.join(outDir, page.route), { recursive: true });
        fs.writeFileSync(path.join(outDir, file), pageHtml(html, page));
      }
    },
  };
}
