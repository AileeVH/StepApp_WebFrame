export function getTodayDate(): string {
    return getDateString(new Date());
}

export function formatDate(date: string, locale = "nl-BE"): string {
    const formatted = new Date(`${date}T00:00:00`)
        .toLocaleDateString(locale, {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function getDateString(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function getMonthDays(year: number, month: number): (string | null)[] {
    const firstDay = new Date(year, month, 1);
    const numberOfDays = new Date(year, month + 1, 0).getDate();

    const offset = (firstDay.getDay() + 6) % 7;

    const days: (string | null)[] = [];

    for (let i = 0; i < offset; i++) {
        days.push(null);
    }

    for (let day = 1; day <= numberOfDays; day++) {
        days.push(getDateString(new Date(year, month, day)));
    }

    while (days.length % 7 !== 0) {
        days.push(null);
    }

    return days;
}

export function formatMonth(year: number, month: number, locale = "nl-BE"): string {
    const formatted = new Date(year, month, 1)
        .toLocaleDateString(locale, {
            month: "long",
            year: "numeric"
        });

    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}