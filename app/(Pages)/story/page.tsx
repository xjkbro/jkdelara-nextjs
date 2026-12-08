import StoryScroller from "./StoryScroller";
import { api } from "@/lib/api";

export const metadata = { title: "Story", alternates: { canonical: "/story" } };

export default async function Story() {
    // Newest first, as the API returns them.
    const stories = await api.experience();
    return <StoryScroller stories={stories} />;
}
