import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SitePreferencesProvider } from "@/components/providers/site-preferences";

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-display",
});

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-body",
});

export const metadata: Metadata = {
    title: {
        default: "BAYAVUGE Isezerano Renovat | Renovat CV",
        template: "%s | Renovat",
    },
    description:
        "Renovat CV for BAYAVUGE Isezerano Renovat, an Information Technology student in Kigali focused on backend development, AI, and disciplined software growth.",
    keywords: [
        "Renovat CV",
        "Information Technology student Kigali",
        "backend developer CV",
        "AI enthusiast Rwanda",
        "AUCA student CV",
    ],
    authors: [{ name: "BAYAVUGE Isezerano Renovat" }],
    creator: "BAYAVUGE Isezerano Renovat",
    metadataBase: new URL("https://renovat-cv.example"),
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://renovat-cv.example",
        siteName: "Renovat CV",
        title: "BAYAVUGE Isezerano Renovat | Renovat CV",
        description:
            "A polished student developer CV presenting Renovat's journey into backend engineering and AI.",
        images: [
            {
                url: "/og-image.svg",
                width: 1200,
                height: 630,
                alt: "Renovat CV preview",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "BAYAVUGE Isezerano Renovat | Renovat CV",
        description:
            "Modern CV website for an ambitious IT student growing into backend development and AI.",
        images: ["/og-image.svg"],
        creator: "@renovat_placeholder",
    },
    icons: {
        icon: "/favicon.svg",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${spaceGrotesk.variable} ${manrope.variable} bg-background font-body text-foreground antialiased`}
            >
                <SitePreferencesProvider>
                    <div className="relative flex min-h-screen flex-col overflow-x-clip">
                        <Header />
                        <main className="flex-1">{children}</main>
                        <Footer />
                    </div>
                </SitePreferencesProvider>
            </body>
        </html>
    );
}
