"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Globe2, Menu, MoonStar, SunMedium, X } from "lucide-react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { Button } from "@/components/ui/button";
import { languageOptions, sectionIds, siteContent } from "@/data/site-content";

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("about");
    const { locale, setLocale, theme, toggleTheme } = useSitePreferences();
    const content = siteContent[locale];
    const profileImageUrl = "/renovat-photo.jpg";

    useEffect(() => {
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter((section): section is HTMLElement => Boolean(section));

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible?.target.id) {
                    setActiveSection(visible.target.id);
                }
            },
            {
                threshold: [0.25, 0.45, 0.6],
                rootMargin: "-20% 0px -55% 0px",
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div className="shell pt-4">
                <div className="glass-panel rounded-[2rem] px-4 py-3 sm:px-6">
                    <div className="flex items-center justify-between gap-4">
                        <Link href="#top" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
                            <div className="h-11 w-11 overflow-hidden rounded-full border border-border bg-background/60">
                                <img
                                    src={profileImageUrl}
                                    alt="BAYAVUGE Isezerano Renovat"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div>
                                <p className="font-display text-base font-semibold text-foreground">Renovat</p>
                                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                                    {content.ui.portfolio}
                                </p>
                            </div>
                        </Link>

                        <nav className="hidden items-center gap-2 lg:flex">
                            {sectionIds.map((id) => {
                                const isActive = activeSection === id;
                                return (
                                    <Link
                                        key={id}
                                        href={`#${id}`}
                                        className={`rounded-full px-4 py-2 text-sm transition ${
                                            isActive
                                                ? "bg-secondary text-foreground"
                                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        }`}
                                    >
                                        {content.nav[id]}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="hidden items-center gap-2 lg:flex">
                            <label className="flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-2 text-sm text-muted-foreground">
                                <Globe2 className="h-4 w-4 text-primary" />
                                <span>{content.ui.language}</span>
                                <select
                                    aria-label={content.ui.language}
                                    value={locale}
                                    onChange={(event) => setLocale(event.target.value as typeof locale)}
                                    className="bg-transparent text-foreground outline-none"
                                >
                                    {languageOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <Button variant="outline" onClick={toggleTheme} aria-label={content.ui.theme}>
                                {theme === "dark" ? (
                                    <SunMedium className="mr-2 h-4 w-4" />
                                ) : (
                                    <MoonStar className="mr-2 h-4 w-4" />
                                )}
                                {theme === "dark" ? content.ui.light : content.ui.dark}
                            </Button>
                            <Button asChild>
                                <Link href="#contact">{content.ui.contactMe}</Link>
                            </Button>
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setMenuOpen((current) => !current)}
                            aria-expanded={menuOpen}
                            aria-label="Toggle navigation menu"
                        >
                            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>

                    {menuOpen ? (
                        <div className="mt-4 grid gap-3 border-t border-border pt-4 lg:hidden">
                            <div className="grid gap-3 sm:grid-cols-2">
                                <label className="flex items-center gap-2 rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground">
                                    <Globe2 className="h-4 w-4 text-primary" />
                                    <span>{content.ui.language}</span>
                                    <select
                                        aria-label={content.ui.language}
                                        value={locale}
                                        onChange={(event) => setLocale(event.target.value as typeof locale)}
                                        className="ml-auto bg-transparent text-foreground outline-none"
                                    >
                                        {languageOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <Button variant="outline" className="justify-start rounded-2xl" onClick={toggleTheme}>
                                    {theme === "dark" ? <SunMedium className="mr-2 h-4 w-4" /> : <MoonStar className="mr-2 h-4 w-4" />}
                                    {theme === "dark" ? content.ui.light : content.ui.dark}
                                </Button>
                            </div>
                            {sectionIds.map((id) => (
                                <Link
                                    key={id}
                                    href={`#${id}`}
                                    onClick={() => setMenuOpen(false)}
                                    className={`rounded-2xl px-4 py-3 text-sm transition ${
                                        activeSection === id
                                            ? "bg-secondary text-foreground"
                                            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                    }`}
                                >
                                    {content.nav[id]}
                                </Link>
                            ))}
                            <Button asChild className="mt-1">
                                <Link href="#contact" onClick={() => setMenuOpen(false)}>
                                    {content.hero.contactMe}
                                </Link>
                            </Button>
                        </div>
                    ) : null}
                </div>
            </div>
        </header>
    );
}
