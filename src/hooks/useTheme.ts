import { useApp } from "../context/AppContext";
import { themes } from "../constants/theme";

export function useTheme() {
    const { settings } = useApp();

    return themes[settings.theme] ?? themes[0];
}