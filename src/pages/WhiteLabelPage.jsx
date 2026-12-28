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
} from "lucide-react";
import { setPageMeta } from "../utils/pageMeta";

const EMAIL = "ismail@ismailali.dev";
const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("White-label project")}`;
const WHATSAPP_HREF = `https://wa.me/919066082786?text=${encodeURIComponent(
  "Hi Ismail, I run an agency and I'd like to talk about white-label work."
)}`;

const SERVICES = [
  "Speed fixes",
  "Elementor and WooCommerce builds",
  "Landing pages",
  "Shopify edits",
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
              <a href={EMAIL_HREF} className="btn-primary inline-flex items-center justify-center px-6 py-3">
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

          <Section title="My promise">
            <ul className="space-y-3">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex gap-3 text-lg text-primary-200">
                  <ShieldCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-green-400" />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Recent result">
            <div className="rounded-xl border border-green-700/60 bg-green-900/20 p-6">
              <p className="mb-4 text-2xl font-bold text-white">
                Mobile PageSpeed from <span className="text-green-300">64 to 92</span>
              </p>
              <p className="mb-5 text-primary-300">
                A slow WordPress business site, made faster without changing its design.
              </p>
              <Link
                to="/case-studies/wordpress-speed-optimization"
                className="inline-flex items-center gap-2 font-semibold text-accent-300 hover:text-accent-200"
              >
                Read the case study
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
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
              <a href={EMAIL_HREF} className="btn-primary inline-flex items-center justify-center px-6 py-3">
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
