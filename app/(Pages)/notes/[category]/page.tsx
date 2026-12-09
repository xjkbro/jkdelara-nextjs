import Link from "next/link";
import { notFound } from "next/navigation";
import NoteHeading from "../NoteHeading";
import NoteNav from "../NoteNav";
import SingleNote from "../singleNote";
import { api, type Category as CategoryData } from "@/lib/api";
import { categoryInfo, type NoteCategory } from "@/constants/noteCategories";
import { primaryUrl } from "@/lib/seo";

/** The category's name and description from the CMS, or the built-in ones. */
function describe(slug: string, categories: CategoryData[]): NoteCategory {
    const found = categories.find((c) => c.slug === slug);
    if (!found?.name) return categoryInfo(slug);
    return {
        id: slug,
        name: { singular: found.name, plural: found.name },
        description: found.description || categoryInfo(slug).description,
    };
}

export async function generateMetadata({ params }: { params: { category: string } }) {
    const categories = await api.categories().catch(() => []);
    return {
        title: describe(params.category, categories).name.singular,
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
            <NoteHeading category={describe(params.category, categories)} />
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
