import { useTranslation } from "react-i18next";
import Button from "./Button";

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const current = i18n.language.startsWith("fr") ? "fr" : "en";

  const toggleLanguage = () => {
    const next = current === "en" ? "fr" : "en";
    i18n.changeLanguage(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("visionestates-lang", next);
    }
  };

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} aria-label="Toggle language">
      {current === "en" ? "FR" : "EN"}
    </Button>
  );
};

export default LanguageToggle;
