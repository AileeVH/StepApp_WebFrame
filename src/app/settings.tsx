import { useState } from "react";
import {
    View,
    TextInput,
    Pressable,
    ScrollView,
    StyleSheet,
    Keyboard,
    Alert
} from "react-native";
import Slider from "@react-native-community/slider";

import Screen from "../components/Screen";
import AppText from "../components/AppText";
import SettingOption from "../components/SettingOption";
import { useApp } from "../context/AppContext";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "../hooks/useTranslation";
import { themes } from "../constants/theme";

const SettingsScreen = () => {
    const { settings, updateSettings } = useApp();
    const colors = useTheme();
    const { t } = useTranslation();

    const [goalInput, setGoalInput] = useState(String(settings.goal));

    function saveGoal() {
        const goal = Number(goalInput);

        if (!Number.isInteger(goal) || goal <= 0 || goal > 200000) {
            Alert.alert(t.invalidGoal, t.invalidGoalMessage);
            return;
        }

        updateSettings({ goal });
        Keyboard.dismiss();
    }

    return (
        <Screen>
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <AppText variant="title">{t.goal}</AppText>

                <View style={styles.row}>
                    <TextInput
                        value={goalInput}
                        onChangeText={setGoalInput}
                        keyboardType="number-pad"
                        style={[
                            styles.input,
                            {
                                color: colors.text,
                                backgroundColor: colors.surface,
                                borderColor: colors.border
                            }
                        ]}
                    />

                    <Pressable
                        onPress={saveGoal}
                        style={({ pressed }) => [
                            styles.saveButton,
                            {
                                backgroundColor: colors.primary,
                                opacity: pressed ? 0.7 : 1
                            }
                        ]}
                    >
                        <AppText style={{ color: colors.background }}>{t.save}</AppText>
                    </Pressable>
                </View>

                <AppText variant="title">{t.language}</AppText>

                <View style={styles.row}>
                    <SettingOption
                        label="Nederlands"
                        selected={settings.language === "nl"}
                        onPress={() =>
                            updateSettings({ language: "nl" })
                        }
                    />

                    <SettingOption
                        label="English"
                        selected={settings.language === "en"}
                        onPress={() =>
                            updateSettings({ language: "en" })
                        }
                    />
                </View>

                <AppText variant="title">{t.volume}</AppText>

                <AppText>
                    {Math.round(settings.volume * 100)}%
                </AppText>

                <Slider
                    value={settings.volume}
                    minimumValue={0}
                    maximumValue={1}
                    step={0.05}
                    minimumTrackTintColor={colors.primary}
                    maximumTrackTintColor={colors.border}
                    thumbTintColor={colors.primary}
                    onValueChange={volume =>
                        updateSettings({ volume })
                    }
                />

                <AppText variant="title">{t.theme}</AppText>

                <View style={styles.themeGrid}>
                    {themes.map((theme, index) => (
                        <Pressable
                            key={theme.name}
                            onPress={() =>
                                updateSettings({ theme: index })
                            }
                            accessibilityRole="button"
                            accessibilityLabel={t.themes[index]}
                            accessibilityState={{
                                selected: settings.theme === index
                            }}
                            style={[
                                styles.themeOption,
                                {
                                    backgroundColor: theme.background,
                                    borderColor:
                                        settings.theme === index
                                            ? colors.primary
                                            : colors.border
                                }
                            ]}
                        >
                            <View
                                style={[
                                    styles.colorCircle,
                                    {
                                        backgroundColor: theme.primary
                                    }
                                ]}
                            />

                            <AppText
                                style={{ color: theme.text }}
                            >
                                {t.themes[index]}
                            </AppText>
                        </Pressable>
                    ))}
                </View>

                <AppText
                    variant="secondary"
                    style={{ textAlign: "center" }}
                >
                    {t.music}: Porch Swing Days - slower{"\n"}
                    Kevin MacLeod (CC BY 4.0)
                </AppText>
            </ScrollView>
        </Screen>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: 16,
        paddingBottom: 24
    },
    row: {
        flexDirection: "row",
        gap: 12
    },
    input: {
        flex: 1,
        padding: 12,
        borderWidth: 1,
        borderRadius: 10,
        fontSize: 16
    },
    saveButton: {
        padding: 12,
        borderRadius: 10,
        justifyContent: "center"
    },
    themeGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 12
    },
    themeOption: {
        width: "31%",
        paddingVertical: 16,
        borderWidth: 2,
        borderRadius: 12,
        alignItems: "center",
        gap: 8
    },
    colorCircle: {
        width: 36,
        height: 36,
        borderRadius: 18
    }
});

export default SettingsScreen;
