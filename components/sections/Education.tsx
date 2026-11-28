import { Cell } from "@/components/ui/Cell";
import { Grid } from "@/components/ui/Grid";
import { SectionIndex, SectionTitle } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { getContent, type Degree } from "@/lib/content";
import { hoverMuted } from "@/lib/styles";

const card = "flex min-h-75 flex-col gap-3 p-7";
const heading = "mt-auto font-display font-bold tracking-[-0.03em]";

function CurrentDegree({ degree }: { degree: Degree }) {
    return (
        <Cell as="article" span={3} tone="ink" tilt className={card}>
            <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-fog-muted">{degree.period}</span>
                <span className="bg-accent px-2 py-0.75 font-mono text-2xs text-ink">IN PROGRESS</span>
            </div>
            <h3 className={cn(heading, "text-[26px] leading-[1.05]")}>{degree.title}</h3>
            <div className="text-fog">{degree.school}</div>
            {degree.focus && <div className="font-mono text-2xs text-fog-muted">{degree.focus}</div>}
        </Cell>
    );
}

function CompletedDegree({ degree }: { degree: Degree }) {
    return (
        <Cell as="article" span={3} interactive tilt className={card}>
            <span className={cn("font-mono text-xs text-fg-muted", hoverMuted)}>{degree.period}</span>
            <h3 className={cn(heading, "text-2xl leading-[1.1]")}>{degree.title}</h3>
            <div className={cn("text-fg-soft", hoverMuted)}>{degree.school}</div>
            {degree.focus && <div className={cn("font-mono text-2xs text-fg-muted", hoverMuted)}>{degree.focus}</div>}
        </Cell>
    );
}

export async function Education() {
    const { sections, education } = await getContent();
    const heading = sections.education;

    return (
        <Grid id="education" className="cv-auto border-b border-line">
            <SectionIndex>{heading.index}</SectionIndex>
            <SectionTitle caption={heading.caption}>{heading.title}</SectionTitle>

            {education.map((degree) =>
                degree.inProgress ? (
                    <CurrentDegree key={degree.id} degree={degree} />
                ) : (
                    <CompletedDegree key={degree.id} degree={degree} />
                ),
            )}
        </Grid>
    );
}
