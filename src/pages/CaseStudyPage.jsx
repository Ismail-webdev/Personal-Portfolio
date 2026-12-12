import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Check, Mail } from "lucide-react";
import { caseStudies, getCaseStudy } from "../data/caseStudies";
import { setPageMeta } from "../utils/pageMeta";

const SITE = "https://ismailali.dev";

// Defined outside the page so React keeps them stable between renders
const Section = ({ title, children }) => (
  <section className="border-t border-primary-800 py-8">
    <h2 className="mb-4 text-2xl font-bold text-white">{title}</h2>
    {children}
  </section>
);

const List = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-primary-300 leading-relaxed">
        <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-400" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const CaseStudyPage = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  // Headings use English to match the English-only case study text
  const tEn = i18n.getFixedT("en");
  const study = getCaseStudy(slug);

  useEffect(() => {
    if (!study) {
      setPageMeta({ title: `${t("caseStudies.notFound")} | Ismail Ali`, robots: "noindex" });
      return;
    }
    setPageMeta({
      title: study.seoTitle,
      description: study.metaDescription,
      canonical: `${SITE}/case-studies/${study.slug}`,
    });
  }, [study, t]);

  if (!study) {
    return (
      <div className="container-custom px-4 pt-40 pb-24 text-center">
        <h1 className="mb-6 text-3xl font-bold text-white">{t("caseStudies.notFound")}</h1>
        <Link to="/#case-studies" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft size={18} aria-hidden="true" className="rtl:rotate-180" />
          {t("caseStudies.back")}
        </Link>
      </div>
    );
  }

  // Next case study of the same kind, looping back to the first
  const sameKind = caseStudies.filter((c) => c.kind === study.kind);
  const next = sameKind.length > 1 ? sameKind[(sameKind.indexOf(study) + 1) % sameKind.length] : null;
  const backTo = study.kind === "client" ? "/#case-studies" : "/#projects";

  return (
    <div className="pt-28 pb-20">
      <div className="container-custom max-w-4xl px-4">
        <Link
          to={backTo}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-primary-300 hover:text-accent-300"
        >
          <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
          {study.kind === "client" ? t("caseStudies.back") : t("caseStudies.home")}
        </Link>

        {i18n.resolvedLanguage !== "en" && (
          <p className="mb-6 rounded-lg border border-primary-700 bg-primary-800/60 px-4 py-3 text-sm text-primary-300">
            {t("caseStudies.englishOnly")}
          </p>
        )}

        <article lang="en" dir="ltr" className="text-left">
          <header className="mb-10">
            <p className="mb-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full border border-green-700/60 bg-green-900/30 px-3 py-1 font-medium text-green-300">
                {study.highlight}
              </span>
              <span className="text-primary-400">{study.category}</span>
            </p>
            <h1 className="mb-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
              {study.title}
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-primary-300">{study.summary}</p>

            <dl className="mb-8 grid gap-4 rounded-xl border border-primary-700 bg-primary-800/60 p-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-wide text-primary-400">Role</dt>
                <dd className="mt-1 font-medium text-white">{study.role}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-primary-400">
                  {study.kind === "client" ? "Agency" : "Type"}
                </dt>
                <dd className="mt-1 font-medium text-white">{study.company}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-primary-400">Year</dt>
                <dd className="mt-1 font-medium text-white">{study.year}</dd>
              </div>
            </dl>

            {(study.liveUrl || study.codeUrl) && (
              <div className="flex flex-wrap gap-4">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <ExternalLink size={18} aria-hidden="true" />
                    {tEn("caseStudies.liveSite")}
                  </a>
                )}
                {study.codeUrl && (
                  <a
                    href={study.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <Github size={18} aria-hidden="true" />
                    {tEn("caseStudies.viewCode")}
                  </a>
                )}
              </div>
            )}
          </header>

          <figure className="mb-6 overflow-hidden rounded-xl border border-primary-700 bg-primary-800">
            <img
              src={study.image}
              alt={study.imageAlt}
              width="1200"
              height="675"
              decoding="async"
              fetchpriority="high"
              className="h-auto w-full"
            />
          </figure>

          <Section title={tEn("caseStudies.overview")}>
            <p className="text-lg leading-relaxed text-primary-300">{study.overview}</p>
          </Section>
          <Section title={tEn("caseStudies.client")}>
            <p className="leading-relaxed text-primary-300">{study.client}</p>
          </Section>
          <Section title={tEn("caseStudies.challenge")}>
            <p className="leading-relaxed text-primary-300">{study.challenge}</p>
          </Section>
          <Section title={tEn("caseStudies.approach")}>
            <List items={study.approach} />
          </Section>
          <Section title={tEn("caseStudies.built")}>
            <List items={study.built} />
          </Section>
          <Section title={tEn("caseStudies.result")}>
            <p className="rounded-xl border border-green-700/50 bg-green-900/20 p-5 text-lg leading-relaxed text-green-100">
              {study.result}
            </p>
          </Section>
          <Section title={tEn("caseStudies.tech")}>
            <ul className="flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-primary-700 bg-primary-800 px-3 py-1 text-sm text-accent-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Section>
        </article>

        {/* Call to action */}
        <aside className="mt-10 rounded-2xl border border-accent-700/50 bg-gradient-to-br from-accent-900/30 to-primary-800 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">{t("caseStudies.ctaTitle")}</h2>
          <p className="mx-auto mb-6 max-w-xl text-primary-300">{t("caseStudies.ctaText")}</p>
          <Link to="/#contact" className="btn-primary inline-flex items-center gap-2">
            <Mail size={18} aria-hidden="true" />
            {t("caseStudies.ctaButton")}
          </Link>
        </aside>

        {next && (
          <nav aria-label={t("caseStudies.next")} className="mt-10 border-t border-primary-800 pt-8">
            <Link
              to={`/case-studies/${next.slug}`}
              className="group flex items-center justify-between gap-4 rounded-xl border border-primary-700 bg-primary-800 p-5 hover:border-accent-500"
            >
              <span>
                <span className="block text-sm text-primary-400">{t("caseStudies.next")}</span>
                <span lang="en" className="mt-1 block text-lg font-semibold text-white">
                  {next.title}
                </span>
              </span>
              <ArrowRight
                size={22}
                aria-hidden="true"
                className="shrink-0 text-accent-400 transition-transform group-hover:translate-x-1 rtl:rotate-180"
              />
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
};

export default CaseStudyPage;
