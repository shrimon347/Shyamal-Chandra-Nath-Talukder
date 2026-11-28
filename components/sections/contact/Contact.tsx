import { ArrowUpRight, Mail } from "lucide-react";

import { Wordmark } from "@/components/sections/contact/Wordmark";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tick } from "@/components/ui/Tick";
import { getContent } from "@/lib/content";

const monoLabel = "font-mono text-[13px] tracking-label";

export async function Contact() {
    const { site, sections, contactFacts, year } = await getContent();
    const heading = sections.contact;

    return (
        <section id="contact" className="cv-auto overflow-hidden bg-ink text-paper">
            <div className="mx-auto max-w-7xl border-x border-line-inverse">
                <div className="flex flex-wrap border-b border-line-inverse">
                    <div className={`flex-[1_1_280px] border-r border-line-inverse px-6 py-5 text-accent ${monoLabel}`}>
                        {heading.index}
                    </div>
                    <div className={`flex-[999_1_560px] px-6 py-5 text-fog-muted ${monoLabel}`}>
                        {heading.caption}
                    </div>
                </div>

                <RevealGroup
                    trigger="view"
                    stagger={0.15}
                    className="relative flex flex-col gap-9 px-6 pt-14 pb-12 md:px-12 md:pt-20 md:pb-14"
                >
                    <Tick accent className="-top-1.5 -left-1.5" />
                    <Tick accent className="-top-1.5 -right-1.5" />

                    <ScrollRevealText
                        segments={[
                            { text: site.contactLead },
                            { text: site.contactHighlight, highlight: true },
                        ]}
                        className="max-w-240 font-display text-cta font-bold"
                    />
                    <Reveal className="flex flex-wrap gap-3">
                        {site.email && (
                            <Magnetic>
                                <ButtonLink href={`mailto:${site.email}`} size="lg" icon={Mail}>
                                    {site.email}
                                </ButtonLink>
                            </Magnetic>
                        )}
                        <Magnetic>
                            <ButtonLink
                                href={site.linkedinUrl}
                                size="lg"
                                variant="outline"
                                icon={ArrowUpRight}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </ButtonLink>
                        </Magnetic>
                    </Reveal>
                </RevealGroup>

                <dl className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border-t border-line-inverse bg-line-inverse">
                    {contactFacts.map((fact) => (
                        <div key={fact.id} className="bg-ink px-6 py-5">
                            <dt className="font-mono text-2xs text-fog-muted">{fact.label}</dt>
                            <dd className="font-bold">{fact.value}</dd>
                        </div>
                    ))}
                </dl>

                <Wordmark word={site.wordmark} />

                <footer className="flex flex-wrap justify-between gap-3 border-t border-line-inverse px-6 py-5 font-mono text-xs tracking-label text-fog-muted">
                    <span>
                        © {year} {site.fullName.toUpperCase()}
                    </span>
                    <span>{site.footerTagline}</span>
                </footer>
            </div>
        </section>
    );
}
