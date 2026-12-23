import { View, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import Screen from "../../components/Screen";
import AppText from "../../components/AppText";
import ProgressCircle from "../../components/ProgressCircle";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { formatDate } from "../../utils/date";

const TodayScreen = () => {
    const router = useRouter();
    const { today, pedometerError, storageError, syncError } = useApp();
    const colors = useTheme();
    const { t, locale } = useTranslation();

    const remaining = Math.max(today.goal - today.steps, 0);

    return (
        <Screen>
            <SafeAreaView style={styles.container} edges={["top"]}>
                <View style={styles.header}>
                    <View>
                        <AppText variant="title" style={styles.title}>{t.today}</AppText>

                        <AppText variant="secondary">{formatDate(today.date, locale)}</AppText>
                    </View>

                    <Pressable
                        onPress={() => router.push("/settings")}
                        accessibilityLabel={t.settings}
                        accessibilityRole="button"
                        hitSlop={10}
                    >
                        <Ionicons name="settings-outline" size={28} color={colors.text} />
                    </Pressable>
                </View>

                {storageError !== null && (
                    <AppText style={styles.error}>{t[storageError]}</AppText>
                )}

                {pedometerError !== null && (
                    <AppText style={styles.error}>{t[pedometerError]}</AppText>
                )}

                {syncError && (
                    <AppText
                        variant="secondary"
                        style={{ textAlign: "center", marginTop: 16 }}
                    >
                        {t.syncFailed}
                    </AppText>
                )}
                
                <View style={styles.progressSection}>
                    <ProgressCircle steps={today.steps} goal={today.goal} />

                    <AppText>
                        {t.dailyGoal}: {today.goal.toLocaleString(locale)} {t.steps}
                    </AppText>
                </View>

                <View
                    style={[styles.message, { backgroundColor: colors.surface }]}
                >
                    <AppText style={styles.messageTitle}>
                        {remaining > 0
                            ? `${t.remaining} ${remaining.toLocaleString(locale)} ${t.remainingSteps}`.trim()
                            : t.goalReached}
                    </AppText>

                    <AppText variant="secondary">
                        {remaining > 0
                            ? t.encouragement
                            : t.congratulations}
                    </AppText>
                </View>
            </SafeAreaView>
        </Screen>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    title: {
        fontSize: 32
    },
    progressSection: {
        alignItems: "center",
        marginTop: 56,
        gap: 20
    },
    message: {
        marginTop: 32,
        padding: 18,
        borderRadius: 16,
        alignItems: "center",
        gap: 4
    },
    messageTitle: {
        fontWeight: "bold",
        textAlign: "center"
    },
    error: {
        color: "#D32F2F",
        marginTop: 16
    }
});

export default TodayScreen;
