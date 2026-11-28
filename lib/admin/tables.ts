/**
 * Which tables the admin can edit and which fields each form shows.
 * The admin pages and server actions are generic and read everything from here,
 * so adding a column means adding one line below (plus the Prisma migration).
 */

export type FieldType =
    | "text"
    | "textarea"
    | "number"
    | "checkbox"
    | "select"
    | "relation"
    | "email"
    | "url"
    | "slug"
    | "password"
    | "tags"
    | "pairs"
    | "blocks";

export type Field = {
    name: string;
    label: string;
    type: FieldType;
    optional?: boolean;
    hint?: string;
    /** select: allowed values */
    options?: readonly string[];
    /** Long forms (Site text) group their fields under these headings. */
    group?: string;
    /** relation: the table the id points to, and which of its columns to show */
    relation?: { table: string; labelField: string };
};

export type Table = {
    label: string;
    description: string;
    group: string;
    fields: Field[];
    /** Columns shown in the list view. */
    columns: string[];
    /** One row only (id = 1): the list page opens its form directly. */
    single?: boolean;
    /** Rows are tied to code (section keys): edit only, no add or delete. */
    fixed?: boolean;
    idField?: "id" | "key";
    idKind?: "int" | "string";
    /** False for tables without an `order` column. */
    ordered?: boolean;
};

const tone = ["paper", "ink", "accent"] as const;
const order: Field = { name: "order", label: "Order", type: "number", hint: "Lower numbers show first." };

export const tables = {
    site: {
        description: "Text that appears once: name, hero, about, contact and search engine details.",
        label: "Site text",
        group: "Content",
        single: true,
        ordered: false,
        columns: ["fullName"],
        fields: [
            { group: "Identity", name: "fullName", label: "Full name", type: "text" },
            { group: "Identity", name: "shortName", label: "Short name", type: "text", hint: "Shown in the header and admin." },
            { group: "Identity", name: "initials", label: "Initials", type: "text", hint: "The square logo." },
            { group: "Identity", name: "wordmark", label: "Footer wordmark", type: "text" },
            { group: "Identity", name: "portraitUrl", label: "Portrait image URL", type: "url", optional: true, hint: "Empty shows the placeholder." },
            { group: "Identity", name: "footerTagline", label: "Footer tagline", type: "text" },
            { group: "Contact details", name: "email", label: "Email", type: "email", optional: true },
            { group: "Contact details", name: "linkedinUrl", label: "LinkedIn URL", type: "url" },
            { group: "Contact details", name: "roleLine", label: "Top strip: role", type: "text" },
            { group: "Contact details", name: "locationLine", label: "Top strip: location", type: "text" },
            { group: "Contact details", name: "contactLead", label: "Contact headline", type: "text" },
            { group: "Contact details", name: "contactHighlight", label: "Highlighted words", type: "text" },
            { group: "Hero", name: "heroEyebrow", label: "Small top line", type: "text" },
            { group: "Hero", name: "heroButton", label: "Button label", type: "text" },
            { group: "Hero", name: "heroLine1", label: "Headline line 1", type: "text" },
            { group: "Hero", name: "heroLine2", label: "Headline line 2", type: "text" },
            { group: "Hero", name: "heroHighlight", label: "Highlighted words", type: "text" },
            { group: "Hero", name: "experienceYears", label: "Years of experience", type: "number" },
            { group: "Hero", name: "experienceRange", label: "Experience range", type: "text" },
            { group: "Hero", name: "experienceCaption", label: "Experience caption", type: "text" },
            { group: "Hero", name: "heroIntro", label: "Intro paragraph", type: "textarea" },
            { group: "About", name: "aboutBody", label: "About text", type: "textarea", hint: "Blank line = new paragraph. **text** = bold." },
            { group: "Career", name: "careerStart", label: "Timeline start", type: "text" },
            { group: "Career", name: "careerEnd", label: "Timeline end", type: "text" },
            { group: "Career", name: "careerSummary", label: "Timeline summary", type: "text" },
            { group: "Research", name: "quoteText", label: "Quote", type: "textarea" },
            { group: "Research", name: "quoteAuthor", label: "Quote author", type: "text" },
            { group: "Search engines", name: "seoTitle", label: "Browser tab title", type: "text" },
            { group: "Search engines", name: "seoDescription", label: "Description", type: "textarea", hint: "Shown under the title in search results." },
        ],
    },
    sectionHeading: {
        description: "The index label, title and caption at the top of each section.",
        label: "Section headings",
        group: "Content",
        fixed: true,
        ordered: false,
        idField: "key",
        idKind: "string",
        columns: ["key", "index", "title"],
        fields: [
            { name: "index", label: "Index label (also the menu label)", type: "text" },
            { name: "title", label: "Title", type: "text", optional: true },
            { name: "caption", label: "Caption", type: "text", optional: true },
        ],
    },
    heroStat: {
        description: "The numbered stat boxes under the hero.",
        label: "Hero stats",
        group: "Hero",
        columns: ["order", "label", "value"],
        fields: [
            order,
            { name: "label", label: "Label", type: "text" },
            { name: "value", label: "Value", type: "text", hint: "A number like 05 counts up; text like PhD shows as is." },
            { name: "caption", label: "Caption", type: "text" },
        ],
    },
    skill: {
        description: "Skills in the scrolling ticker under the hero.",
        label: "Skills (marquee)",
        group: "Hero",
        columns: ["order", "name"],
        fields: [order, { name: "name", label: "Skill", type: "text" }],
    },
    aboutFact: {
        description: "The fact boxes beside the About text.",
        label: "About facts",
        group: "About",
        columns: ["order", "label", "value"],
        fields: [
            order,
            { name: "label", label: "Label", type: "text" },
            { name: "value", label: "Value", type: "text" },
            { name: "tone", label: "Colour", type: "select", options: tone },
        ],
    },
    expertise: {
        description: "The six cards in the Expertise section.",
        label: "Expertise cards",
        group: "Expertise",
        columns: ["order", "title", "tone"],
        fields: [
            order,
            { name: "title", label: "Title", type: "text" },
            { name: "body", label: "Text", type: "textarea" },
            { name: "icon", label: "Icon", type: "select", options: ["model", "trend", "institution", "chart", "exchange", "search"] },
            { name: "tone", label: "Colour", type: "select", options: tone },
        ],
    },
    timelineSegment: {
        description: "Segments of the career bar; months set each width.",
        label: "Career timeline bar",
        group: "Career",
        columns: ["order", "label", "months"],
        fields: [
            order,
            { name: "label", label: "Label", type: "text" },
            { name: "months", label: "Months in role (sets the width)", type: "number" },
            { name: "color", label: "Colour", type: "select", options: ["sage", "sageLight", "paper", "white"] },
        ],
    },
    employer: {
        description: "Employer columns in the Career section.",
        label: "Employers",
        group: "Career",
        columns: ["order", "short", "name"],
        fields: [
            order,
            { name: "short", label: "Short name (logo)", type: "text" },
            { name: "name", label: "Full name", type: "text" },
            { name: "meta", label: "Details line", type: "text" },
            { name: "duration", label: "Duration (under the timeline)", type: "text" },
            { name: "months", label: "Total months (sets the width)", type: "number" },
            { name: "tone", label: "Logo colour", type: "select", options: ["ink", "mist"] },
            { name: "skills", label: "Skills line", type: "text" },
        ],
    },
    role: {
        description: "Job titles listed under each employer.",
        label: "Roles",
        group: "Career",
        columns: ["employerId", "order", "title", "current"],
        fields: [
            { name: "employerId", label: "Employer", type: "relation", relation: { table: "employer", labelField: "short" } },
            order,
            { name: "title", label: "Title", type: "text" },
            { name: "period", label: "Period", type: "text" },
            { name: "current", label: "Current role", type: "checkbox" },
        ],
    },
    degree: {
        description: "Degree cards in the Education section.",
        label: "Education",
        group: "Education",
        columns: ["order", "title", "period"],
        fields: [
            order,
            { name: "period", label: "Period", type: "text" },
            { name: "title", label: "Degree", type: "text" },
            { name: "school", label: "School", type: "text" },
            { name: "focus", label: "Focus", type: "text", optional: true },
            { name: "inProgress", label: "In progress", type: "checkbox" },
        ],
    },
    contactFact: {
        description: "The facts row in the contact footer.",
        label: "Contact facts",
        group: "Contact",
        columns: ["order", "label", "value"],
        fields: [order, { name: "label", label: "Label", type: "text" }, { name: "value", label: "Value", type: "text" }],
    },
    article: {
        description: "Research items and blog posts, with their detail pages.",
        label: "Research & blog",
        group: "Articles",
        idKind: "string",
        columns: ["kind", "order", "title", "published"],
        fields: [
            { name: "kind", label: "Type", type: "select", options: ["research", "blog"] },
            { name: "slug", label: "URL name", type: "slug", hint: "Lowercase letters, numbers and dashes, e.g. my-first-post." },
            order,
            { name: "published", label: "Published", type: "checkbox" },
            { name: "meta", label: "Small label above the title", type: "text" },
            { name: "title", label: "Title", type: "text" },
            { name: "excerpt", label: "Summary", type: "textarea" },
            { name: "details", label: "Key facts", type: "pairs" },
            { name: "tags", label: "Tags", type: "tags", hint: "Separate with commas." },
            { name: "body", label: "Body", type: "blocks" },
        ],
    },
    user: {
        description: "People who can log in to this admin panel.",
        label: "Admin users",
        group: "Settings",
        ordered: false,
        columns: ["name", "email"],
        fields: [
            { name: "name", label: "Name", type: "text" },
            { name: "email", label: "Email", type: "email" },
            { name: "password", label: "Password", type: "password", hint: "At least 8 characters. Leave empty to keep the current one." },
        ],
    },
} satisfies Record<string, Table>;

export type TableKey = keyof typeof tables;

export function getTable(key: string): (Table & { key: TableKey }) | null {
    return Object.hasOwn(tables, key) ? { key: key as TableKey, ...(tables[key as TableKey] as Table) } : null;
}
