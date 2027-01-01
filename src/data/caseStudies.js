// Case studies shown in the "Client Case Studies" section and on /case-studies/:slug.
// Content is in English only. Facts only: no invented numbers, clients or claims.
// Private clients are never named. To add a case study, copy one object and change the fields.

export const caseStudies = [
  {
    slug: "wordpress-speed-optimization",
    // Short versions of client/result below, for the homepage card
    cardProblem:
      "A WordPress business site loaded slowly on mobile, hurting the user experience and search rankings.",
    cardResult:
      "Mobile PageSpeed 64 → 92, with the design, content and functionality unchanged.",
    kind: "client",
    title: "WordPress Speed Optimization",
    category: "WordPress · Performance",
    highlight: "Mobile PageSpeed 64 → 92",
    summary:
      "Speed optimisation for a WordPress business website: plugin cleanup, caching, image optimisation and render-blocking fixes raised mobile PageSpeed from 64 to 92, with no design changes.",
    seoTitle: "WordPress Speed Optimization Case Study | Ismail Ali",
    metaDescription:
      "How I raised a WordPress site's mobile PageSpeed score from 64 to 92 with plugin cleanup, caching and image optimisation, without changing the design.",
    image: "/case-studies/wordpress-speed.webp",
    imageAlt:
      "Mobile PageSpeed score improving from 64 before to 92 after optimisation",
    role: "Web Developer",
    company: "SNM Web",
    year: "2026",
    liveUrl: "",
    tags: ["WordPress", "Core Web Vitals", "Caching", "Image Optimization", "PHP"],
    overview:
      "I optimised a slow WordPress business website, raising its mobile Google PageSpeed score from 64 to 92.",
    client:
      "The client runs a business website on WordPress. The site loaded slowly, especially on mobile, which hurt the user experience and search rankings. They needed it faster.",
    challenge:
      "The site had to get faster without changing its design, content or functionality. Visitors and the client shouldn't notice anything different, except the speed. That ruled out shortcuts like removing features or rebuilding pages.",
    approach: [
      "Started with an audit in PageSpeed Insights and Chrome DevTools, to fix the real bottlenecks instead of guessing",
      "Removed what the site didn't need before optimising what it did, starting with unused plugins and CSS",
      "Optimised images, often the heaviest part of a page, without visible quality loss",
      "Served device-specific images where the site's responsive image support was limited, so phones don't download desktop-sized files",
      "Tested on desktop and mobile after each change, to make sure nothing broke",
    ],
    built: [
      "Audited performance with PageSpeed Insights and Chrome DevTools",
      "Removed unused plugins and CSS",
      "Configured caching",
      "Compressed images and converted them to modern formats",
      "Set up device-specific image delivery",
      "Fixed render-blocking resources",
    ],
    result:
      "Mobile Google PageSpeed improved from 64 to 92, with the design, content and functionality unchanged.",
  },
  {
    slug: "queensland-landscaping-website",
    // Short versions of client/result below, for the homepage card
    cardProblem:
      "A Queensland landscaping business needed a faster site (72 on mobile) that works well on every screen.",
    cardResult:
      "Mobile PageSpeed 72 → 92, fully responsive, with dedicated pages for key services.",
    kind: "client",
    title: "Queensland Landscaping Website",
    category: "Duda · Performance",
    highlight: "Mobile PageSpeed 72 → 92",
    summary:
      "Improved a Queensland landscaping website in Duda: responsive redesign, new service pages, image compression and lazy loading that raised mobile PageSpeed from 72 to 92.",
    seoTitle: "Duda Landscaping Website Case Study | Ismail Ali",
    metaDescription:
      "How I improved a Queensland landscaping website in Duda with service pages, image compression and lazy loading, raising mobile PageSpeed from 72 to 92.",
    image: "/case-studies/duda-landscaping.webp",
    imageAlt: "Mobile PageSpeed score improving from 72 before to 92 after",
    role: "Web Developer",
    company: "SNM Web",
    year: "2026",
    liveUrl: "",
    tags: ["Duda", "Responsive Design", "On-page SEO", "PageSpeed Optimization", "Image Optimization"],
    overview:
      "I improved a Queensland landscaping business's website in Duda, working on the design, responsive layouts, service pages and page speed.",
    client:
      "The client is a QBCC-licensed landscaping business in Queensland, Australia. They wanted a better overall website that loads faster, works properly on every screen size, and clearly presents the services they offer.",
    challenge:
      "The site scored 72 for mobile PageSpeed. It needed to load faster and work well on phones, tablets and desktops, while meeting the agency's design standards.",
    approach: [
      "Followed the agency's design standards and QA process, so every page met the agency's quality bar before launch",
      "Built layouts mobile-first, since many customers look up local services on their phones",
      "Kept the photos but made them lighter, and loaded them only when needed",
      "Gave each key service its own page, so visitors and search engines find exactly what they're looking for",
      "Added the business's QBCC licence badge to the footer, because Queensland customers look for licensed contractors before asking for a quote",
    ],
    built: [
      "Improved the overall design and page layouts in Duda",
      "Built responsive layouts for mobile, tablet and desktop",
      "Compressed images and added lazy loading to reduce page weight",
      "Created dedicated service (\"money\") pages for the business's key services",
      "Applied on-page SEO to the new pages",
      "Added a QBCC licence badge to the footer as a trust signal",
    ],
    result:
      "Mobile PageSpeed went from 72 to 92. The site is now fully responsive across mobile, tablet and desktop, with dedicated pages for the business's key services.",
  },
  {
    slug: "law-firm-google-ads-landing-pages",
    // Short versions of client/result below, for the homepage card
    cardProblem:
      "A law firm's Google Ads clicks needed landing pages that turn visitors into consultation requests.",
    cardResult:
      "The client reported more leads than with their previous landing pages, plus reusable templates for new practice areas.",
    kind: "client",
    title: "Law Firm Google Ads Landing Pages",
    category: "WordPress · Lead Generation",
    highlight: "More leads reported",
    summary:
      "Reusable WordPress landing page templates built with ACF Pro and PHP for a California law firm's Google Ads campaigns, designed to turn paid clicks into consultation requests.",
    seoTitle: "Law Firm Google Ads Landing Pages | Ismail Ali",
    metaDescription:
      "How I built reusable WordPress landing pages with ACF Pro and PHP for a California law firm's Google Ads campaigns, focused on consultation requests.",
    image: "/case-studies/law-firm-landing-pages.webp",
    imageAlt:
      "Law firm landing page hero with a consultation call to action and a free case review form",
    role: "Web Developer",
    company: "SNM Web",
    year: "2026",
    liveUrl: "",
    tags: ["WordPress", "ACF Pro", "PHP", "Google Ads", "Lead Generation"],
    overview:
      "I built a set of custom WordPress landing pages for a California law firm's Google Ads campaigns.",
    client:
      "The client is a California law firm that runs Google Ads for specific practice areas, such as CPS defense and domestic violence defense. They needed landing pages that turn paid ad clicks into consultation requests.",
    challenge:
      "Paid traffic is expensive, so every visitor counts. People searching for urgent legal help need to trust the firm quickly and reach out easily. The firm also needed new pages for different practice areas without rebuilding each one from scratch.",
    approach: [
      "Built reusable templates with ACF Pro and custom PHP, so new practice-area pages can be created by filling in fields rather than redesigning",
      "Kept the hero focused on one message with two clear actions: book a consultation or call directly",
      "Placed trust signals (badges and reviews) right below the hero, where hesitant visitors look first",
      "Repeated the call to action mid-page and at the end, so visitors never have to scroll back to act",
      "Added a short free case review form for visitors who prefer not to call",
    ],
    built: [
      "Custom WordPress landing page templates with ACF Pro and PHP",
      "Hero with dual CTAs: consultation booking and click-to-call",
      "Trust badges and reviews section",
      "Case-stage cards and a services grid",
      "Attorney bio and FAQ sections",
      "Mid-page CTA, closing CTA and a free case review form",
    ],
    result:
      "The client reported receiving more leads than with their previous landing pages. The reusable templates also make it easier to launch pages for new practice areas.",
  },
  {
    slug: "dental-saas-landing-page",
    // Short versions of client/result below, for the homepage card
    cardProblem:
      "A dental SaaS needed one page that explains many features without overwhelming busy practice owners.",
    cardResult:
      "A live, fully responsive page matching the approved Figma design, with a clear path to the free trial.",
    kind: "client",
    title: "Dental SaaS Landing Page",
    category: "WordPress · Elementor",
    highlight: "Built from Figma",
    summary:
      "A WordPress and Elementor landing page for a dental recall SaaS, built from Figma to drive free-trial signups. Fully responsive across desktop, tablet and mobile.",
    seoTitle: "Dental SaaS Landing Page Case Study | Ismail Ali",
    metaDescription:
      "How I built a responsive WordPress and Elementor landing page for a dental recall SaaS, from Figma design to a clear free-trial signup path.",
    image: "/case-studies/dental-saas-landing-page.webp",
    imageAlt:
      "Dental SaaS landing page hero: Turn Overdue Recalls Into Booked Appointments, with a free trial button and dashboard preview",
    role: "Web Designer",
    company: "Appiesoft Web Solutions",
    year: "2025",
    liveUrl: "https://smileorbit.com",
    tags: ["WordPress", "Elementor", "Figma", "Responsive Design"],
    overview:
      "I built the marketing landing page for a dental recall software product, taking it from a Figma design to a live WordPress site.",
    client:
      "The client is a SaaS company that helps dental practices turn overdue patient recalls into booked appointments. They needed a landing page that explains the product clearly and turns visitors into free-trial signups.",
    challenge:
      "The product covers a lot: patient recalls, SMS conversations, follow-ups, notes, Google reviews and results tracking. The page had to present all of it without overwhelming busy practice owners, while keeping one clear next step: start the free trial.",
    approach: [
      "Followed the Figma design closely, so the live page matched what the client had approved",
      "Placed the free-trial offer (\"Start Free – 14 Days\") in the hero, so the main action is visible immediately",
      "Broke the features into short cards that visitors can scan quickly",
      "Added a step-by-step process section to show how the product works before asking for a signup",
      "Built and checked dedicated layouts for desktop, tablet and mobile",
    ],
    built: [
      "Hero section with headline, product summary and free-trial call to action",
      "Feature cards for the product's core tools",
      "Step-by-step \"how it works\" section",
      "Testimonials section",
      "Dashboard visuals showing the product in use",
      "Navigation to Pricing and FAQs",
    ],
    result:
      "A live, fully responsive landing page that matches the approved Figma design and gives visitors a clear path from first visit to free-trial signup.",
  },
  {
    slug: "education-consulting-website-redesign",
    // Short versions of client/result below, for the homepage card
    cardProblem:
      "An education consultancy's live WordPress site needed a cleaner, more consistent look, without starting over.",
    cardResult:
      "A cleaner, consistent, fully responsive site the client can still manage on their own.",
    kind: "client",
    title: "Education Consulting Website Redesign",
    category: "WordPress · Redesign",
    highlight: "Redesign",
    summary:
      "A WordPress and Elementor redesign for an education consultancy supporting teachers: refreshed homepage, services, testimonials and newsletter sections, kept responsive and easy for the client to manage.",
    seoTitle: "Education Website Redesign Case Study | Ismail Ali",
    metaDescription:
      "How I redesigned an education consultancy's WordPress site in Elementor, with a cleaner homepage, services and testimonials, responsive and easy to manage.",
    image: "/case-studies/education-redesign.webp",
    imageAlt:
      "Education consulting website redesign: homepage, services, testimonials, blog previews and newsletter sections updated",
    role: "Web Designer",
    company: "Appiesoft Web Solutions",
    year: "2025",
    liveUrl: "https://teachermodsquad.com",
    tags: ["WordPress", "Elementor", "Web Design", "Responsive Design"],
    overview:
      "I redesigned an existing WordPress website for an education consultancy that supports teachers.",
    client:
      "The client is an education consultancy that supports teachers. Their WordPress site was already live, but they had new requirements and wanted the site updated to look cleaner, more professional and consistent, without starting over.",
    challenge:
      "This was a redesign, not a rebuild. I had to improve the existing site's layouts and styling to meet the new requirements while keeping its content intact, and keep it easy for the client to manage on their own afterwards.",
    approach: [
      "Worked within the existing WordPress and Elementor setup instead of rebuilding, which saves the client time and keeps their content safe",
      "Refined layouts and styling section by section, so the whole site feels consistent",
      "Kept the editing experience simple, so the client can update content without a developer",
      "Checked every updated section on desktop, tablet and mobile",
    ],
    built: [
      "Updated the homepage layout and styling",
      "Refined the services and principles sections",
      "Redesigned the testimonials section",
      "Updated the blog previews",
      "Improved the newsletter signup section",
      "Kept the full site responsive across all devices",
    ],
    result:
      "A cleaner, more professional and consistent website that meets the client's new requirements, stays fully responsive, and remains easy for the client to manage.",
  },
  {
    slug: "portfolio",
    kind: "personal",
    title: "My Portfolio Website",
    category: "React · Personal project",
    highlight: "Lighthouse 100 accessibility & SEO",
    summary:
      "My personal portfolio, built with React, Tailwind CSS and Framer Motion. Available in 5 languages including Arabic right-to-left, with Lighthouse scores of 100 for accessibility and SEO.",
    seoTitle: "React Portfolio Website Case Study | Ismail Ali",
    metaDescription:
      "How I built my multi-language React portfolio with Tailwind CSS and Framer Motion: 5 languages, Arabic RTL, and Lighthouse 100 for accessibility and SEO.",
    image: "/case-studies/portfolio.webp",
    imageAlt: "Homepage of ismailali.dev: Ismail Ali, Frontend Developer",
    role: "Designer & developer",
    company: "Personal project",
    year: "2026",
    liveUrl: "https://ismailali.dev",
    codeUrl: "https://github.com/Ismail-webdev/Personal-Portfolio",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "i18next", "Vercel"],
    overview:
      "I designed and built my personal portfolio as a fast, multi-language React site to showcase my web design and development work.",
    client:
      "This is my own project. I needed a site that presents my work and services clearly to business owners, agencies and employers in different countries, and that's easy to find on Google.",
    challenge:
      "My audience is international, so the site had to work in several languages, including Arabic, which reads right-to-left. It also needed smooth animations without slowing the site down, and React apps need extra care to be visible to search engines.",
    approach: [
      "Used React and Tailwind CSS to build reusable sections and keep the design consistent",
      "Loaded only English upfront, with other languages loading on demand, to keep the site fast",
      "Used Framer Motion for animations, and turned them off for visitors who prefer reduced motion",
      "Added structured data, a sitemap and a plain-HTML fallback, so search engines can read the site before JavaScript loads",
      "Built mobile-first with a dark theme and checked accessibility throughout",
    ],
    built: [
      "Animated sections: hero, about, skills, projects, case studies, experience and contact",
      "Case study pages with React Router",
      "5 languages: English, German, French, Spanish and Arabic, with a full right-to-left layout",
      "Contact form with validation, sent through a serverless function with spam protection",
      "SEO setup: meta tags, Open Graph share image, JSON-LD, sitemap and llms.txt",
      "Dark theme, fully responsive",
    ],
    result:
      "Google Lighthouse (mobile): Performance 90, Accessibility 100, Best Practices 100, SEO 100. The site appeared in Google search results within two days of launch, including in Google's AI-generated answer.",
  },
];

export const clientCaseStudies = caseStudies.filter((c) => c.kind === "client");

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
