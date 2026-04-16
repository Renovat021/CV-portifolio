"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Download,
    Github,
    Linkedin,
    Mail,
    MapPin,
} from "lucide-react";
import { VisitCounter } from "@/components/portfolio/visit-counter";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteContent } from "@/data/site-content";

export function Hero() {
    const { locale } = useSitePreferences();
    const content = siteContent[locale];
    const profileImageUrl = "/renovat-photo.jpg";

    return (
        <section
            id="top"
            className="relative overflow-hidden pt-36 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28"
        >
            <div className="grid-overlay absolute inset-x-0 top-0 h-[34rem]" />
            <div className="noise-overlay absolute inset-0" />
            <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute right-[-4rem] top-40 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />

            <div className="shell relative">
                <div className="grid items-start gap-14 lg:grid-cols-[1.25fr_0.85fr]">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="inline-flex items-center gap-3 rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md"
                        >
                            <span className="h-2 w-2 rounded-full bg-accent" />
                            {content.hero.badge}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.05 }}
                            className="mt-5"
                        >
                            <VisitCounter />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.08 }}
                            className="headline-glow mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
                        >
                            {content.hero.title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.16 }}
                            className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl"
                        >
                            {content.hero.summary}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.24 }}
                            className="mt-10 flex flex-col gap-4 sm:flex-row"
                        >
                            <Button asChild size="xl">
                                <Link href="#projects">
                                    {content.hero.viewProjects}
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild size="xl" variant="secondary">
                                <Link href="#contact">{content.hero.contactMe}</Link>
                            </Button>
                            <Button asChild size="xl" variant="outline">
                                <Link href="/Renovat_Bayavuge_CV.pdf" target="_blank">
                                    {content.hero.downloadCv}
                                    <Download className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.32 }}
                            className="mt-10 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
                        >
                            <span className="inline-flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                Kicukiro, Kigali, Rwanda
                            </span>
                            <a
                                href="mailto:renovatisezerano@gmail.com"
                                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                            >
                                <Mail className="h-4 w-4 text-primary" />
                                renovatisezerano@gmail.com
                            </a>
                            <a
                                href="https://github.com/your-username"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                            >
                                <Github className="h-4 w-4 text-primary" />
                                GitHub
                            </a>
                            <a
                                href="https://linkedin.com/in/your-profile"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                            >
                                <Linkedin className="h-4 w-4 text-primary" />
                                LinkedIn
                            </a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.18 }}
                        className="relative"
                    >
                        <Card className="glass-panel overflow-hidden rounded-[2rem] p-6 sm:p-7">
                            <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-br from-primary/10 via-card to-accent/5 p-8">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(44,211,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(91,247,196,0.16),transparent_22%)]" />
                                <div className="relative">
                                    <div className="mx-auto h-44 w-44 overflow-hidden rounded-[2rem] border border-border bg-background/80 shadow-[0_24px_60px_-30px_rgba(44,211,255,0.45)]">
                                        <img
                                            src={profileImageUrl}
                                            alt="BAYAVUGE Isezerano Renovat"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <div className="mt-8 text-center">
                                        <p className="font-display text-2xl font-semibold text-foreground">
                                            BAYAVUGE Isezerano Renovat
                                        </p>
                                        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-muted-foreground">
                                            {content.hero.roleLine}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                {content.hero.stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="rounded-[1.25rem] border border-border bg-background/55 p-4"
                                    >
                                        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                                            {stat.label}
                                        </p>
                                        <p className="mt-3 font-display text-2xl font-semibold text-foreground">
                                            {stat.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
