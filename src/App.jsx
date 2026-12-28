import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Case study pages are a separate chunk: homepage visitors don't download them
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const WhiteLabelPage = lazy(() => import("./pages/WhiteLabelPage"));

// New page (not a #section link): start at the top
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.setAttribute("dir", i18n.resolvedLanguage === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", i18n.resolvedLanguage);
  }, [i18n.resolvedLanguage]);

  return (
    // reducedMotion="user": animations are skipped for visitors who turn off motion in their OS settings
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-primary-900">
        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 bg-white text-black px-4 py-2 rounded"
        >
          Skip to main content
        </a>

        <ScrollToTop />
        <Header />

        <main id="main-content">
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
              <Route path="/white-label" element={<WhiteLabelPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
