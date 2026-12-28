import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Layers, Gauge, MousePointerClick, Code2, Check, PlayCircle, Mail, ArrowRight } from "lucide-react";

// Short intro video (YouTube). Opens in a new tab instead of an embedded player,
// so the homepage doesn't load YouTube's heavy scripts.
const INTRO_VIDEO_URL = "https://www.youtube.com/watch?v=TLsGUlypvOk";

const SERVICES = [
  { key: "whiteLabel", icon: Layers },
  { key: "speed", icon: Gauge },
  { key: "landing", icon: MousePointerClick },
  { key: "react", icon: Code2 },
];

const STEPS = ["brief", "build", "check", "launch"];

const Services = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const badges = t("services.badges", { returnObjects: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="services" className="section-padding bg-primary-800">
      <div className="container-custom lg:px-0 px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("services.title")}
            </h2>
            <p className="text-lg text-primary-300 max-w-2xl mx-auto">
              {t("services.subtitle")}
            </p>
            <div className="w-24 h-1 bg-accent-600 mx-auto mt-4 rounded-full" />
          </motion.div>

          {/* What I offer */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {SERVICES.map((service) => (
              <motion.li
                key={service.key}
                variants={itemVariants}
                className="flex flex-col rounded-xl border border-primary-700 bg-primary-900 p-6 shadow-lg transition-colors duration-300 hover:border-accent-500"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-600 text-white">
                  <service.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">
                  {t(`services.items.${service.key}.title`)}
                </h3>
                <p className="flex-1 leading-relaxed text-primary-300">
                  {t(`services.items.${service.key}.text`)}
                </p>
                {service.key === "whiteLabel" && (
                  <Link
                    to="/white-label"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 hover:text-accent-200"
                  >
                    {t("services.agencyLink")}
                    <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                )}
              </motion.li>
            ))}
          </ul>

          {/* How I work */}
          <motion.h3
            variants={itemVariants}
            className="mb-8 text-center text-2xl font-bold text-white"
          >
            {t("services.processTitle")}
          </motion.h3>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {STEPS.map((step, index) => (
              <motion.li
                key={step}
                variants={itemVariants}
                className="relative rounded-xl border border-primary-700 bg-primary-900/60 p-6"
              >
                <span
                  aria-hidden="true"
                  className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-accent-500 text-sm font-bold text-accent-300"
                >
                  {index + 1}
                </span>
                <h4 className="mb-1 font-semibold text-white">
                  {t(`services.steps.${step}.title`)}
                </h4>
                <p className="text-sm leading-relaxed text-primary-300">
                  {t(`services.steps.${step}.text`)}
                </p>
              </motion.li>
            ))}
          </ol>

          {/* Working style + call to action */}
          <motion.div variants={itemVariants} className="text-center">
            {Array.isArray(badges) && (
              <ul className="mb-8 flex flex-wrap justify-center gap-3">
                {badges.map((badge) => (
                  <li
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-primary-600 bg-primary-900 px-4 py-2 text-sm text-primary-200"
                  >
                    <Check size={16} className="text-green-400" aria-hidden="true" />
                    {badge}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary px-8 py-3 w-full sm:w-auto inline-flex items-center justify-center"
              >
                <Mail className="me-2" size={20} aria-hidden="true" />
                {t("services.cta")}
              </a>
              <a
                href={INTRO_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-8 py-3 w-full sm:w-auto inline-flex items-center justify-center"
              >
                <PlayCircle className="me-2" size={20} aria-hidden="true" />
                {t("services.video")}
                <span className="sr-only"> ({t("services.videoNote")})</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
