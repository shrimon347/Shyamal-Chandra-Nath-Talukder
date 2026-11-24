import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { TimelineBar } from "@/components/sections/career/TimelineBar";
import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex, SectionTitle } from "@/components/ui/Section";
import { Tick } from "@/components/ui/Tick";
import { cn } from "@/lib/cn";
import { employers, type Employer } from "@/lib/content";

const mono = "font-mono text-xs text-fg-muted";

function EmployerColumn({ employer, isLast }: { employer: Employer; isLast: boolean }) {
    const isInk = employer.tone === "ink";

    return (
        <Cell span={6} className="flex flex-col">
            <div className="flex items-center gap-3.5 border-b border-line px-6 py-5">
                <span
                    className={cn(
                        "flex size-12 shrink-0 items-center justify-center font-display font-extrabold",
                        isInk ? "bg-ink text-[13px] text-accent" : "bg-mist text-2xs",
                    )}
                >
                    {employer.short}
                </span>
                <div>
                    <div className="font-display text-[19px] leading-[1.2] font-bold">{employer.name}</div>
                    <div className={mono}>{employer.meta}</div>
                </div>
            </div>

            <RevealGroup stagger={0.12} delay={0.15}>
                {employer.roles.map((role) => (
                    <Reveal
                        key={role.title}
                        variant="slideLeft"
                        className={cn(
                            "border-b border-line px-6 py-5.5 transition-colors duration-200 hover:bg-canvas-hover",
                            role.current && "flex flex-wrap justify-between gap-3 bg-raised",
                        )}
                    >
                        <div>
                            <div className="text-[17px] font-bold">{role.title}</div>
                            <div className={mono}>{role.period}</div>
                        </div>
                        {role.current && (
                            <span className="self-start border border-ink bg-accent px-2.5 py-1 font-mono text-2xs text-ink">
                                CURRENT
                            </span>
                        )}
                    </Reveal>
                ))}
            </RevealGroup>

            <div className={cn("px-6 py-4.5", mono, isLast && "flex flex-1 items-end")}>{employer.skills}</div>
        </Cell>
    );
}

export function Career() {
    return (
        <section id="career" className="cv-auto border-b border-line">
            <Grid as="div" className="border-b border-line">
                <SectionIndex>03/CAREER</SectionIndex>
                <SectionTitle>From export zones to infrastructure reform</SectionTitle>
            </Grid>

            <div className="relative flex flex-col gap-3.5 bg-ink px-5 py-8 text-paper md:px-8 md:py-9">
                <Tick accent className="-top-1.5 -left-1.5" />
                <Tick accent className="-top-1.5 -right-1.5" />

                <div className="flex justify-between font-mono text-xs tracking-label text-fog-muted">
                    <span>NOV 2004</span>
                    <span className="hidden md:inline">22 YEARS · 5 ROLES · 2 INSTITUTIONS</span>
                    <span>NOW</span>
                </div>
                <TimelineBar />
                <div className="flex gap-px font-mono text-xs text-fog-muted">
                    <span className="flex-167 pt-1.5">BEPZA · 13 YRS 11 MOS</span>
                    <span className="flex-99 pt-1.5 text-accent">IIFC · 8 YRS 3 MOS</span>
                </div>
            </div>

            <Grid as="div" className="border-t border-line">
                {employers.map((employer, index) => (
                    <EmployerColumn key={employer.short} employer={employer} isLast={index === employers.length - 1} />
                ))}
            </Grid>
        </section>
    );
}
