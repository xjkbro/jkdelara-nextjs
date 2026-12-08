/**
 * This site (jsondelara.com) mirrors the notes and projects published on
 * jkdelara.com (the Astro site). jkdelara.com is the original, so mirrored
 * pages point their canonical URL there; pages unique to this site point to
 * themselves.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jsondelara.com";
export const PRIMARY_SITE_URL = "https://jkdelara.com";

/**
 * Canonical URL on jkdelara.com for a mirrored path. The Astro build serves
 * every page as a directory, and nginx redirects `/note/x` to `/note/x/`, so
 * the trailing-slash form is the one that loads without a redirect.
 */
export function primaryUrl(path: string): string {
	const withSlash = path.endsWith("/") ? path : `${path}/`;
	return `${PRIMARY_SITE_URL}${withSlash}`;
}
