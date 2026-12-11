/**
 * Client for jkdelara-api, the shared content API behind jkdelara.com and
 * jsondelara.com. Responses are cached and refreshed every minute, so content
 * edited in the CMS shows up here without a rebuild. API_URL includes the
 * version: https://api.jkdelara.com/v1.
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.jkdelara.com/v1").replace(
    /\/+$/,
    ""
);

export interface NoteSummary {
    slug: string;
    title: string;
    description: string;
    /** ISO 8601 */
    date: string;
    image: string | null;
    categories?: string[];
}

export interface Note extends NoteSummary {
    html: string;
    markdown: string;
    /** Reserved: recipe nutrition facts, not in any note's frontmatter yet. */
    nutrition?: Record<string, string | number>;
}

export interface ProjectSummary {
    slug: string;
    title: string;
    description: string;
    date: string;
    image: string | null;
    technologies?: string[];
    github?: string;
    live?: string;
    hosting?: string;
    video?: string;
    feature?: boolean;
    archived?: boolean;
}

export interface Project extends ProjectSummary {
    html: string;
    markdown: string;
}

export interface Category {
    slug: string;
    name: string;
    description: string;
    /** Published notes in the category */
    count: number;
}

export interface Experience {
    slug: string;
    title: string;
    organization: string;
    location: string | null;
    /** "YYYY-MM" or "YYYY" */
    start: string;
    /** null while ongoing */
    end: string | null;
    type: "work" | "internship" | "education";
    /** The short list shown on jkdelara.com */
    featured: boolean;
    summary: string;
    highlights: string[];
}

export interface Social {
    name: string;
    url: string;
}

export interface Art {
    id: number;
    /** Empty when the piece has no title */
    title: string;
    description: string | null;
    /** The full-size image URL */
    image: string;
    /** When it was added, ISO 8601 */
    date: string;
}

export interface Profile {
    name: string;
    headline: string;
    /** A sentence or two, for intros and meta descriptions */
    short_bio: string;
    location: string | null;
    photo: string | null;
    /** The newest ongoing job in experience; null between jobs */
    current_role: {
        title: string;
        organization: string;
        location: string | null;
        start: string;
    } | null;
    /** The long bio, rendered */
    bio_html: string;
    bio_markdown: string;
}

/** Always the newest resume revision uploaded in the CMS. */
export const RESUME_URL = `${API_URL}/resume`;

async function request<T>(path: string): Promise<T> {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
    return res.json();
}

/** Like request, but resolves to null on a 404 so pages can call notFound(). */
async function find<T>(path: string): Promise<T | null> {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
    return res.json();
}

const query = (params: Record<string, string | number | boolean | undefined>) => {
    const entries = Object.entries(params).filter(([, v]) => v !== undefined);
    return entries.length
        ? "?" + new URLSearchParams(entries.map(([k, v]) => [k, String(v)])).toString()
        : "";
};

export const api = {
    notes: (opts: { category?: string; limit?: number } = {}) =>
        request<NoteSummary[]>(`/notes${query(opts)}`),
    note: (slug: string) => find<Note>(`/notes/${encodeURIComponent(slug)}`),
    categories: () => request<Category[]>("/categories"),
    projects: (opts: { featured?: boolean; archived?: boolean; limit?: number } = {}) =>
        request<ProjectSummary[]>(`/projects${query(opts)}`),
    project: (slug: string) => find<Project>(`/projects/${encodeURIComponent(slug)}`),
    experience: (opts: { type?: Experience["type"]; featured?: boolean } = {}) =>
        request<Experience[]>(`/experience${query(opts)}`),
    socials: () => request<Social[]>("/socials"),
    arts: () => request<Art[]>("/arts"),
    /** Null until the profile is filled in in the CMS. */
    profile: () => find<Profile>("/profile"),
};
