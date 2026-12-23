import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, ActivityIndicator } from "react-native";

import { AppProvider, useApp } from "../context/AppContext";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "../hooks/useTranslation";
import AppText from "../components/AppText";

const RootLayout = () => {
    return (
        <AppProvider>
            <RootNavigation />
        </AppProvider>
    );
};

function RootNavigation() {
    const colors = useTheme();
    const { t } = useTranslation();
    const { settings, isLoaded, storageError } = useApp();

    if (!isLoaded) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: colors.background,
                    padding: 16
                }}
            >
                {storageError !== null ? (
                    <AppText>{t[storageError]}</AppText>
                ) : (
                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                    />
                )}
            </View>
        );
    }

    return (
        <>
            <StatusBar
                style={settings.theme === 5 ? "light" : "dark"}
            />

            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.surface
                    },
                    headerTintColor: colors.text,
                    contentStyle: {
                        backgroundColor: colors.background
                    }
                }}
            >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

                <Stack.Screen name="settings" options={{ title: t.settings }} />

                <Stack.Screen name="day/[date]" options={{ title: t.dayDetails }} />
            </Stack>
        </>
    );
}

export default RootLayout;
