import { useState } from "react";
import {
    View,
    FlatList,
    Pressable,
    StyleSheet
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import Screen from "../../components/Screen";
import AppText from "../../components/AppText";
import CalendarDay from "../../components/CalendarDay";

import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { getMonthDays, formatMonth } from "../../utils/date";

const HistoryScreen = () => {
    const router = useRouter();
    const { days, today } = useApp();
    const colors = useTheme();
    const { t, locale } = useTranslation();

    const [selectedMonth, setSelectedMonth] = useState(new Date());

    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();

    const isFirstMonth = year === 2026 && month === 0;
    const calendarDays = getMonthDays(year, month);

    const currentDate = new Date(`${today.date}T00:00:00`);

    const isCurrentMonth =
        year === currentDate.getFullYear()
        && month === currentDate.getMonth();

    function changeMonth(direction: number) {
        setSelectedMonth(previous =>
            new Date(
                previous.getFullYear(),
                previous.getMonth() + direction,
                1
            )
        );
    }

    function openDay(date: string) {
        router.push({
            pathname: "/day/[date]",
            params: { date }
        });
    }

    return (
        <Screen>
            <View style={styles.monthNavigation}>
                <Pressable
                    disabled={isFirstMonth}
                    onPress={() => changeMonth(-1)}
                    style={[styles.arrowButton, { opacity: isFirstMonth ? 0.3 : 1 }]}
                    accessibilityRole="button"
                    accessibilityLabel={t.previousMonth}
                >
                    <Ionicons name="chevron-back" size={28} color={colors.primary} />
                </Pressable>

                <AppText variant="title">{formatMonth(year, month, locale)}</AppText>

                <Pressable
                    disabled={isCurrentMonth}
                    onPress={() => changeMonth(1)}
                    accessibilityRole="button"
                    accessibilityLabel={t.nextMonth}
                    style={[styles.arrowButton, { opacity: isCurrentMonth ? 0.3 : 1 }]}
                >
                    <Ionicons name="chevron-forward" size={28} color={colors.primary} />
                </Pressable>
            </View>

            <View style={styles.weekdays}>
                {t.weekdays.map(day => (
                    <View key={day} style={styles.weekday}>
                        <AppText variant="secondary">{day}</AppText>
                    </View>
                ))}
            </View>

            <FlatList
                data={calendarDays}
                numColumns={7}
                keyExtractor={(item, index) =>
                    item ?? `empty-${index}`
                }
                renderItem={({ item }) => {
                    const data = item === today.date
                        ? today
                        : days.find(day => day.date === item);

                    return (
                        <CalendarDay
                            date={item}
                            data={data}
                            isToday={item === today.date}
                            disabled={
                                item !== null
                                && item > today.date
                            }
                            onPress={openDay}
                        />
                    );
                }}
                ListFooterComponent={
                    <View style={styles.legend}>
                        <View
                            style={[styles.legendColor, { backgroundColor: colors.primary }]}
                        />
                        <AppText variant="secondary">{t.goalReached}</AppText>
                    </View>
                }
            />
        </Screen>
    );
};

const styles = StyleSheet.create({
    monthNavigation: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
    },
    arrowButton: {
        padding: 10
    },
    weekdays: {
        flexDirection: "row",
        marginBottom: 8
    },
    weekday: {
        width: `${100 / 7}%`,
        alignItems: "center"
    },
    legend: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 24
    },
    legendColor: {
        width: 14,
        height: 14,
        borderRadius: 4
    }
});

export default HistoryScreen;
