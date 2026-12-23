import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import { DayData } from "../types/DayData";
import { getUserId, uploadDays } from "../services/database";

const SYNC_INTERVAL = 30000;

export function useDaySync(days: DayData[], enabled: boolean) {
    const [syncError, setSyncError] = useState(false);

    const latestDays = useRef(days);
    const uploadedDays = useRef<DayData[]>([]);

    useEffect(() => {
        latestDays.current = days;
    }, [days]);

    useEffect(() => {
        if (!enabled) return;

        let cancelled = false;
        let syncing = false;

        async function sync() {
            if (syncing || cancelled) return;

            syncing = true;

            try {
                const userId = await getUserId();

                if (cancelled) return;

                const currentDays = latestDays.current;
                const changedDays = currentDays.filter(day => {
                    const uploaded = uploadedDays.current.find(item => item.date === day.date);
                    return uploaded?.steps !== day.steps || uploaded?.goal !== day.goal;
                });

                await uploadDays(userId, changedDays);

                if (!cancelled) {
                    uploadedDays.current = currentDays;

                    setSyncError(false);
                }
            } catch (error) {
                if (!cancelled) {
                    console.warn("Supabase sync failed:", error);
                    setSyncError(true);
                }
            } finally {
                syncing = false;
            }
        }

        sync();

        const interval = setInterval(() => {
            if (AppState.currentState === "active") {
                sync();
            }
        }, SYNC_INTERVAL);

        const subscription = AppState.addEventListener(
            "change",
            state => {
                if (state === "active") {
                    sync();
                }
            }
        );

        return () => {
            cancelled = true;
            clearInterval(interval);
            subscription.remove();
        };
    }, [enabled]);

    return { syncError };
}
