import { View, Pressable, StyleSheet } from "react-native";
import AppText from "./AppText";
import { DayData } from "../types/DayData";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "../hooks/useTranslation";

interface CalendarDayProps {
    date: string | null;
    data?: DayData;
    isToday: boolean;
    disabled: boolean;
    onPress: (date: string) => void;
}

const CalendarDay = ({
    date,
    data,
    isToday,
    disabled,
    onPress
}: CalendarDayProps) => {
    const colors = useTheme();
    const { locale } = useTranslation();

    if (date === null) {
        return <View style={styles.container} />;
    }

    const dayNumber = Number(date.slice(-2));

    const goalReached = data !== undefined
        && data.steps >= data.goal;

    return (
        <View style={styles.container}>
            <Pressable
                disabled={disabled}
                onPress={() => onPress(date)}
                style={[
                    styles.day,
                    {
                        backgroundColor: goalReached
                            ? colors.primary
                            : colors.surface,
                        borderColor: isToday
                            ? colors.primary
                            : colors.border,
                        borderWidth: isToday ? 2 : 1,
                        opacity: disabled ? 0.4 : 1
                    }
                ]}
            >
                <AppText
                    style={[
                        styles.dayNumber,
                        {
                            color: goalReached
                                ? colors.background
                                : colors.text
                        }
                    ]}
                >
                    {dayNumber}
                </AppText>

                <AppText
                    variant="secondary"
                    numberOfLines={1}
                    style={[
                        styles.steps,
                        {
                            color: goalReached
                                ? colors.background
                                : colors.secondaryText
                        }
                    ]}
                >
                    {data?.steps.toLocaleString(locale) ?? "-"}
                </AppText>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: `${100 / 7}%`,
        padding: 2
    },
    day: {
        minHeight: 65,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        gap: 5
    },
    dayNumber: {
        fontSize: 16,
        fontWeight: "bold"
    },
    steps: {
        fontSize: 10
    }
});

export default CalendarDay;
