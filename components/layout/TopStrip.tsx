import { getContent } from "@/lib/content";

export async function TopStrip() {
    const { site } = await getContent();

    return (
        <div className="bg-ink font-mono text-xs tracking-label text-paper">
            <div className="mx-auto box-content flex max-w-7xl flex-wrap justify-between gap-2 px-6 py-2.5">
                <span>
                    <span aria-hidden="true" className="mr-2.5 inline-block size-1.75 bg-accent" />
                    {site.roleLine}
                </span>
                <span className="text-fog-muted">{site.locationLine}</span>
            </div>
        </div>
    );
}
