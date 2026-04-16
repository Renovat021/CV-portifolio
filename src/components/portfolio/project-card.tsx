"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteContent } from "@/data/site-content";

type ProjectCardProps = {
    project: {
        title: string;
        tagline: string;
        problem: string;
        solution: string;
        impact: string;
        technologies: string[];
        liveUrl: string;
        githubUrl: string;
    };
    index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
    const { locale } = useSitePreferences();
    const ui = siteContent[locale].ui;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.08 }}
            whileHover={{ y: -8 }}
        >
            <Card className="glass-panel group h-full overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
                <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm uppercase tracking-[0.22em] text-primary">
                                {ui.featuredProject}
                            </p>
                            <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                                {project.title}
                            </h3>
                        </div>
                        <div className="rounded-2xl border border-border bg-background/60 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                        </div>
                    </div>

                    <p className="mt-4 text-base leading-7 text-muted-foreground">{project.tagline}</p>

                    <div className="mt-8 space-y-5">
                        <div>
                            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                                {ui.problem}
                            </p>
                            <p className="mt-2 leading-7 text-foreground/85">{project.problem}</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                                {ui.solution}
                            </p>
                            <p className="mt-2 leading-7 text-foreground/85">{project.solution}</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                                {ui.impact}
                            </p>
                            <p className="mt-2 leading-7 text-foreground/85">{project.impact}</p>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href={project.liveUrl} target="_blank">
                                {ui.liveDemo}
                                <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={project.githubUrl} target="_blank">
                                {ui.github}
                                <Github className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
}
