import { MarqueeRow } from "@/components/motion/MarqueeRow";
import { getContent } from "@/lib/content";

/** Two counter-moving skill tickers that react to scroll speed and direction. */
export async function SkillsMarquee() {
    const { skills } = await getContent();

    return (
        <div role="region" aria-label="Skills" className="border-b border-line">
            <MarqueeRow
                items={skills}
                baseVelocity={-2}
                className="bg-raised py-4.5 text-fg"
                markerClassName="border-ink bg-accent"
            />
            <MarqueeRow
                items={[...skills].reverse()}
                baseVelocity={2}
                decorative
                className="border-t border-line bg-ink py-4.5 text-paper"
                markerClassName="border-accent bg-accent"
            />
        </div>
    );
}
