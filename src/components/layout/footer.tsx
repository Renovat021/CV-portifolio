"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { siteContent } from "@/data/site-content";

export function Footer() {
    const { locale } = useSitePreferences();
    const content = siteContent[locale];

    return (
        <footer className="pb-10 pt-6">
            <div className="shell">
                <div className="glass-panel rounded-[2rem] px-6 py-8 sm:px-8">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-xl">
                            <p className="text-sm uppercase tracking-[0.24em] text-primary">
                                {content.footer.eyebrow}
                            </p>
                            <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">
                                {content.footer.title}
                            </h2>
                            <p className="mt-4 leading-7 text-muted-foreground">
                                {content.footer.description}
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:text-right">
                            <Link href="#top" className="inline-flex items-center gap-2 hover:text-foreground">
                                {content.ui.backToTop}
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <a href="mailto:renovatisezerano@gmail.com" className="hover:text-foreground">
                                renovatisezerano@gmail.com
                            </a>
                            <p>&copy; {new Date().getFullYear()} BAYAVUGE Isezerano Renovat</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
