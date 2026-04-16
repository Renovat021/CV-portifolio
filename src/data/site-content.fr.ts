import { contentEn } from "@/data/site-content.en";
import type { SiteContent } from "@/data/site-types";

export const contentFr: SiteContent = {
    ...contentEn,
    nav: {
        about: "À propos",
        education: "Éducation",
        skills: "Compétences",
        projects: "Projets",
        journey: "Parcours",
        contact: "Contact",
    },
    ui: {
        ...contentEn.ui,
        portfolio: "CV",
        selectedWork: "Projets choisis",
        visitors: "Visiteurs",
        language: "Langue",
        theme: "Thème",
        light: "Clair",
        dark: "Sombre",
        backToTop: "Retour en haut",
        featuredProject: "Projet mis en avant",
        problem: "Problème",
        solution: "Solution",
        impact: "Impact",
        liveDemo: "Démo",
        visitorBadge: "Visites du CV",
        loadingVisits: "Chargement des visites",
    },
    hero: {
        badge: "Basé à Kigali, en progression vers le backend et l'IA",
        title: "Construire des compétences solides en backend et des connaissances pratiques en IA, un projet utile à la fois.",
        summary:
            "Je suis BAYAVUGE Isezerano Renovat, étudiant en Technologies de l'Information à l'AUCA, avec un intérêt croissant pour le développement backend, l'Intelligence Artificielle et la création de solutions logicielles claires et utiles.",
        viewProjects: "Voir les projets",
        contactMe: "Me contacter",
        downloadCv: "Télécharger le CV",
        avatarLabel: "Développeur étudiant",
        roleLine: "Étudiant IT | Développeur backend en progression | Passionné d'IA",
        stats: [
            { label: "Semestre", value: "5e" },
            { label: "Projets réalisés", value: "2" },
            { label: "Stack principal", value: "Java + SQL" },
            { label: "Orientation", value: "Backend + IA" },
        ],
    },
    about: {
        eyebrow: "À propos",
        title: "Un chemin volontaire vers les systèmes backend et les logiciels intelligents.",
        description:
            "Mon parcours repose sur un apprentissage patient, des projets pratiques et une volonté forte de construire des logiciels utiles, fiables et significatifs.",
        paragraphs: [
            "Je suis un étudiant passionné en Technologies de l'Information, poursuivant un Bachelor en Information Management à l'Adventist University of Central Africa. Je suis actuellement au cinquième semestre et je travaille à renforcer mes compétences en programmation et ma manière d'aborder la résolution de problèmes techniques.",
            "Ce qui me motive le plus est la possibilité de résoudre des problèmes réels grâce à des solutions logicielles innovantes. Je m'intéresse particulièrement au développement backend et à l'Intelligence Artificielle, car ces domaines demandent structure, profondeur et amélioration continue.",
            "Je suis encore au début de mon parcours professionnel, mais j'accorde une grande valeur à la constance, à la discipline et à une progression honnête. Chaque projet et chaque semestre contribuent à construire une base d'ingénierie solide sur le long terme.",
        ],
        objectiveLabel: "Objectif professionnel",
        objectiveTitle: "Concevoir des logiciels utiles avec profondeur.",
        objectiveParagraphs: [
            "Mon objectif est de continuer à évoluer vers un profil d'ingénieur orienté backend, capable de concevoir des systèmes propres, de travailler avec les données avec assurance et de contribuer à des solutions qui comptent.",
            "En parallèle, je souhaite explorer l'IA avec sérieux et sens, surtout lorsqu'elle peut aider à résoudre des problèmes pratiques de manière responsable.",
            "Je recherche des stages, des collaborations et des environnements d'apprentissage qui valorisent la curiosité, la discipline et les progrès réels.",
        ],
    },
    education: {
        eyebrow: "Éducation",
        title: "Une progression académique construite avec constance.",
        description:
            "Chaque étape a renforcé ma manière d'apprendre, de penser de façon critique et de me préparer à un travail technique plus avancé.",
        items: [
            {
                school: "Adventist University of Central Africa",
                credential: "Licence en IT / Information Management",
                period: "2024 - Prévu 2027",
                detail:
                    "Actuellement au cinquième semestre, en train de consolider des bases solides en systèmes d'information, programmation et résolution analytique de problèmes.",
            },
            {
                school: "Ecole des sciences des Nyamagabe",
                credential: "Diplôme de niveau avancé, MCB",
                period: "2020 - 2023",
                detail:
                    "J'y ai développé la discipline de la pensée scientifique et des habitudes d'étude structurées à travers les mathématiques, la chimie et la biologie.",
            },
            {
                school: "Petit Seminaire Saint Jean Paul II de Gikongoro",
                credential: "Niveau ordinaire",
                period: "2017 - 2019",
                detail:
                    "Cette étape a établi la base académique qui a nourri mon intérêt précoce pour la logique, la rigueur et la croissance personnelle à long terme.",
            },
        ],
    },
    skills: {
        ...contentEn.skills,
        eyebrow: "Compétences",
        title: "Outils de base, intérêts actifs et domaines actuels de progression.",
        description:
            "La base est pratique et continue d'évoluer, avec une orientation claire vers la logique backend, une meilleure maîtrise de Java et les systèmes guidés par les données.",
        helper: "Structuré pour être mis à jour facilement.",
        groups: [
            { ...contentEn.skills.groups[0], title: "Langages de programmation", items: [
                { name: "HTML", level: "Intermédiaire" }, { name: "CSS", level: "Intermédiaire" }, { name: "JavaScript", level: "Intermédiaire" }, { name: "Java", level: "Intermédiaire" }, { name: "C", level: "Bases" }
            ]},
            { ...contentEn.skills.groups[1], title: "Bases de données", items: [
                { name: "MySQL", level: "Connaissance pratique" }, { name: "Oracle", level: "Connaissance pratique" }
            ]},
            { ...contentEn.skills.groups[2], title: "Centres d'intérêt", items: [
                { name: "Développement backend", level: "Direction principale" }, { name: "Intelligence Artificielle", level: "Fort intérêt" }, { name: "Résolution de problèmes", level: "Pratique quotidienne" }
            ]},
            { ...contentEn.skills.groups[3], title: "Focus actuel", items: [
                { name: "Progression en programmation Java", level: "En cours" }, { name: "Écriture d'une logique backend plus propre", level: "En cours" }, { name: "Apprendre à travers les projets", level: "Constant" }
            ]},
        ],
    },
    projects: {
        eyebrow: "Projets",
        title: "Deux réalisations initiales qui montrent une pensée utile et orientée problème.",
        description:
            "Ces projets représentent un apprentissage réel, une vraie pratique de mise en œuvre et le type de problèmes logiciels que je veux continuer à résoudre.",
        items: [
            {
                ...contentEn.projects.items[0],
                title: "Portail des objets perdus et trouvés",
                tagline: "Une plateforme communautaire conçue pour aider les personnes à retrouver leurs biens.",
                problem: "Les personnes perdent souvent des objets de valeur dans des espaces publics ou universitaires sans disposer d'un moyen numérique clair pour signaler, rechercher et coordonner leur récupération.",
                solution: "J'ai développé un portail web simple où les utilisateurs peuvent publier des objets perdus et trouvés afin d'augmenter les chances de restitution grâce à des annonces structurées.",
                impact: "Ce projet reflète mon intérêt pour des logiciels utiles qui améliorent la vie quotidienne grâce à des flux numériques pratiques.",
            },
            {
                ...contentEn.projects.items[1],
                title: "GoRent - Système de location de voitures",
                tagline: "Un concept de plateforme de location reliant propriétaires de voitures et clients.",
                problem: "La recherche de véhicules disponibles et la gestion des offres de location deviennent fragmentées lorsqu'il n'existe pas de plateforme centralisée entre propriétaires et clients.",
                solution: "J'ai créé un système web de location pour présenter les véhicules disponibles, faciliter la navigation et simplifier l'interaction entre propriétaires et locataires.",
                impact: "Ce projet a renforcé mon expérience pratique dans la structuration d'applications web appuyées par une base de données et dans la réflexion autour des parcours utilisateurs.",
            },
        ],
    },
    journey: {
        ...contentEn.journey,
        eyebrow: "Mon parcours de croissance",
        title: "Ce que je suis en train de construire, même sans expérience professionnelle formelle.",
        description:
            "Je ne veux pas inventer une expérience que je n'ai pas. Ce que je peux présenter honnêtement, c'est une direction claire, de la discipline et l'idée précise de l'ingénieur que je deviens.",
        cards: [
            { ...contentEn.journey.cards[0], title: "Base académique solide", description: "Je construis mon parcours logiciel sur l'étude disciplinée, des fondations claires et une amélioration constante au lieu de chercher des raccourcis." },
            { ...contentEn.journey.cards[1], title: "Orientation backend", description: "Je suis particulièrement attiré par les systèmes qui résolvent les vrais problèmes derrière l'interface : logique, structure, flux de données et fiabilité." },
            { ...contentEn.journey.cards[2], title: "Avenir avec l'IA", description: "L'Intelligence Artificielle est pour moi un domaine d'intérêt à long terme car elle combine résolution de problèmes, profondeur technique et impact concret." },
        ],
        learningLabel: "Actuellement en apprentissage",
        learningItems: [
            "Écrire de meilleurs programmes Java avec une logique et une structure plus propres",
            "Réfléchir plus profondément à l'architecture backend et aux bases de données",
            "Explorer comment l'IA peut soutenir des solutions logicielles utiles et responsables",
        ],
        ctaEyebrow: "Construisons quelque chose d'utile",
        ctaTitle: "Ouvert aux stages, aux collaborations et aux conversations techniques utiles.",
        ctaDescription: "Si vous recherchez un étudiant développeur sérieux dans sa progression, prêt à apprendre et motivé par l'impact concret, je serais heureux d'échanger.",
        ctaPrimary: "Démarrer une conversation",
        ctaSecondary: "Télécharger le CV",
    },
    contact: {
        ...contentEn.contact,
        eyebrow: "Contact",
        title: "Échangeons autour de stages, de collaborations ou d'idées utiles.",
        description:
            "Le moyen le plus simple de me joindre est par email ou téléphone. Les liens ci-dessous sont structurés pour que vous puissiez remplacer plus tard les profils sociaux provisoires sans changer la mise en page.",
        contacts: [
            { ...contentEn.contact.contacts[0] },
            { ...contentEn.contact.contacts[1], label: "Téléphone" },
            { ...contentEn.contact.contacts[2], label: "Localisation" },
            { ...contentEn.contact.contacts[3] },
            { ...contentEn.contact.contacts[4] },
        ],
        form: {
            name: "Nom",
            email: "Email",
            subject: "Sujet",
            message: "Message",
            namePlaceholder: "Votre nom",
            emailPlaceholder: "votre@email.com",
            subjectPlaceholder: "Collaboration, stage ou idée de projet",
            messagePlaceholder: "Expliquez ce que vous aimeriez construire ou discuter.",
            submit: "Envoyer le message",
            hint: "Ce formulaire ouvre votre application email avec un message prérempli.",
            success: "Votre application email devrait s'ouvrir avec le message prérempli.",
            defaultSubject: "Demande via Renovat CV",
        },
    },
    footer: {
        eyebrow: "Renovat CV",
        title: "Ambitieux, réfléchi et en route vers un travail d'ingénierie significatif.",
        description:
            "Conçu avec Next.js, TypeScript, Tailwind CSS, Framer Motion et une attention claire à une image personnelle soignée.",
    },
};
