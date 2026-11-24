import { headingId, type ArticleBlock } from "@/lib/articles";

/** Renders an article's content blocks with the site's typography. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
    return (
        <div className="flex max-w-170 flex-col gap-6">
            {blocks.map((block, index) => {
                switch (block.type) {
                    case "h2":
                        return (
                            <h2
                                key={index}
                                id={headingId(block.text)}
                                className="mt-6 scroll-mt-8 font-display text-[30px] leading-[1.1] font-bold tracking-[-0.03em] first:mt-0"
                            >
                                {block.text}
                            </h2>
                        );
                    case "p":
                        return (
                            <p key={index} className="text-[17px] leading-[1.7] text-fg-soft">
                                {block.text}
                            </p>
                        );
                    case "list":
                        return (
                            <ul key={index} className="flex flex-col border-t border-line">
                                {block.items.map((item) => (
                                    <li key={item} className="flex gap-3.5 border-b border-line py-3.5 text-[17px]">
                                        <span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 border border-ink bg-accent" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        );
                    case "quote":
                        return (
                            <blockquote
                                key={index}
                                className="border-l-4 border-accent bg-ink px-7 py-6 font-display text-[24px] leading-[1.25] font-semibold tracking-[-0.02em] text-paper"
                            >
                                {block.text}
                            </blockquote>
                        );
                }
            })}
        </div>
    );
}
