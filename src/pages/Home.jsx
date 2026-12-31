import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import CaseStudies from "../sections/CaseStudies";
import Experience from "../sections/Experience";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import { setPageMeta } from "../utils/pageMeta";

const Home = () => {
  const { t, i18n } = useTranslation();
  const { hash } = useLocation();

  // Page title and description follow the selected language
  useEffect(() => {
    setPageMeta({
      title: t("meta.title"),
      description: t("meta.description"),
      canonical: "https://ismailali.dev/",
    });
  }, [i18n.resolvedLanguage, t]);

  // Coming back from a case study page (e.g. "/#case-studies"): scroll to that section
  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <CaseStudies />
      <Experience />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home;
