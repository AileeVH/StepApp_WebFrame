import { useEffect, useRef, useState } from "react";
import { Pedometer } from "expo-sensors";
import { ErrorKey } from "../constants/translations";

export function usePedometer(onSteps: (steps: number) => void, enabled: boolean) {
    const [error, setError] = useState<ErrorKey | null>(null);

    const onStepsRef = useRef(onSteps);

    useEffect(() => {
        onStepsRef.current = onSteps;
    }, [onSteps]);

    useEffect(() => {
        if (!enabled) return;

        let subscription: { remove: () => void } | undefined;
        let cancelled = false;
        let previousSteps = 0;

        async function startPedometer() {
            try {
                const available = await Pedometer.isAvailableAsync();

                if (cancelled) return;

                if (!available) {
                    setError("pedometerUnavailable");
                    return;
                }

                const permission = await Pedometer.requestPermissionsAsync();

                if (cancelled) return;

                if (!permission.granted) {
                    setError("pedometerPermission");
                    return;
                }

                subscription = Pedometer.watchStepCount(result => {
                    if (cancelled) return;

                    const steps = result.steps;
                    const difference = steps >= previousSteps ? steps - previousSteps : steps;
                    previousSteps = steps;

                    if (difference > 0) onStepsRef.current(difference);
                });
            } catch {
                if (!cancelled) {
                    setError("pedometerFailed");
                }
            }
        }

        startPedometer();

        return () => {
            cancelled = true;
            subscription?.remove();
        };
    }, [enabled]);

    return { error };
}
