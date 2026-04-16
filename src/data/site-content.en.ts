import {
    BrainCircuit,
    Briefcase,
    Database,
    Github,
    GraduationCap,
    Layers3,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    ServerCog,
} from "lucide-react";
import type { SiteContent } from "@/data/site-types";

const sharedContacts = {
    email: "renovatisezerano@gmail.com",
    phone: "+250 789 610 141",
    location: "Kicukiro, Kigali, Rwanda",
    github: "github.com/your-username",
    linkedin: "linkedin.com/in/your-profile",
};

export const contentEn: SiteContent = {
    nav: {
        about: "About",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        journey: "Journey",
        contact: "Contact",
    },
    ui: {
        portfolio: "CV",
        selectedWork: "Selected Work",
        contactMe: "Contact",
        visitors: "Visitors",
        language: "Language",
        theme: "Theme",
        light: "Light",
        dark: "Dark",
        backToTop: "Back to top",
        featuredProject: "Featured Project",
        problem: "Problem",
        solution: "Solution",
        impact: "Impact",
        liveDemo: "Live Demo",
        github: "GitHub",
        visitorBadge: "CV visits",
        loadingVisits: "Loading visits",
    },
    hero: {
        badge: "Based in Kigali, building toward backend engineering and AI",
        title: "Building disciplined backend skills and practical AI knowledge, one meaningful project at a time.",
        summary:
            "I am BAYAVUGE Isezerano Renovat, an Information Technology student at AUCA with a growing focus on backend development, Artificial Intelligence, and building software that solves real-world problems with clarity and purpose.",
        viewProjects: "View Projects",
        contactMe: "Contact Me",
        downloadCv: "Download CV",
        avatarLabel: "Student Developer",
        roleLine: "IT Student | A2SV Trainee | Backend Developer in Progress | AI Enthusiast",
        stats: [
            { label: "Semester", value: "5th" },
            { label: "Projects Built", value: "2" },
            { label: "Core Stack", value: "Java + SQL" },
            { label: "Focus Area", value: "Backend + AI" },
        ],
    },
    about: {
        eyebrow: "About",
        title: "A deliberate path into backend systems and intelligent software.",
        description:
            "My journey is grounded in patient learning, practical projects, and a strong desire to build software that is useful, reliable, and meaningful.",
        paragraphs: [
            "I am a passionate Information Technology student pursuing a Bachelor's degree in Information Management at the Adventist University of Central Africa. I am currently in my fifth semester, focused on strengthening my coding ability and sharpening how I approach technical problem-solving.",
            "What motivates me most is the opportunity to solve real-world problems through innovative software solutions. I am especially interested in backend development and Artificial Intelligence, because both require structured thinking, depth, and continuous improvement.",
            "I am still early in my professional journey, but I value consistency, discipline, and honest growth. Each project and each semester is part of building a solid long-term engineering foundation.",
        ],
        objectiveLabel: "Career Objective",
        objectiveTitle: "Build useful software with depth.",
        objectiveParagraphs: [
            "My goal is to keep growing into a backend-focused engineer who can design clean systems, work with data confidently, and contribute to solutions that matter.",
            "In parallel, I want to explore AI with seriousness and purpose, especially where it can help solve practical problems responsibly.",
            "I am looking for internships, collaborations, and learning environments that reward curiosity, discipline, and real progress.",
        ],
    },
    education: {
        eyebrow: "Education",
        title: "A timeline built on steady academic progress.",
        description:
            "Each stage has strengthened the way I learn, think critically, and prepare for more advanced technical work.",
        items: [
            {
                school: "Adventist University of Central Africa",
                credential: "Bachelor Degree in IT / Information Management",
                period: "2024 - Expected 2027",
                detail:
                    "Currently in the fifth semester, building a strong base in information systems, coding, and analytical problem-solving.",
            },
            {
                school: "Ecole des sciences des Nyamagabe",
                credential: "Advanced Level Certificate, MCB",
                period: "2020 - 2023",
                detail:
                    "Developed discipline in scientific thinking and structured study habits through mathematics, chemistry, and biology.",
            },
            {
                school: "Petit Seminaire Saint Jean Paul II de Gikongoro",
                credential: "Ordinary Level",
                period: "2017 - 2019",
                detail:
                    "Built the academic foundation that shaped an early interest in logic, consistency, and long-term personal growth.",
            },
        ],
    },
    skills: {
        eyebrow: "Skills",
        title: "Core tools, active interests, and current areas of growth.",
        description:
            "The foundation is practical and still evolving, with a clear direction toward backend logic, stronger Java fluency, and data-driven systems.",
        helper: "Structured for easy updates later.",
        groups: [
            {
                title: "Programming Languages",
                icon: Layers3,
                items: [
                    { name: "HTML", level: "Intermediate" },
                    { name: "CSS", level: "Intermediate" },
                    { name: "JavaScript", level: "Intermediate" },
                    { name: "Java", level: "Intermediate" },
                    { name: "C", level: "Basics" },
                ],
            },
            {
                title: "Databases",
                icon: Database,
                items: [
                    { name: "MySQL", level: "Working knowledge" },
                    { name: "Oracle", level: "Working knowledge" },
                ],
            },
            {
                title: "Interests",
                icon: BrainCircuit,
                items: [
                    { name: "Backend Development", level: "Primary direction" },
                    { name: "Artificial Intelligence", level: "Strong interest" },
                    { name: "Problem-Solving", level: "Daily practice" },
                ],
            },
            {
                title: "Current Focus",
                icon: ServerCog,
                items: [
                    { name: "Advancing Java programming", level: "In progress" },
                    { name: "Writing cleaner backend logic", level: "In progress" },
                    { name: "Learning through projects", level: "Consistent" },
                ],
            },
        ],
    },
    projects: {
        eyebrow: "Projects",
        title: "Two early builds that reflect useful, problem-oriented thinking.",
        description:
            "These projects are not presented as exaggerated success stories. They represent real learning, real implementation practice, and the kind of software problems I want to keep solving.",
        items: [
            {
                title: "Lost and Found Portal",
                tagline: "A community platform designed to reconnect people with their belongings.",
                problem:
                    "People often lose valuable items in public or campus environments without a clear digital way to report, search, and coordinate recovery.",
                solution:
                    "Built a simple web portal where users can submit lost items, publish found items, and increase the chances of successful return through structured listings.",
                impact:
                    "The project reflects an interest in useful software that improves everyday community experiences with practical digital workflows.",
                technologies: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
                liveUrl: "https://example.com/lost-and-found",
                githubUrl: "https://github.com/placeholder/lost-and-found-portal",
            },
            {
                title: "GoRent - Car Rental System",
                tagline: "A rental marketplace concept connecting car owners with customers.",
                problem:
                    "Finding available vehicles and managing rental offers can become fragmented when owners and customers do not share a centralized platform.",
                solution:
                    "Created a web-based rental system to present available cars, support browsing, and simplify the interaction between owners and renters.",
                impact:
                    "This project strengthened practical experience in structuring database-backed web applications and thinking through user-centered workflows.",
                technologies: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
                liveUrl: "https://example.com/gorent",
                githubUrl: "https://github.com/placeholder/gorent-car-rental",
            },
        ],
    },
    journey: {
        eyebrow: "My Growth Journey",
        title: "What I am building toward, even before formal industry experience.",
        description:
            "I do not want to invent experience that I do not have. What I can present honestly is direction, discipline, and a clear idea of the engineer I am becoming.",
        cards: [
            {
                title: "Strong Academic Foundation",
                description:
                    "I am building my software path on disciplined study, clear fundamentals, and consistent improvement instead of rushing toward shortcuts.",
                icon: GraduationCap,
            },
            {
                title: "Backend-Oriented Direction",
                description:
                    "I am especially drawn to systems that solve real problems behind the interface: logic, structure, data flow, and reliability.",
                icon: ServerCog,
            },
            {
                title: "Future with AI",
                description:
                    "Artificial Intelligence is a long-term area of interest for me because it combines problem-solving, technical depth, and real-world impact.",
                icon: Briefcase,
            },
        ],
        learningLabel: "Currently Learning",
        learningItems: [
            "Writing better Java programs with cleaner logic and structure",
            "Thinking more deeply about backend architecture and databases",
            "Exploring how AI can support useful and responsible software solutions",
        ],
        ctaEyebrow: "Let's Build Something Useful",
        ctaTitle: "Open to internships, collaborations, and meaningful technical conversations.",
        ctaDescription:
            "If you are looking for a student developer who is serious about growth, eager to learn, and motivated by practical impact, I would be glad to connect.",
        ctaPrimary: "Start a Conversation",
        ctaSecondary: "Download CV",
    },
    contact: {
        eyebrow: "Contact",
        title: "Let's connect around internships, collaboration, or useful ideas.",
        description:
            "The easiest way to reach me is by email or phone. The links below are structured so you can replace placeholder social profiles later without changing the layout.",
        contacts: [
            { label: "Email", value: sharedContacts.email, href: `mailto:${sharedContacts.email}`, icon: Mail },
            { label: "Phone", value: sharedContacts.phone, href: "tel:+250789610141", icon: Phone },
            { label: "Location", value: sharedContacts.location, href: "https://maps.google.com/?q=Kicukiro,+Kigali,+Rwanda", icon: MapPin },
            { label: "GitHub", value: sharedContacts.github, href: "https://github.com/your-username", icon: Github },
            { label: "LinkedIn", value: sharedContacts.linkedin, href: "https://linkedin.com/in/your-profile", icon: Linkedin },
        ],
        form: {
            name: "Name",
            email: "Email",
            subject: "Subject",
            message: "Message",
            namePlaceholder: "Your name",
            emailPlaceholder: "your@email.com",
            subjectPlaceholder: "Collaboration, internship, or project idea",
            messagePlaceholder: "Tell me what you would like to build or discuss.",
            submit: "Send Message",
            hint: "This form opens your email app with a prefilled message.",
            success: "Your email app should open with the message prefilled.",
            defaultSubject: "Renovat CV inquiry",
        },
    },
    footer: {
        eyebrow: "Renovat CV",
        title: "Ambitious, thoughtful, and building toward meaningful engineering work.",
        description:
            "Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and a clear focus on polished personal branding.",
    },
};
