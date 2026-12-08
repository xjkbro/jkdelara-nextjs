import Link from "next/link";
import NoteHeading from "./NoteHeading";
import NoteNav from "./NoteNav";
import SingleNote from "./singleNote";
import { api } from "@/lib/api";
import { primaryUrl } from "@/lib/seo";

export const metadata = { title: "Notes", alternates: { canonical: primaryUrl("/notes") } };

export default async function Notes() {
    const [notes, categories] = await Promise.all([api.notes(), api.categories()]);
    return (
        <div className="w-[90vw] md:w-2/3 mx-auto">
            <NoteHeading category={null} />
            <NoteNav categories={categories} results={notes.length} />
            <div className="grid gap-4 md:grid-cols-2 mt-4 min-h-[20vh]">
                {notes.map((note, i) => (
                    <Link key={note.slug} href={"/note/" + note.slug}>
                        <SingleNote note={note} i={i} />
                    </Link>
                ))}
            </div>
        </div>
    );
}
