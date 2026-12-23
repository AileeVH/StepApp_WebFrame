import { supabase } from "../lib/supabase";
import { DayData } from "../types/DayData";

export async function getUserId(): Promise<string> {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        throw error;
    }

    if (data.session !== null) {
        return data.session.user.id;
    }

    const result = await supabase.auth.signInAnonymously();

    if (result.error) {
        throw result.error;
    }

    if (result.data.user === null) {
        throw new Error("No user available");
    }

    return result.data.user.id;
}

export async function fetchDay(userId: string, date: string): Promise<DayData | null> {
    const { data, error } = await supabase
        .from("daily_steps")
        .select("date, steps, goal")
        .eq("user_id", userId)
        .eq("date", date)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}

export async function uploadDays(userId: string, days: DayData[]) {
    if (days.length === 0) return;

    const records = days.map(day => ({
        user_id: userId,
        date: day.date,
        steps: day.steps,
        goal: day.goal
    }));

    const { error } = await supabase
        .from("daily_steps")
        .upsert(records, {
            onConflict: "user_id,date"
        });

    if (error) {
        throw error;
    }
}
