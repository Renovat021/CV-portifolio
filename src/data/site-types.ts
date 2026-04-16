import type { LucideIcon } from "lucide-react";

export type Locale = "en" | "fr" | "rw" | "sw" | "es";

export const sectionIds = [
    "about",
    "education",
    "skills",
    "projects",
    "journey",
    "contact",
] as const;

export const languageOptions: { value: Locale; label: string }[] = [
    { value: "en", label: "English" },
    { value: "fr", label: "Français" },
    { value: "rw", label: "Kinyarwanda" },
    { value: "sw", label: "Swahili" },
    { value: "es", label: "Español" },
];

export type SkillGroup = {
    title: string;
    icon: LucideIcon;
    items: { name: string; level: string }[];
};

export type ProjectItem = {
    title: string;
    tagline: string;
    problem: string;
    solution: string;
    impact: string;
    technologies: string[];
    liveUrl: string;
    githubUrl: string;
};

export type ContactItem = {
    label: string;
    value: string;
    href: string;
    icon: LucideIcon;
};

export type SiteContent = {
    nav: Record<(typeof sectionIds)[number], string>;
    ui: {
        portfolio: string;
        selectedWork: string;
        contactMe: string;
        visitors: string;
        language: string;
        theme: string;
        light: string;
        dark: string;
        backToTop: string;
        featuredProject: string;
        problem: string;
        solution: string;
        impact: string;
        liveDemo: string;
        github: string;
        visitorBadge: string;
        loadingVisits: string;
    };
    hero: {
        badge: string;
        title: string;
        summary: string;
        viewProjects: string;
        contactMe: string;
        downloadCv: string;
        avatarLabel: string;
        roleLine: string;
        stats: { label: string; value: string }[];
    };
    about: {
        eyebrow: string;
        title: string;
        description: string;
        paragraphs: string[];
        objectiveLabel: string;
        objectiveTitle: string;
        objectiveParagraphs: string[];
    };
    education: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            school: string;
            credential: string;
            period: string;
            detail: string;
        }[];
    };
    skills: {
        eyebrow: string;
        title: string;
        description: string;
        helper: string;
        groups: SkillGroup[];
    };
    projects: {
        eyebrow: string;
        title: string;
        description: string;
        items: ProjectItem[];
    };
    journey: {
        eyebrow: string;
        title: string;
        description: string;
        cards: { title: string; description: string; icon: LucideIcon }[];
        learningLabel: string;
        learningItems: string[];
        ctaEyebrow: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaPrimary: string;
        ctaSecondary: string;
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        contacts: ContactItem[];
        form: {
            name: string;
            email: string;
            subject: string;
            message: string;
            namePlaceholder: string;
            emailPlaceholder: string;
            subjectPlaceholder: string;
            messagePlaceholder: string;
            submit: string;
            hint: string;
            success: string;
            defaultSubject: string;
        };
    };
    footer: {
        eyebrow: string;
        title: string;
        description: string;
    };
};
