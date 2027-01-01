import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  Briefcase,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

// TODO: put your CV in /public (e.g. /public/Ismail-Ali-CV.pdf) and set the path here.
// While this is empty, the Download CV button stays hidden.
const CV_URL = "/Ismail_Ali_CV.pdf";

const Hero = () => {
  const { t } = useTranslation();

  // The container only staggers its children; it doesn't fade (see textVariants)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  // Greeting, name, role and tagline slide in but never start invisible:
  // the browser can paint them immediately, which keeps LCP (Largest Contentful Paint) fast.
  const textVariants = {
    hidden: { y: 20 },
    visible: { y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const highlights = [
    {
      value: t("about.stats.experienceValue"),
      label: t("about.stats.experience"),
    },
    { value: t("about.stats.projectsValue"), label: t("about.stats.projects") },
    { value: "M.Sc. IT", label: t("about.stats.education") },
  ];

  const socials = [
    { href: "https://github.com/Ismail-webdev", label: "GitHub", icon: Github },
    {
      href: "https://linkedin.com/in/ismailali082",
      label: "LinkedIn",
      icon: Linkedin,
    },
    { href: "mailto:ismail@ismailali.dev", label: "Email", icon: Mail },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background: soft glow + faint grid, static (no bouncing shapes) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(192,38,211,0.18),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <div className="container-custom relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto pt-32 pb-24 px-5"
        >
          {/* Location pill (full-time availability is mentioned once, in Contact) */}
          <motion.p
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-primary-700 bg-primary-800/70 px-4 py-1.5 text-sm text-primary-300 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            {t("hero.location")}
          </motion.p>

          <motion.p
            variants={textVariants}
            className="text-accent-400 font-medium text-lg mb-4"
          >
            {t("hero.greeting")} Ismail Ali
          </motion.p>

          <motion.h1
            variants={textVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6"
          >
            {t("hero.headline")}
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-lg md:text-xl text-primary-300 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {t("hero.subline")}
          </motion.p>

          {/* CTAs: developers and recruiters go to the work, agencies to /white-label */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-5"
          >
            <a
              href="#projects"
              className="btn-primary text-lg px-8 py-4 w-full sm:w-auto inline-flex items-center justify-center"
            >
              {t("hero.viewWork")}
              <ArrowDown className="ms-2" size={20} aria-hidden="true" />
            </a>
            <Link
              to="/white-label"
              className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto inline-flex items-center justify-center"
            >
              <Briefcase className="me-2" size={20} aria-hidden="true" />
              {t("hero.agencyButton")}
            </Link>
          </motion.div>

          <motion.p variants={itemVariants} className="mb-14">
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-300 underline decoration-primary-600 underline-offset-4 hover:text-accent-300"
            >
              <Download size={16} aria-hidden="true" />
              {t("hero.downloadCV")}
            </a>
          </motion.p>

          {/* Credibility strip: real numbers only */}
          <motion.dl
            variants={itemVariants}
            className="mx-auto grid max-w-2xl grid-cols-3 divide-x divide-primary-700 rounded-2xl border border-primary-700 bg-primary-800/60 py-5 mb-10 rtl:divide-x-reverse"
          >
            {highlights.map((item) => (
              <div key={item.label} className="px-3">
                <dt className="sr-only">{item.label}</dt>
                <dd className="whitespace-nowrap text-xl sm:text-3xl font-bold text-white">
                  {item.value}
                </dd>
                <dd className="mt-1 text-xs sm:text-sm text-primary-400">
                  {item.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* Social links */}
          <motion.ul
            variants={itemVariants}
            className="flex justify-center gap-4"
          >
            {socials.map(({ href, label, icon }) => {
              const Icon = icon;
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-700 bg-primary-800 text-primary-300 transition-colors duration-300 hover:border-accent-500 hover:text-accent-400"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label={t("nav.about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-primary-700 text-primary-400 hover:text-white transition-colors"
      >
        <ArrowDown
          size={18}
          className="motion-safe:animate-bounce"
          aria-hidden="true"
        />
      </a>
    </section>
  );
};

export default Hero;
