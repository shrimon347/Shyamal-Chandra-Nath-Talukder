import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { HeroChart } from "@/components/sections/hero/HeroChart";
import { HeroHeadline } from "@/components/sections/hero/HeroHeadline";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Cell } from "@/components/ui/Cell";
import { CountUp } from "@/components/ui/CountUp";
import { Grid } from "@/components/ui/Grid";
import { Tick } from "@/components/ui/Tick";
import { getContent } from "@/lib/content";

const statLabel = "font-mono text-2xs tracking-label text-fg-muted";
const statValue = "mt-3 font-display text-[56px] leading-none font-bold tracking-[-0.04em]";
const statCaption = "text-sm text-fg-muted";

export async function Hero() {
    const { site, heroStats } = await getContent();

    return (
        <Grid id="top" aria-label="Introduction" intro className="border-b border-line">
            {/* Headline block */}
            <Cell
                span={8}
                tall
                tone="ink"
                className="relative flex min-h-150 flex-col justify-between gap-10 overflow-hidden px-6 pt-14 pb-10 md:px-12 md:pb-12"
            >
                <HeroChart />
                <Tick accent className="top-4 left-4" />
                <Tick accent className="top-4 right-4" />

                <div className="relative z-10 font-mono text-[13px] tracking-label text-fog-muted">
                    {site.heroEyebrow}
                </div>

                <RevealGroup stagger={0.12} delay={0.2} className="relative z-10 flex flex-col gap-6">
                    <HeroHeadline line1={site.heroLine1} line2={site.heroLine2} highlight={site.heroHighlight} />
                    <Reveal as="p" className="max-w-145 text-lg text-fog">
                        {site.heroIntro}
                    </Reveal>
                    <Reveal className="flex flex-wrap gap-3">
                        <Magnetic>
                            <ButtonLink href="#career" icon={ArrowRight}>
                                {site.heroButton}
                            </ButtonLink>
                        </Magnetic>
                        <Magnetic>
                            <ButtonLink
                                href={site.linkedinUrl}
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
            </Cell>

            {/* Portrait placeholder */}
            <Cell span={4} tone="mist" className="relative flex min-h-75 flex-col justify-between overflow-hidden p-5">
                <div className="flex justify-between font-mono text-2xs tracking-label">
                    <span>FIG.00 / PORTRAIT</span>
                    <span className="text-fg-muted">4:5</span>
                </div>
                {site.portraitUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- any URL the admin enters; next/image needs each host whitelisted
                    <img src={site.portraitUrl} alt={site.fullName} className="absolute inset-0 size-full object-cover" />
                ) : (
                    <>
                        <Parallax distance={90} className="absolute inset-0 flex items-center justify-center">
                            <span
                                aria-hidden="true"
                                className="font-display text-[150px] font-extrabold tracking-display text-fg/10"
                            >
                                {site.initials}
                            </span>
                        </Parallax>
                        <span className="relative self-start bg-ink px-3 py-2 font-mono text-2xs tracking-label text-paper">
                            [ADD HIGH-RES HEADSHOT]
                        </span>
                    </>
                )}
            </Cell>

            {/* Experience */}
            <Cell span={4} tone="accent" className="relative flex min-h-74.75 flex-col justify-between p-6">
                <div className="flex justify-between font-mono text-2xs tracking-label">
                    <span>EXPERIENCE</span>
                    <span>{site.experienceRange}</span>
                </div>
                <div>
                    <Parallax
                        distance={-60}
                        className="font-display text-[120px] leading-[0.8] font-extrabold tracking-[-0.035em]"
                    >
                        <span className="inline-flex items-baseline gap-1.5">
                            <CountUp value={site.experienceYears} duration={1.6} delay={0.3} />
                            <span className="text-[64px]">+</span>
                        </span>
                    </Parallax>
                    <div className="mt-3 font-bold">{site.experienceCaption}</div>
                </div>
            </Cell>

            {/* Stats: a number like "05" counts up (its digits set the padding); text like "PhD" shows as is */}
            {heroStats.map((stat, index) => (
                <Cell key={stat.id} span={3} className="relative p-6">
                    {index === heroStats.length - 1 && <Tick className="-right-1.5 -bottom-1.5" />}
                    <div className={statLabel}>{stat.label}</div>
                    <Parallax distance={-30} className={statValue}>
                        {/^\d+$/.test(stat.value) ? (
                            <CountUp value={Number(stat.value)} pad={stat.value.length} delay={0.4} />
                        ) : (
                            stat.value
                        )}
                    </Parallax>
                    <div className={statCaption}>{stat.caption}</div>
                </Cell>
            ))}
        </Grid>
    );
}
