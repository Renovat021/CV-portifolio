"use client";

import Link from "next/link";
import {
    ArrowRight,
    BrainCircuit,
    CalendarRange,
    Download,
    ExternalLink,
} from "lucide-react";
import { ContactForm } from "@/components/portfolio/contact-form";
import { Hero } from "@/components/portfolio/hero";
import { ProjectCard } from "@/components/portfolio/project-card";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { SectionReveal } from "@/components/portfolio/section-reveal";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteContent } from "@/data/site-content";

export default function HomePage() {
    const { locale } = useSitePreferences();
    const content = siteContent[locale];

    return (
        <div className="relative">
            <Hero />

            <section id="about" className="section-spacing">
                <div className="shell">
                    <SectionReveal className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                        <div>
                            <SectionHeading
                                eyebrow={content.about.eyebrow}
                                title={content.about.title}
                                description={content.about.description}
                            />
                            <div className="mt-8 space-y-6 text-base leading-8 text-foreground/85 sm:text-lg">
                                {content.about.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </div>

                        <Card className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
                            <div className="flex items-center gap-3">
                                <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                                    <BrainCircuit className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                                        {content.about.objectiveLabel}
                                    </p>
                                    <p className="mt-1 font-display text-2xl font-semibold text-foreground">
                                        {content.about.objectiveTitle}
                                    </p>
                                </div>
                            </div>
                            <div className="soft-divider my-6" />
                            <div className="space-y-5 text-foreground/85">
                                {content.about.objectiveParagraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </Card>
                    </SectionReveal>
                </div>
            </section>

            <section id="education" className="section-spacing pt-0">
                <div className="shell">
                    <SectionReveal>
                        <SectionHeading
                            eyebrow={content.education.eyebrow}
                            title={content.education.title}
                            description={content.education.description}
                        />
                    </SectionReveal>

                    <div className="relative mt-12 space-y-8 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-border before:to-transparent sm:before:left-1/2 sm:before:-translate-x-1/2">
                        {content.education.items.map((item, index) => (
                            <SectionReveal key={item.school} delay={index * 0.08}>
                                <div className="relative grid gap-6 sm:grid-cols-2 sm:items-start">
                                    <div className={index % 2 === 0 ? "sm:pr-12" : "sm:col-start-2 sm:pl-12"}>
                                        <Card className="glass-panel rounded-[1.75rem] p-6 sm:p-7">
                                            <p className="text-sm uppercase tracking-[0.24em] text-primary">
                                                {item.period}
                                            </p>
                                            <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                                                {item.school}
                                            </h3>
                                            <p className="mt-2 text-base text-foreground/90">
                                                {item.credential}
                                            </p>
                                            <p className="mt-4 leading-7 text-muted-foreground">
                                                {item.detail}
                                            </p>
                                        </Card>
                                    </div>
                                    <div className="hidden sm:block" />
                                    <span className="absolute left-5 top-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-4 border-background bg-primary sm:left-1/2" />
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section id="skills" className="section-spacing pt-0">
                <div className="shell">
                    <SectionReveal>
                        <SectionHeading
                            eyebrow={content.skills.eyebrow}
                            title={content.skills.title}
                            description={content.skills.description}
                        />
                    </SectionReveal>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        {content.skills.groups.map((group, index) => {
                            const Icon = group.icon;
                            return (
                                <SectionReveal key={group.title} delay={index * 0.06}>
                                    <Card className="glass-panel rounded-[1.75rem] p-6 sm:p-7">
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                                                <Icon className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-display text-2xl font-semibold text-foreground">
                                                    {group.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    {content.skills.helper}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mt-7 flex flex-wrap gap-3">
                                            {group.items.map((item) => (
                                                <div
                                                    key={`${group.title}-${item.name}`}
                                                    className="rounded-2xl border border-border bg-background/55 px-4 py-3"
                                                >
                                                    <p className="font-medium text-foreground">{item.name}</p>
                                                    <p className="mt-1 text-sm text-muted-foreground">
                                                        {item.level}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </Card>
                                </SectionReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="projects" className="section-spacing pt-0">
                <div className="shell">
                    <SectionReveal>
                        <SectionHeading
                            eyebrow={content.projects.eyebrow}
                            title={content.projects.title}
                            description={content.projects.description}
                        />
                    </SectionReveal>

                    <div className="mt-12 grid gap-6 xl:grid-cols-2">
                        {content.projects.items.map((project, index) => (
                            <ProjectCard key={`${project.title}-${locale}`} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            <section id="journey" className="section-spacing pt-0">
                <div className="shell">
                    <SectionReveal className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr]">
                        <div>
                            <SectionHeading
                                eyebrow={content.journey.eyebrow}
                                title={content.journey.title}
                                description={content.journey.description}
                            />
                            <div className="mt-10 space-y-4">
                                {content.journey.cards.map((step) => {
                                    const Icon = step.icon;
                                    return (
                                        <Card key={step.title} className="glass-panel rounded-[1.5rem] p-5">
                                            <div className="flex gap-4">
                                                <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h3 className="font-display text-xl font-semibold text-foreground">
                                                        {step.title}
                                                    </h3>
                                                    <p className="mt-2 leading-7 text-muted-foreground">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid gap-6">
                            <Card className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
                                <div className="flex items-center gap-3">
                                    <CalendarRange className="h-5 w-5 text-primary" />
                                    <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                                        {content.journey.learningLabel}
                                    </p>
                                </div>
                                <div className="mt-6 space-y-4">
                                    {content.journey.learningItems.map((item) => (
                                        <div
                                            key={item}
                                            className="rounded-2xl border border-border bg-background/55 px-4 py-4 text-foreground/90"
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card className="glass-panel overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
                                <div className="rounded-[1.5rem] border border-primary/20 bg-[linear-gradient(135deg,rgba(44,211,255,0.14),rgba(91,247,196,0.06))] p-6">
                                    <p className="text-sm uppercase tracking-[0.22em] text-primary">
                                        {content.journey.ctaEyebrow}
                                    </p>
                                    <h3 className="mt-4 max-w-xl font-display text-3xl font-semibold text-foreground">
                                        {content.journey.ctaTitle}
                                    </h3>
                                    <p className="mt-4 max-w-2xl leading-8 text-foreground/80">
                                        {content.journey.ctaDescription}
                                    </p>
                                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                        <Button asChild size="lg">
                                            <Link href="#contact">
                                                {content.journey.ctaPrimary}
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button asChild size="lg" variant="outline">
                                            <Link href="/Renovat_Bayavuge_CV.pdf" target="_blank">
                                                {content.journey.ctaSecondary}
                                                <Download className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            <section id="contact" className="section-spacing pt-0">
                <div className="shell">
                    <SectionReveal className="grid gap-10 xl:grid-cols-[0.92fr_1.08fr]">
                        <div>
                            <SectionHeading
                                eyebrow={content.contact.eyebrow}
                                title={content.contact.title}
                                description={content.contact.description}
                            />
                            <div className="mt-10 grid gap-4">
                                {content.contact.contacts.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <a
                                            key={`${item.label}-${item.value}`}
                                            href={item.href}
                                            target={item.href.startsWith("http") ? "_blank" : undefined}
                                            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                                            className="glass-panel flex items-center justify-between gap-4 rounded-[1.5rem] p-5 transition hover:-translate-y-1 hover:border-primary/35"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                                                        {item.label}
                                                    </p>
                                                    <p className="mt-1 text-foreground">{item.value}</p>
                                                </div>
                                            </div>
                                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        <SectionReveal delay={0.08}>
                            <ContactForm />
                        </SectionReveal>
                    </SectionReveal>
                </div>
            </section>
        </div>
    );
}
