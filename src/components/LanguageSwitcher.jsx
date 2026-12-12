import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "de", name: "Deutsch" },
    { code: "ar", name: "العربية" },
    { code: "fr", name: "Français" },
    { code: "es", name: "Español" },
  ];

  const currentLanguage =
    languages.find((lang) => i18n.language?.startsWith(lang.code)) ||
    languages[0];

  // Change language (App.jsx updates <html lang> and dir for every language)
  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsDropdownOpen(false);
  };

  // Escape closes the dropdown
  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleKey = (e) => e.key === "Escape" && setIsDropdownOpen(false);
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isDropdownOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".lang-switcher")) setIsDropdownOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="relative lang-switcher">
      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="button"
        onClick={() => setIsDropdownOpen((prev) => !prev)}
        // The visible code (e.g. "EN") is part of the accessible name, as WCAG 2.5.3 recommends
        aria-label={`${currentLanguage.code.toUpperCase()}, ${t("nav.changeLanguage")}: ${currentLanguage.name}`}
        aria-expanded={isDropdownOpen}
        aria-haspopup="true"
        className="flex items-center space-x-2 p-2 rounded-lg bg-primary-800 text-primary-300 hover:bg-accent-600 hover:text-white transition-colors duration-300"
      >
        <Globe size={18} aria-hidden="true" />
        <span className="text-sm font-semibold uppercase" aria-hidden="true">
          {currentLanguage.code}
        </span>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full right-0 mt-2 w-40 bg-primary-800 rounded-lg shadow-lg border border-primary-700 z-50"
          >
            <div className="py-2">
              {languages.map((language) => (
                <motion.button
                  key={language.code}
                  whileHover={{ backgroundColor: "rgba(139, 92, 246, 0.1)" }}
                  type="button"
                  lang={language.code}
                  aria-current={
                    i18n.resolvedLanguage === language.code ? "true" : undefined
                  }
                  onClick={() => handleLanguageChange(language.code)}
                  className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-200 ${
                    i18n.resolvedLanguage === language.code
                      ? "text-accent-400 bg-accent-900/20"
                      : "text-primary-300 hover:text-white"
                  }`}
                >
                  <span className="w-6 text-xs font-semibold uppercase text-primary-400">
                    {language.code}
                  </span>
                  <span className="font-medium">{language.name}</span>
                  {i18n.resolvedLanguage === language.code && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 bg-accent-400 rounded-full ml-auto"
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;