import AsyncStorage from "@react-native-async-storage/async-storage";
import { Settings } from "../types/Settings";
import { DayData } from "../types/DayData";

const SETTINGS_KEY = "stepapp_settings";
const DAYS_KEY = "stepapp_days";

export async function saveSettings(settings: Settings) {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export async function loadSettings(): Promise<Settings | null> {
    const data = await AsyncStorage.getItem(SETTINGS_KEY);

    return data !== null ? JSON.parse(data) : null;
}

export async function saveDays(days: DayData[]) {
    await AsyncStorage.setItem(DAYS_KEY, JSON.stringify(days));
}

export async function loadDays(): Promise<DayData[]> {
    const data = await AsyncStorage.getItem(DAYS_KEY);

    return data !== null ? JSON.parse(data) : [];
}
