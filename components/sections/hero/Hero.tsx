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
import { heroStats, LINKEDIN_URL } from "@/lib/content";

const statLabel = "font-mono text-2xs tracking-label text-fg-muted";
const statValue = "mt-3 font-display text-[56px] leading-none font-bold tracking-[-0.04em]";
const statCaption = "text-sm text-fg-muted";

export function Hero() {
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
                    00/ SHYAMAL CHANDRA NATH TALUKDER — ECONOMIST
                </div>

                <RevealGroup stagger={0.12} delay={0.2} className="relative z-10 flex flex-col gap-6">
                    <HeroHeadline />
                    <Reveal as="p" className="max-w-145 text-lg text-fog">
                        Economic and econometric modeling, data analysis and macroeconomic research — applied to trade,
                        investment and public-policy reform in Bangladesh.
                    </Reveal>
                    <Reveal className="flex flex-wrap gap-3">
                        <Magnetic>
                            <ButtonLink href="#career" icon={ArrowRight}>
                                See the career path
                            </ButtonLink>
                        </Magnetic>
                        <Magnetic>
                            <ButtonLink
                                href={LINKEDIN_URL}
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
                <Parallax distance={90} className="absolute inset-0 flex items-center justify-center">
                    <span
                        aria-hidden="true"
                        className="font-display text-[150px] font-extrabold tracking-display text-fg/10"
                    >
                        SCT
                    </span>
                </Parallax>
                <span className="relative self-start bg-ink px-3 py-2 font-mono text-2xs tracking-label text-paper">
                    [ADD HIGH-RES HEADSHOT]
                </span>
            </Cell>

            {/* Experience */}
            <Cell span={4} tone="accent" className="relative flex min-h-74.75 flex-col justify-between p-6">
                <div className="flex justify-between font-mono text-2xs tracking-label">
                    <span>EXPERIENCE</span>
                    <span>NOV 2004 → NOW</span>
                </div>
                <div>
                    <Parallax
                        distance={-60}
                        className="font-display text-[120px] leading-[0.8] font-extrabold tracking-[-0.035em]"
                    >
                        <span className="inline-flex items-baseline gap-1.5">
                            <CountUp value={22} duration={1.6} delay={0.3} />
                            <span className="text-[64px]">+</span>
                        </span>
                    </Parallax>
                    <div className="mt-3 font-bold">years in economic policy, trade &amp; investment</div>
                </div>
            </Cell>

            {/* Stats */}
            {heroStats.map((stat) => (
                <Cell key={stat.label} span={3} className="relative p-6">
                    <div className={statLabel}>{stat.label}</div>
                    <Parallax distance={-30} className={statValue}>
                        <CountUp value={stat.value} pad={stat.pad} delay={0.4} />
                    </Parallax>
                    <div className={statCaption}>{stat.caption}</div>
                </Cell>
            ))}
            <Cell span={3} className="relative p-6">
                <Tick className="-right-1.5 -bottom-1.5" />
                <div className={statLabel}>DOCTORATE</div>
                <Parallax distance={-30} className={statValue}>
                    PhD
                </Parallax>
                <div className={statCaption}>Economics · in progress, 2025–28</div>
            </Cell>
        </Grid>
    );
}
