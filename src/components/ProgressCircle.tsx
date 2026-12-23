import { View, StyleSheet, useWindowDimensions } from "react-native";
import AppText from "./AppText";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "../hooks/useTranslation";

interface ProgressCircleProps {
    steps: number;
    goal: number;
}

const ProgressCircle = ({
    steps,
    goal
}: ProgressCircleProps) => {
    const colors = useTheme();
    const { t, locale } = useTranslation();
    const { width } = useWindowDimensions();

    const size = Math.min(260, width - 64);
    const thickness = 18;
    const radius = (size - thickness) / 2;

    const progress = Math.min(steps / Math.max(goal, 1), 1);
    const segments = 180;

    return (
        <View
            style={[
                styles.container,
                {
                    width: size,
                    height: size
                }
            ]}
        >
            <View
                style={{
                    position: "absolute",
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    borderWidth: thickness,
                    borderColor: colors.border
                }}
            />

            {Array.from({ length: Math.ceil(segments * progress) }, (_, index) => {
                const angle =
                    (index / segments) * 2 * Math.PI - Math.PI / 5;

                return (
                    <View
                        key={index}
                        style={{
                            position: "absolute",
                            width: thickness,
                            height: thickness,
                            borderRadius: thickness / 2,
                            backgroundColor: colors.primary,
                            left: radius + radius * Math.cos(angle),
                            top: radius + radius * Math.sin(angle)
                        }}
                    />
                );
            })}

            <AppText variant="large" style={styles.steps}>{steps.toLocaleString(locale)}</AppText>

            <AppText variant="secondary">{t.steps}</AppText>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center"
    },
    steps: {
        fontSize: 42
    }
});

export default ProgressCircle;
