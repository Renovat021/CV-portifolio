"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { siteContent } from "@/data/site-content";

const SESSION_KEY = "renovat-visit-counted";

export function VisitCounter({ compact = false }: { compact?: boolean }) {
    const { locale } = useSitePreferences();
    const [count, setCount] = useState<number | null>(null);
    const labels = siteContent[locale].ui;

    useEffect(() => {
        async function load() {
            const counted = window.sessionStorage.getItem(SESSION_KEY);
            const method = counted ? "GET" : "POST";
            const response = await fetch("/api/visits", {
                method,
                cache: "no-store",
            });
            const data = (await response.json()) as { count: number };
            setCount(data.count);

            if (!counted) {
                window.sessionStorage.setItem(SESSION_KEY, "true");
            }
        }

        void load();
    }, []);

    return (
        <div
            className={`inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/75 px-3 py-2 text-sm text-muted-foreground backdrop-blur-md ${
                compact ? "" : "shadow-sm"
            }`}
        >
            <Eye className="h-4 w-4 text-primary" />
            <span className="hidden sm:inline">{labels.visitorBadge}:</span>
            <span className="font-medium text-foreground">
                {count === null ? labels.loadingVisits : count.toLocaleString()}
            </span>
        </div>
    );
}
