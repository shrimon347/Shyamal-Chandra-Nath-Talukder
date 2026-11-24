import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionCaption, SectionHeading, SectionIndex } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { aboutFacts } from "@/lib/content";

export function About() {
    return (
        <Grid id="about" className="cv-auto border-b border-line">
            <SectionIndex>01/ABOUT</SectionIndex>
            <SectionCaption>EVIDENCE → INSTITUTIONAL REFORM</SectionCaption>

            <Cell span={7} className="flex flex-col gap-5 p-6 md:p-12">
                <SectionHeading>Two decades turning economic evidence into institutional reform.</SectionHeading>
                <p className="text-[17px] leading-[1.7]">
                    Shyamal Chandra Nath Talukder is an economist based in Dhaka who works where economic analysis meets
                    policy delivery. He is Executive Director (Reforms &amp; Capacity Building) at the{" "}
                    <b>Infrastructure Investment Facilitation Company (IIFC)</b>, where he has served since 2018 as Joint
                    Director and Additional Director.
                </p>
                <p className="text-[17px] leading-[1.7] text-fg-soft">
                    Before IIFC he spent almost 14 years at the <b>Bangladesh Export Processing Zones Authority (BEPZA)</b>,
                    working on trade facilitation and monitoring business activity in the export processing zones. His
                    academic training spans economics, econometrics and international trade, and he is now pursuing a PhD in
                    Economics.
                </p>
            </Cell>

            <Cell span={5} tone="line" className="grid grid-rows-3 gap-px">
                {aboutFacts.map((fact) => {
                    const isInk = fact.tone === "ink";
                    return (
                        <div
                            key={fact.label}
                            className={cn("flex flex-col justify-center p-6", isInk ? "bg-ink text-paper" : "bg-canvas")}
                        >
                            <div
                                className={cn(
                                    "font-mono text-2xs tracking-label",
                                    isInk ? "text-accent" : "text-fg-muted",
                                )}
                            >
                                {fact.label}
                            </div>
                            <div className="font-display text-[26px] font-bold tracking-[-0.02em]">{fact.value}</div>
                        </div>
                    );
                })}
            </Cell>
        </Grid>
    );
}
