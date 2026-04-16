import { contentEn } from "@/data/site-content.en";
import { contentEs } from "@/data/site-content.es";
import { contentFr } from "@/data/site-content.fr";
import { contentRw } from "@/data/site-content.rw";
import { contentSw } from "@/data/site-content.sw";
import type { Locale, SiteContent } from "@/data/site-types";
export { languageOptions, sectionIds, type Locale, type SiteContent } from "@/data/site-types";

export const siteContent: Record<Locale, SiteContent> = {
    en: contentEn,
    fr: contentFr,
    rw: contentRw,
    sw: contentSw,
    es: contentEs,
};
