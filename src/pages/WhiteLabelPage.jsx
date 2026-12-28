import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  Gauge,
  LayoutTemplate,
  Clock,
  ShieldCheck,
  Linkedin,
  Quote,
} from "lucide-react";
import { setPageMeta } from "../utils/pageMeta";
import { getCaseStudy } from "../data/caseStudies";
import { testimonials } from "../data/testimonials";

const EMAIL = "ismail@ismailali.dev";
const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("White-label project")}`;
const WHATSAPP_HREF = `https://wa.me/919066082786?text=${encodeURIComponent(
  "Hi Ismail, I run an agency and I'd like to talk about white-label work.",
)}`;

const SERVICES = [
  "Speed fixes",
  "Elementor and WooCommerce builds",
  "Landing pages",
  "Shopify edits",
  "Duda sites",
];

const TOOLS = [
  "WordPress",
  "Elementor Pro",
  "WooCommerce",
  "ACF Pro",
  "Shopify",
  "Duda",
  "Figma",
  "PageSpeed Insights",
  "Loom",
];

// Real client results, taken from the case studies
const RESULTS = [
  "wordpress-speed-optimization",
  "queensland-landscaping-website",
  "law-firm-google-ads-landing-pages",
].map(getCaseStudy);

const FAQ = [
  {
    q: "How do I pay?",
    a: (
      <>
        New agencies pay 50% upfront and 50% on delivery. After that, monthly hours are paid at the
        start of each month. Pay by Wise, PayPal or bank transfer, whichever suits you.
      </>
    ),
  },
  {
    q: "Are revisions included?",
    a: (
      <>
        Yes. A fixed price usually includes 2 rounds of revisions on the agreed scope. For bigger
        projects, we agree the number in the quote.
      </>
    ),
  },
  {
    q: "How do you get access to the site?",
    a: "Create a separate login for me with only the access the task needs. I never ask for your main account password, and you can remove my access when the work is done.",
  },
  {
    q: "What if something breaks?",
    a: (
      <>
        I take a full backup before making any changes, and I test on a staging site first, so your
        client's live site isn't touched until you approve.
      </>
    ),
  },
  {
    q: "When are you available?",
    a: (
      <>
        I'm based in India (IST, UTC+5:30) and currently work on agency projects in the evenings and
        at weekends (IST), which overlaps with UK mornings and Australian afternoons. I'm also open
        to a full-time role with the right agency.
      </>
    ),
  },
];

const OFFERS = [
  {
    icon: Gauge,
    title: "Speed fix",
    text: "A faster mobile site, with a before-and-after report you can send to your client.",
  },
  {
    icon: LayoutTemplate,
    title: "Page build",
    text: "Your design turned into an Elementor page, responsive on desktop, tablet and mobile.",
  },
  {
    icon: Clock,
    title: "Monthly hours",
    text: "A fixed block of hours each month, such as 10 hours, for edits and fixes across your client sites.",
  },
];

const STEPS = [
  "Send me the design or site link.",
  "Get a fixed price and delivery date.",
  "Review the work on a staging site.",
  "You deliver it to your client.",
];

const PROMISES = [
  "I don't contact your clients.",
  "I'm happy to sign an NDA.",
  "I tell you early if anything may run late.",
];

// Defined outside the page so React keeps it stable between renders
const Section = ({ title, children }) => (
  <section className="border-t border-primary-800 py-10">
    <h2 className="mb-6 text-2xl md:text-3xl font-bold text-white">{title}</h2>
    {children}
  </section>
);

const WhiteLabelPage = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    setPageMeta({
      title: "White-label WordPress Developer for Agencies | Ismail Ali",
      description:
        "White-label WordPress developer for agencies: speed fixes, Elementor and WooCommerce builds, landing pages and Shopify edits, under your brand.",
      canonical: "https://ismailali.dev/white-label",
    });
  }, []);

  return (
    <div className="pt-28 pb-20">
      <div className="container-custom max-w-4xl px-4">
        <Link
          to="/#services"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-primary-300 hover:text-accent-300"
        >
          <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
          {t("caseStudies.home")}
        </Link>

        {i18n.resolvedLanguage !== "en" && (
          <p className="mb-6 rounded-lg border border-primary-700 bg-primary-800/60 px-4 py-3 text-sm text-primary-300">
            {t("services.englishOnlyPage")}
          </p>
        )}

        {/* The page text is English; mark it so browsers and screen readers treat it as English */}
        <article lang="en" dir="ltr" className="text-left">
          <header className="pb-10">
            <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-400">
                  For agencies
                </p>
                <h1 className="mb-5 text-4xl md:text-5xl font-bold leading-tight text-white">
                  White-label WordPress developer for agencies
                </h1>
                <p className="mb-8 text-xl text-primary-300">
                  You win the client. I build the site, under your brand.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={EMAIL_HREF}
                    className="btn-primary inline-flex items-center justify-center px-6 py-3"
                  >
                    <Mail size={20} className="me-2" aria-hidden="true" />
                    Email me
                  </a>
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center justify-center px-6 py-3"
                  >
                    <MessageCircle size={20} className="me-2" aria-hidden="true" />
                    WhatsApp
                    <span className="sr-only"> (opens WhatsApp)</span>
                  </a>
                </div>
              </div>

              {/* Proof on the first screen: a real before/after result */}
              <Link
                to="/case-studies/wordpress-speed-optimization"
                className="block rounded-2xl border border-primary-700 bg-primary-800 p-6 text-center shadow-xl transition-colors hover:border-accent-500 md:w-72"
              >
                <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-primary-400">
                  Mobile PageSpeed, client site
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div>
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-400 text-2xl font-bold text-amber-300">
                      64
                    </span>
                    <span className="mt-2 block text-sm text-primary-400">Before</span>
                  </div>
                  <ArrowRight size={22} aria-hidden="true" className="mb-6 text-primary-400" />
                  <div>
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-green-400 text-2xl font-bold text-green-300">
                      92
                    </span>
                    <span className="mt-2 block text-sm text-primary-400">After</span>
                  </div>
                </div>
                <p className="mt-5 text-sm font-semibold text-accent-300">See the case study →</p>
              </Link>
            </div>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-primary-700 bg-primary-800/60 p-4">
                <dt className="text-sm text-primary-400">Reply time</dt>
                <dd className="mt-1 font-semibold text-white">Within 24 hours, Mon–Sat</dd>
              </div>
              <div className="rounded-xl border border-primary-700 bg-primary-800/60 p-4">
                <dt className="text-sm text-primary-400">Small fixes</dt>
                <dd className="mt-1 font-semibold text-white">1–2 working days</dd>
              </div>
              <div className="rounded-xl border border-primary-700 bg-primary-800/60 p-4">
                <dt className="text-sm text-primary-400">Page build</dt>
                <dd className="mt-1 font-semibold text-white">3–5 working days</dd>
              </div>
            </dl>
          </header>

          <Section title="What I do">
            <ul className="flex flex-wrap gap-3">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-primary-600 bg-primary-800 px-4 py-2 text-primary-200"
                >
                  {service}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Tools I work with">
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md border border-primary-700 bg-primary-900 px-3 py-1.5 text-sm text-primary-300"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Ways to work together">
            <ul className="grid gap-6 md:grid-cols-3">
              {OFFERS.map((offer) => (
                <li
                  key={offer.title}
                  className="rounded-xl border border-primary-700 bg-primary-800 p-6"
                >
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-600 text-white">
                    <offer.icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-white">{offer.title}</h3>
                  <p className="leading-relaxed text-primary-300">{offer.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="How it works">
            <ol className="grid gap-4 sm:grid-cols-2">
              {STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-4 rounded-xl border border-primary-700 bg-primary-800/60 p-5"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-accent-500 text-sm font-bold text-accent-300"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1.5 text-primary-200">{step}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Recent results">
            <ul className="grid gap-6 md:grid-cols-3">
              {RESULTS.map((study) => (
                <li
                  key={study.slug}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-primary-700 bg-primary-800 transition-colors hover:border-accent-500"
                >
                  <img
                    src={study.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="675"
                    className="aspect-video w-full object-cover object-top"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="mb-2 self-start rounded-full border border-green-700/60 bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-300">
                      {study.highlight}
                    </span>
                    <h3 className="mb-4 flex-1 font-bold text-white">
                      <Link
                        to={`/case-studies/${study.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent-400"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-300">
                      Read the case study
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-primary-300">
              15+ client websites built inside agencies since 2024. Client names stay private.
            </p>
          </Section>

          {testimonials.length > 0 && (
            <Section title="What people say">
              <ul className="grid gap-6 md:grid-cols-2">
                {testimonials.map((review) => (
                  <li
                    key={review.name}
                    className="rounded-xl border border-primary-700 bg-primary-800 p-6"
                  >
                    <Quote size={24} aria-hidden="true" className="mb-3 text-accent-400" />
                    <blockquote className="mb-4 text-lg leading-relaxed text-primary-200">
                      “{review.quote}”
                    </blockquote>
                    <p className="font-semibold text-white">
                      {review.link ? (
                        <a
                          href={review.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent-300"
                        >
                          {review.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        review.name
                      )}
                    </p>
                    <p className="text-sm text-primary-400">
                      {[review.role, review.company].filter(Boolean).join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="My promise">
            <ul className="space-y-3">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex gap-3 text-lg text-primary-200">
                  <ShieldCheck
                    size={22}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-green-400"
                  />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Questions agencies ask">
            <dl className="space-y-4">
              {FAQ.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-primary-700 bg-primary-800/60 p-5"
                >
                  <dt className="mb-2 font-semibold text-white">{item.q}</dt>
                  <dd className="leading-relaxed text-primary-300">{item.a}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Who you're working with">
            <div className="flex flex-col sm:flex-row items-start gap-5 rounded-xl border border-primary-700 bg-primary-800 p-6">
              <img
                src="/profilepic.jpg"
                alt="Ismail Ali"
                width="96"
                height="96"
                loading="lazy"
                className="h-24 w-24 shrink-0 rounded-full border-2 border-accent-500 object-cover"
              />
              <div>
                <p className="text-xl font-bold text-white">Ismail Ali</p>
                <p className="mb-3 text-primary-300">
                  Web developer with 2+ years building and maintaining client websites inside
                  digital agencies: WordPress, Shopify, Duda and React.
                </p>
                <a
                  href="https://linkedin.com/in/ismailali082"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent-300 hover:text-accent-200"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn profile
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </Section>

          <section className="mt-6 rounded-2xl border border-accent-700 bg-gradient-to-br from-accent-900/40 to-primary-800 p-8 text-center">
            <h2 className="mb-3 text-2xl md:text-3xl font-bold text-white">
              Start with one small paid task
            </h2>
            <p className="mb-6 text-primary-300">
              See how I work before you commit to anything bigger.
            </p>
            <ul className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-primary-300">
              <li className="inline-flex items-center gap-2">
                <Check size={16} className="text-green-400" aria-hidden="true" />
                Clear written updates
              </li>
              <li className="inline-flex items-center gap-2">
                <Check size={16} className="text-green-400" aria-hidden="true" />
                Loom walkthrough with every delivery
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={EMAIL_HREF}
                className="btn-primary inline-flex items-center justify-center px-6 py-3"
              >
                <Mail size={20} className="me-2" aria-hidden="true" />
                {EMAIL}
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center px-6 py-3"
              >
                <MessageCircle size={20} className="me-2" aria-hidden="true" />
                WhatsApp
                <span className="sr-only"> (opens WhatsApp)</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};

export default WhiteLabelPage;
