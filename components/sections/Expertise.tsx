import { ExpertiseIcon } from "@/components/icons/ExpertiseIcon";
import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex, SectionTitle } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { getContent, type Tone } from "@/lib/content";
import { hoverIconTile, hoverMuted, iconPop } from "@/lib/styles";

/** Per-tone colours for the number, icon tile and body copy of a card. */
const toneStyles: Record<Tone, { number: string; icon: string; body: string }> = {
    ink: { number: "text-accent", icon: "bg-accent text-ink", body: "text-fog" },
    paper: { number: cn("text-fg-muted", hoverMuted), icon: cn("bg-mist", hoverIconTile), body: cn("text-fg-soft", hoverMuted) },
    accent: { number: "", icon: "bg-ink text-accent", body: "" },
};

export async function Expertise() {
    const { sections, expertise } = await getContent();
    const heading = sections.expertise;

    return (
        <Grid id="expertise" className="cv-auto border-b border-line">
            <SectionIndex>{heading.index}</SectionIndex>
            <SectionTitle caption={heading.caption}>{heading.title}</SectionTitle>

            {expertise.map((item, index) => {
                const styles = toneStyles[item.tone];
                return (
                    <Cell
                        key={item.id}
                        span={4}
                        tone={item.tone}
                        interactive={item.tone === "paper"}
                        tilt
                        className="flex min-h-70 flex-col gap-3.5 px-7 py-8"
                    >
                        <div className="flex justify-between">
                            <span className={cn("font-mono text-xs", styles.number)}>
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className={cn("flex size-12 items-center justify-center", iconPop, styles.icon)}>
                                <ExpertiseIcon name={item.icon} />
                            </span>
                        </div>
                        <h3 className="mt-auto font-display text-[26px] leading-[1.08] font-bold tracking-[-0.03em]">
                            {item.title}
                        </h3>
                        <p className={cn("text-[15px]", styles.body)}>{item.body}</p>
                    </Cell>
                );
            })}
        </Grid>
    );
}
