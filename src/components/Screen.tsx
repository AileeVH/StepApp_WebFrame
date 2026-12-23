import { ReactNode } from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

interface ScreenProps {
    children: ReactNode;
}

const Screen = ({ children }: ScreenProps) => {
    const colors = useTheme();

    return (
        <View
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16
    }
});

export default Screen;
