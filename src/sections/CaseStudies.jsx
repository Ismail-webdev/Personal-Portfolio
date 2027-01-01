import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { clientCaseStudies } from "../data/caseStudies";
import CardFacts from "../components/CardFacts";

const CaseStudies = () => {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  // Case study text is English-only; mark it so screen readers use the right pronunciation
  const contentLang = i18n.resolvedLanguage === "en" ? undefined : "en";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="case-studies" className="section-padding bg-primary-900">
      <div className="container-custom lg:px-0 px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("caseStudies.title")}
            </h2>
            <p className="text-lg text-primary-300 max-w-2xl mx-auto">
              {t("caseStudies.subtitle")}
            </p>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </motion.div>

          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {clientCaseStudies.map((study) => (
              <motion.li
                key={study.slug}
                variants={itemVariants}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-primary-700 bg-primary-800 shadow-lg transition-colors duration-300 hover:border-accent-500 focus-within:border-accent-500"
              >
                <div className="aspect-video overflow-hidden border-b border-primary-700 bg-primary-900">
                  <img
                    src={study.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="675"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div lang={contentLang} dir="ltr" className="flex flex-1 flex-col p-6 text-left">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-green-700/60 bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-300">
                      {study.highlight}
                    </span>
                    <span className="text-xs text-primary-400">{study.category}</span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {/* The link covers the whole card (after:inset-0), so the card is one big click target */}
                    <Link
                      to={`/case-studies/${study.slug}`}
                      className="after:absolute after:inset-0 after:rounded-xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent-400"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  {/* Card text is English (like the case studies), so the labels are too */}
                  <CardFacts
                    className="mb-5 flex-1"
                    items={[
                      ["Problem", study.cardProblem],
                      ["My role", `${study.role}, ${study.company}`],
                      ["Result", study.cardResult],
                    ]}
                  />
                  <span
                    dir={i18n.resolvedLanguage === "ar" ? "rtl" : "ltr"}
                    lang={i18n.resolvedLanguage}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent-300 group-hover:text-accent-200"
                  >
                    {t("caseStudies.readMore")}
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    />
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
