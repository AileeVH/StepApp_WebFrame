import { useEffect, useState } from "react";
import { AppState } from "react-native";
import { getTodayDate } from "../utils/date";

export function useTodayDate() {
    const [date, setDate] = useState(getTodayDate);

    useEffect(() => {
        function updateDate() {
            setDate(getTodayDate());
        }

        const interval = setInterval(updateDate, 1000);

        const subscription = AppState.addEventListener(
            "change",
            state => {
                if (state === "active") {
                    updateDate();
                }
            }
        );

        return () => {
            clearInterval(interval);
            subscription.remove();
        };
    }, []);

    return date;
}