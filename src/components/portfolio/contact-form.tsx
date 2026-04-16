"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/data/site-content";

export function ContactForm() {
    const [submitted, setSubmitted] = useState(false);
    const { locale } = useSitePreferences();
    const form = siteContent[locale].contact.form;

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = encodeURIComponent(String(formData.get("name") || ""));
        const email = encodeURIComponent(String(formData.get("email") || ""));
        const subject = encodeURIComponent(String(formData.get("subject") || form.defaultSubject));
        const message = encodeURIComponent(String(formData.get("message") || ""));

        window.location.href = `mailto:renovatisezerano@gmail.com?subject=${subject}&body=Name:%20${name}%0AEmail:%20${email}%0A%0A${message}`;
        setSubmitted(true);
    }

    return (
        <form onSubmit={handleSubmit} className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                    <span className="mb-2 block text-sm text-muted-foreground">{form.name}</span>
                    <input
                        name="name"
                        required
                        className="h-12 w-full rounded-2xl border border-border bg-background/60 px-4 text-foreground outline-none transition focus:border-primary/60 focus:bg-background"
                        placeholder={form.namePlaceholder}
                    />
                </label>
                <label className="block">
                    <span className="mb-2 block text-sm text-muted-foreground">{form.email}</span>
                    <input
                        type="email"
                        name="email"
                        required
                        className="h-12 w-full rounded-2xl border border-border bg-background/60 px-4 text-foreground outline-none transition focus:border-primary/60 focus:bg-background"
                        placeholder={form.emailPlaceholder}
                    />
                </label>
            </div>
            <label className="mt-5 block">
                <span className="mb-2 block text-sm text-muted-foreground">{form.subject}</span>
                <input
                    name="subject"
                    required
                    className="h-12 w-full rounded-2xl border border-border bg-background/60 px-4 text-foreground outline-none transition focus:border-primary/60 focus:bg-background"
                    placeholder={form.subjectPlaceholder}
                />
            </label>
            <label className="mt-5 block">
                <span className="mb-2 block text-sm text-muted-foreground">{form.message}</span>
                <textarea
                    name="message"
                    required
                    rows={6}
                    className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 text-foreground outline-none transition focus:border-primary/60 focus:bg-background"
                    placeholder={form.messagePlaceholder}
                />
            </label>
            <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                    {submitted ? form.success : form.hint}
                </p>
                <Button type="submit" size="lg">
                    {form.submit}
                    <Send className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </form>
    );
}
