import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionCaption, SectionHeading, SectionIndex } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { getContent } from "@/lib/content";

/** `**text**` becomes bold; everything else is plain text. */
function withBold(text: string) {
    return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

export async function About() {
    const { site, sections, aboutFacts } = await getContent();
    const heading = sections.about;
    // Paragraphs are separated by a blank line; the first reads strongest.
    const paragraphs = site.aboutBody.split(/\n\s*\n/).filter((p) => p.trim());

    return (
        <Grid id="about" className="cv-auto border-b border-line">
            <SectionIndex>{heading.index}</SectionIndex>
            <SectionCaption>{heading.caption}</SectionCaption>

            <Cell span={7} className="flex flex-col gap-5 p-6 md:p-12">
                <SectionHeading>{heading.title}</SectionHeading>
                {paragraphs.map((paragraph, index) => (
                    <p key={index} className={cn("text-[17px] leading-[1.7]", index > 0 && "text-fg-soft")}>
                        {withBold(paragraph.trim())}
                    </p>
                ))}
            </Cell>

            <Cell span={5} tone="line" className="grid auto-rows-fr gap-px">
                {aboutFacts.map((fact) => {
                    const isInk = fact.tone === "ink";
                    return (
                        <div
                            key={fact.id}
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
