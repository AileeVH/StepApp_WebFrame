import { createContext, useContext, useState, useEffect, ReactNode } from "react";

import { Settings } from "../types/Settings";
import { DayData } from "../types/DayData";
import { ErrorKey } from "../constants/translations";
import { getTodayDate } from "../utils/date";
import { usePedometer } from "../hooks/usePedometer";
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import { useDaySync } from "../hooks/useDaySync";
import { useTodayDate } from "../hooks/useTodayDate";

import { loadSettings, saveSettings, loadDays, saveDays } from "../services/storage";

interface AppContextType {
    settings: Settings;
    days: DayData[];
    today: DayData;
    pedometerError: ErrorKey | null;
    isLoaded: boolean;
    storageError: ErrorKey | null;
    syncError: boolean;
    updateSettings: (changes: Partial<Settings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [settings, setSettings] = useState<Settings>({
        goal: 10000,
        language: "nl",
        volume: 0.5,
        theme: 0
    });

    const [days, setDays] = useState<DayData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [storageError, setStorageError] = useState<ErrorKey | null>(null);

    const todayDate = useTodayDate();

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            try {
                const savedSettings = await loadSettings();
                const savedDays = await loadDays();

                if (cancelled) return;

                if (savedSettings !== null) {
                    setSettings(savedSettings);
                }

                setDays(savedDays);
                setIsLoaded(true);
            } catch {
                if (!cancelled) {
                    setStorageError("loadFailed");
                }
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (!isLoaded) return;

        setDays(previous => {
            if (previous.some(day => day.date === todayDate)) return previous;

            return [...previous, { date: todayDate, steps: 0, goal: settings.goal }];
        });
    }, [todayDate, isLoaded, settings.goal]);

    useEffect(() => {
        if (!isLoaded) return;

        saveSettings(settings).catch(() => {
            setStorageError("saveSettingsFailed");
        });
    }, [settings, isLoaded]);

    useEffect(() => {
        if (!isLoaded) return;

        saveDays(days).catch(() => {
            setStorageError("saveDaysFailed");
        });
    }, [days, isLoaded]);

    function handleSteps(difference: number) {
        const date = getTodayDate();

        setDays(previous => {
            if (previous.some(day => day.date === date)) {
                return previous.map(day => day.date === date
                    ? { ...day, steps: day.steps + difference }
                    : day
                );
            }

            return [...previous, { date, steps: difference, goal: settings.goal }];
        });
    }

    const { error: pedometerError } = usePedometer(handleSteps, isLoaded);

    useBackgroundMusic(settings.volume, isLoaded);

    const { syncError } = useDaySync(days, isLoaded);

    const today: DayData = days.find(day => day.date === todayDate) ?? {
        date: todayDate,
        steps: 0,
        goal: settings.goal
    };

    function updateSettings(changes: Partial<Settings>) {
        setSettings(previous => ({ ...previous, ...changes }));

        const newGoal = changes.goal;
        const date = getTodayDate();

        if (newGoal !== undefined) {
            setDays(previous =>
                previous.map(day =>
                    day.date === date
                        ? { ...day, goal: newGoal }
                        : day
                )
            );
        }
    }

    return (
        <AppContext.Provider
            value={{
                settings,
                days,
                today,
                pedometerError,
                isLoaded,
                storageError,
                syncError,
                updateSettings
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);

    if (context === undefined) {
        throw new Error("useApp must be used within AppProvider");
    }

    return context;
}
