import { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

import Screen from "../../components/Screen";
import AppText from "../../components/AppText";
import ProgressCircle from "../../components/ProgressCircle";

import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { formatDate } from "../../utils/date";
import { DayData } from "../../types/DayData";
import { getUserId, fetchDay } from "../../services/database";

const DayDetailsScreen = () => {
    const { date } = useLocalSearchParams<{ date: string }>();
    const { days, today } = useApp();
    const colors = useTheme();
    const { t, locale } = useTranslation();

    const [remoteDay, setRemoteDay] = useState<DayData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        setRemoteDay(null);
        setLoading(true);

        async function loadDay() {
            try {
                const userId = await getUserId();
                const data = await fetchDay(userId, date);

                if (!cancelled) {
                    setRemoteDay(data);
                }
            } catch (error) {
                console.warn("Could not fetch day:", error);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadDay();

        return () => {
            cancelled = true;
        };
    }, [date]);

    const localDay = date === today.date ? today : days.find(item => item.date === date);

    const onlineDay = remoteDay?.date === date ? remoteDay : null;

    const day = localDay
        ? { ...localDay, steps: Math.max(localDay.steps, onlineDay?.steps ?? 0) }
        : onlineDay;

    if (!day) {
        return (
            <Screen>
                <AppText variant="title">{formatDate(date, locale)}</AppText>

                <View style={styles.empty}>
                    {loading ? (
                        <AppText>{t.loadingDay}</AppText>
                    ) : (
                        <>
                            <AppText variant="title">{t.noData}</AppText>

                            <AppText variant="secondary">{t.noDataMessage}</AppText>
                        </>
                    )}
                </View>
            </Screen>
        );
    }

    const percentage = Math.round(day.steps / day.goal * 100);

    return (
        <Screen>
            <AppText variant="title" style={styles.title}>{formatDate(date, locale)}</AppText>

            <View style={styles.progressSection}>
                <ProgressCircle steps={day.steps} goal={day.goal} />

                <AppText>
                    {t.dailyGoal}: {day.goal.toLocaleString(locale)} {t.steps}
                </AppText>
            </View>

            <View
                style={[styles.summary, { backgroundColor: colors.surface }]}
            >
                <AppText
                    variant="large"
                    style={{ color: colors.primary }}
                >
                    {percentage}%
                </AppText>

                <AppText>{t.percentageReached}</AppText>

                <AppText variant="secondary">
                    {day.steps >= day.goal
                        ? t.goalReached
                        : t.goalNotReached}
                </AppText>
            </View>
        </Screen>
    );
};

const styles = StyleSheet.create({
    title: {
        textAlign: "center"
    },
    progressSection: {
        alignItems: "center",
        marginTop: 40,
        gap: 20
    },
    summary: {
        marginTop: 32,
        padding: 20,
        borderRadius: 16,
        alignItems: "center",
        gap: 8
    },
    empty: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12
    }
});

export default DayDetailsScreen;
