import { Text, StyleSheet, TextProps } from "react-native";
import { useTheme } from "../hooks/useTheme";

interface AppTextProps extends TextProps {
    variant?: "normal" | "title" | "large" | "secondary";
}

const AppText = ({
    variant = "normal",
    style,
    ...props
}: AppTextProps) => {
    const colors = useTheme();

    return (
        <Text
            {...props}
            style={[
                styles[variant],
                {
                    color: variant === "secondary"
                        ? colors.secondaryText
                        : colors.text
                },
                style
            ]}
        />
    );
};

const styles = StyleSheet.create({
    normal: {
        fontSize: 16
    },
    title: {
        fontSize: 24,
        fontWeight: "bold"
    },
    large: {
        fontSize: 32,
        fontWeight: "bold"
    },
    secondary: {
        fontSize: 14
    }
});

export default AppText;
