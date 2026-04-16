"use client";

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { siteContent, type Locale } from "@/data/site-content";

type Theme = "light" | "dark";

type SitePreferencesContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
};

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null);

const STORAGE_KEYS = {
    locale: "renovat-locale",
    theme: "renovat-theme",
} as const;

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("en");
    const [theme, setThemeState] = useState<Theme>("dark");

    useEffect(() => {
        const storedLocale = window.localStorage.getItem(STORAGE_KEYS.locale) as Locale | null;
        const storedTheme = window.localStorage.getItem(STORAGE_KEYS.theme) as Theme | null;

        if (storedLocale && storedLocale in siteContent) {
            setLocaleState(storedLocale);
        }

        if (storedTheme === "light" || storedTheme === "dark") {
            setThemeState(storedTheme);
        }
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        root.lang = locale;
        root.classList.toggle("dark", theme === "dark");
        root.classList.toggle("light", theme === "light");
        window.localStorage.setItem(STORAGE_KEYS.locale, locale);
        window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    }, [locale, theme]);

    const value = useMemo<SitePreferencesContextValue>(
        () => ({
            locale,
            setLocale: setLocaleState,
            theme,
            setTheme: setThemeState,
            toggleTheme: () =>
                setThemeState((current) => (current === "dark" ? "light" : "dark")),
        }),
        [locale, theme]
    );

    return (
        <SitePreferencesContext.Provider value={value}>
            {children}
        </SitePreferencesContext.Provider>
    );
}

export function useSitePreferences() {
    const context = useContext(SitePreferencesContext);

    if (!context) {
        throw new Error("useSitePreferences must be used within SitePreferencesProvider");
    }

    return context;
}
