import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";

const TabLayout = () => {
    const colors = useTheme();
    const { t } = useTranslation();

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: colors.background,
                tabBarInactiveTintColor: colors.background + "AA",
                tabBarStyle: {
                    backgroundColor: colors.primary,
                    borderTopWidth: 0
                },
                tabBarLabelStyle: {
                    fontSize: 12
                },
                headerStyle: {
                    backgroundColor: colors.background
                },
                headerTintColor: colors.text
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: t.today,
                    headerShown: false,
                    tabBarIcon: ({ color, focused, size }) => (
                        <Ionicons name={focused ? "footsteps" : "footsteps-outline"} size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name="history"
                options={{
                    title: t.history,
                    tabBarIcon: ({ color, focused, size }) => (
                        <Ionicons name={focused ? "calendar" : "calendar-outline"} size={size} color={color} />
                    )
                }}
            />
        </Tabs>
    );
};

export default TabLayout;
