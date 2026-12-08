import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NutritionLabel from "@/components/NutritionLabel/NutritionLabel";
import Views from "@/components/Views";
import { api } from "@/lib/api";
import { categoryInfo } from "@/constants/noteCategories";
import { primaryUrl } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const note = await api.note(params.slug);
    if (!note) return {};
    return {
        alternates: { canonical: primaryUrl(`/note/${params.slug}`) },
        title: note.title,
        description: note.description,
        twitter: {
            card: "summary_large_image",
            title: note.title,
            description: note.description,
            creator: "@json_delara",
            creatorId: "1640890839705718784",
            images: note.image ? [note.image] : [],
        },
    };
}

export default async function Note({ params }: { params: { slug: string } }) {
    const note = await api.note(params.slug);
    if (!note) notFound();

    const author = {
        "@type": "Person",
        name: "Jason-Kyle De Lara",
        url: "https://jkdelara.com",
    };
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        author,
        creator: author,
        headline: note.title,
        image: note.image ?? undefined,
        url: primaryUrl(`/note/${note.slug}`),
        description: note.description,
        datePublished: note.date,
        inLanguage: "en-US",
    };

    return (
        <>
            <article className="mx-auto prose dark:prose-invert w-[90vw] md:w-2/3">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {note.image && (
                    <Image src={note.image} width={700} height={400} priority alt={note.title} />
                )}
                <h1>{note.title}</h1>
                <div className="flex gap-2 mb-2">
                    {note.categories?.map((cat) => (
                        <Link
                            className="rounded-full !no-underline bg-eighth py-2 px-4 text-white hover:bg-seventh"
                            key={cat}
                            href={"/notes/" + cat}
                        >
                            {categoryInfo(cat).name.singular}
                        </Link>
                    ))}
                </div>
                <div className="flex justify-between mb-2 border-b">
                    <div>Published on {new Date(note.date).toDateString()}</div>
                    <Views path={`/note/${note.slug}`} />
                </div>
                <div
                    className="font-thin dangerousHTML"
                    dangerouslySetInnerHTML={{ __html: note.html }}
                />
            </article>
            {/* TODO: no note carries nutrition data yet; add it to a recipe's frontmatter in the API to show the label. */}
            {note.nutrition && (
                <aside>
                    <div className="flex justify-center lg:block xl:fixed lg:left-1/4 lg:top-1/2 lg:translate-y-[-50%] lg:translate-x-[-100%]">
                        <NutritionLabel {...note.nutrition} />
                    </div>
                </aside>
            )}
        </>
    );
}
