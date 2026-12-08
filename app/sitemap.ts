import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Only pages canonical to this site. Notes and projects are canonical to
// jkdelara.com, so they belong in that site's sitemap instead.
export default function sitemap(): MetadataRoute.Sitemap {
    return ["/", "/story", "/arts", "/contact"].map((path) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
        lastModified: new Date(),
    }));
}
