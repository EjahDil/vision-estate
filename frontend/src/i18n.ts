import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

const resources = {
  en: { translation: en },
  fr: { translation: fr }
};

const getInitialLanguage = () => {
  if (typeof window === "undefined") {
    return "en";
  }
  const saved = window.localStorage.getItem("visionestates-lang");
  if (saved) {
    return saved;
  }
  const browserLang = window.navigator.language.split("-")[0];
  return browserLang === "fr" ? "fr" : "en";
};

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
