import {
    ArrowLeftRight,
    ChartColumnBig,
    ChartScatter,
    Landmark,
    SearchCheck,
    TrendingUp,
    type LucideIcon,
} from "lucide-react";

import type { ExpertiseIcon as IconName } from "@/lib/content";

const icons: Record<IconName, LucideIcon> = {
    model: ChartScatter,
    trend: TrendingUp,
    institution: Landmark,
    chart: ChartColumnBig,
    exchange: ArrowLeftRight,
    search: SearchCheck,
};

export function ExpertiseIcon({ name }: { name: IconName }) {
    const Icon = icons[name];
    return <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />;
}
