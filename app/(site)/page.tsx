/**
 * Home — single-page profile for Shyamal Chandra Nath Talukder.
 * Sections are server components; only the animated pieces opt into the client.
 */
import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Career } from "@/components/sections/career/Career";
import { Education } from "@/components/sections/Education";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/hero/Hero";
import { Research } from "@/components/sections/Research";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";

export default function HomePage() {
    return (
        <PageShell>
            <Hero />
            <SkillsMarquee />
            <About />
            <Expertise />
            <Career />
            <Education />
            <Research />
            <Blog />
        </PageShell>
    );
}
