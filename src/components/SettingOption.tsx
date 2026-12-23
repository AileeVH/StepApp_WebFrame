import { Pressable, StyleSheet } from "react-native";
import AppText from "./AppText";
import { useTheme } from "../hooks/useTheme";

interface SettingOptionProps {
    label: string;
    selected: boolean;
    onPress: () => void;
}

const SettingOption = ({
    label,
    selected,
    onPress
}: SettingOptionProps) => {
    const colors = useTheme();

    return (
        <Pressable
            onPress={onPress}
            style={[
                styles.option,
                {
                    backgroundColor: colors.surface,
                    borderColor: selected
                        ? colors.primary
                        : colors.border
                }
            ]}
        >
            <AppText
                style={{
                    color: selected
                        ? colors.primary
                        : colors.text
                }}
            >
                {label}
            </AppText>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    option: {
        padding: 12,
        borderWidth: 2,
        borderRadius: 10,
        alignItems: "center",
        flex: 1
    }
});

export default SettingOption;
