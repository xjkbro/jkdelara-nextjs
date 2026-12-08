"use client";
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import { numberWithCommas } from "@/lib/utils";

/**
 * Page views from Umami, through the API's /views endpoint. Counts are summed
 * across jkdelara.com and jsondelara.com, since both serve the same paths.
 * Renders nothing until a count arrives, or if analytics is unreachable.
 */
export default function Views({ path, className }: { path: string; className?: string }) {
    const [views, setViews] = useState<number | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        fetch(`${API_URL}/views?path=${encodeURIComponent(path)}`, { signal: controller.signal })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (typeof data?.views === "number") setViews(data.views);
            })
            .catch(() => {});
        return () => controller.abort();
    }, [path]);

    if (!views) return null;
    return (
        <span className={className}>
            {numberWithCommas(views)} {views === 1 ? "view" : "views"}
        </span>
    );
}
