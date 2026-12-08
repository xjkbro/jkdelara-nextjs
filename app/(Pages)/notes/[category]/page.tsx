import Link from "next/link";
import { notFound } from "next/navigation";
import NoteHeading from "../NoteHeading";
import NoteNav from "../NoteNav";
import SingleNote from "../singleNote";
import { api } from "@/lib/api";
import { categoryInfo } from "@/constants/noteCategories";
import { primaryUrl } from "@/lib/seo";

export function generateMetadata({ params }: { params: { category: string } }) {
    return {
        title: categoryInfo(params.category).name.singular,
        alternates: { canonical: primaryUrl(`/notes/${params.category}`) },
    };
}

export default async function Category({ params }: { params: { category: string } }) {
    const [notes, categories] = await Promise.all([
        api.notes({ category: params.category }),
        api.categories(),
    ]);
    if (notes.length === 0) notFound();

    return (
        <div className="w-[90vw] md:w-2/3 mx-auto">
            <NoteHeading category={categoryInfo(params.category)} />
            <NoteNav categories={categories} results={notes.length} />
            <div className="grid gap-2 md:grid-cols-2 h-j min-h-[20vh]">
                {notes.map((note, i) => (
                    <Link key={note.slug} href={"/note/" + note.slug}>
                        <SingleNote note={note} i={i} />
                    </Link>
                ))}
            </div>
        </div>
    );
}
