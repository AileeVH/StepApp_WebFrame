import { useApp } from "../context/AppContext";
import { translations } from "../constants/translations";

export function useTranslation() {
    const { settings } = useApp();

    const t = translations[settings.language];
    const locale = settings.language === "nl" ? "nl-BE" : "en-GB";

    return { t, locale };
}