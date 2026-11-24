import { ArrowUpRight, Mail } from "lucide-react";

import { Wordmark } from "@/components/sections/contact/Wordmark";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tick } from "@/components/ui/Tick";
import { contactFacts, LINKEDIN_URL } from "@/lib/content";

const monoLabel = "font-mono text-[13px] tracking-label";

export function Contact() {
    return (
        <section id="contact" className="cv-auto overflow-hidden bg-ink text-paper">
            <div className="mx-auto max-w-7xl border-x border-line-inverse">
                <div className="flex flex-wrap border-b border-line-inverse">
                    <div className={`flex-[1_1_280px] border-r border-line-inverse px-6 py-5 text-accent ${monoLabel}`}>
                        07/CONTACT
                    </div>
                    <div className={`flex-[999_1_560px] px-6 py-5 text-fog-muted ${monoLabel}`}>
                        REFORM · RESEARCH · INVESTMENT POLICY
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
                            { text: "Working on reform, research or investment policy?" },
                            { text: "Let’s talk.", highlight: true },
                        ]}
                        className="max-w-240 font-display text-cta font-bold"
                    />
                    <Reveal className="flex flex-wrap gap-3">
                        <Magnetic>
                            <ButtonLink href="#contact" size="lg" icon={Mail}>
                                [email address]
                            </ButtonLink>
                        </Magnetic>
                        <Magnetic>
                            <ButtonLink
                                href={LINKEDIN_URL}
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
                        <div key={fact.label} className="bg-ink px-6 py-5">
                            <dt className="font-mono text-2xs text-fog-muted">{fact.label}</dt>
                            <dd className="font-bold">{fact.value}</dd>
                        </div>
                    ))}
                </dl>

                <Wordmark />

                <footer className="flex flex-wrap justify-between gap-3 border-t border-line-inverse px-6 py-5 font-mono text-xs tracking-label text-fog-muted">
                    <span>© 2026 SHYAMAL CHANDRA NATH TALUKDER</span>
                    <span>ECONOMIST · DHAKA</span>
                </footer>
            </div>
        </section>
    );
}
