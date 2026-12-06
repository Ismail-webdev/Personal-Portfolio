// src/i18n/index.js
import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";

// English is bundled so the first paint never waits.
// Other languages are downloaded only when a visitor actually uses them,
// instead of shipping all five translations to everyone.
import en from "./locales/en.json";

export const supportedLanguages = ["en", "de", "fr", "es", "ar"];

// One small file per language, created by Vite at build time (English excluded: it's bundled above)
const localeLoaders = import.meta.glob(["./locales/*.json", "!./locales/en.json"]);

const lazyLocales = {
  type: "backend",
  read(language, _namespace, callback) {
    const load = localeLoaders[`./locales/${language}.json`];
    if (!load) return callback(null, {}); // English (already loaded) or unknown language
    load()
      .then((module) => callback(null, module.default))
      .catch((error) => callback(error, null));
  },
};

i18next
  .use(lazyLocales)
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en } },
    partialBundledLanguages: true,
    supportedLngs: supportedLanguages,
    nonExplicitSupportedLngs: true, // "de-DE" → "de"
    load: "languageOnly",
    fallbackLng: "en",
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
  });

export default i18next;
