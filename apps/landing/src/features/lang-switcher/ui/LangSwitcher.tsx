import { useTranslation } from "react-i18next";

export function LangSwitcher() {
  const { i18n } = useTranslation();

  const toggleLang = () => {
    const newLang = i18n.language === "ru" ? "en" : "ru";
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLang}
      className="text-sm font-medium text-zinc-400 hover:text-white transition"
    >
      {i18n.language === "ru" ? "EN" : "RU"}
    </button>
  );
}
