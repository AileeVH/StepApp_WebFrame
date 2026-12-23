import { useEffect, useState } from "react";
import { AppState } from "react-native";
import { useAudioPlayer } from "expo-audio";

const music = require("../../assets/audio/background.mp3");

export function useBackgroundMusic(volume: number, enabled: boolean) {
    const player = useAudioPlayer(music);

    const [isActive, setIsActive] = useState(AppState.currentState === "active");

    useEffect(() => {
        const subscription = AppState.addEventListener(
            "change",
            state => setIsActive(state === "active")
        );

        return () => subscription.remove();
    }, []);

    useEffect(() => {
        player.loop = true;
        player.volume = volume;

        if (enabled && isActive && volume > 0) {
            player.play();
        } else {
            player.pause();
        }
    }, [player, volume, enabled, isActive]);
}
