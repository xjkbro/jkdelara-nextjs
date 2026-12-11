import Link from "next/link";
import { api, type Art } from "@/lib/api";
import ImageModal from "./imageModal";

export const metadata = {
    title: "Arts",
    alternates: { canonical: "/arts" },
};

export default async function Arts() {
    const arts = await getArts();

    return (
        <section className="w-[90vw] md:w-2/3 mx-auto">
            <div className="mb-4 ">
                <h1 className="font-bold text-[2rem]">Arts</h1>
                <p className="text-sm">
                    Featuring another passion of mine, Photography. While I
                    still am fairly new and don&apos;t have the best equipment,
                    you can{" "}
                    <Link
                        href="/contact"
                        className="hover:underline text-eighth"
                    >
                        contact
                    </Link>{" "}
                    me for any small inquiries.
                </p>
            </div>

            <div id="art-system" className="grid gap-4 md:grid-cols-4">
                {arts.map((art, i) => (
                    <article key={art.id} className="w-full h-full">
                        <ImageModal art={art} i={i} />
                    </article>
                ))}
            </div>
        </section>
    );
}

// The gallery is a nice-to-have: if the API is down, render it empty rather
// than failing the page or the build.
async function getArts(): Promise<Art[]> {
    try {
        return await api.arts();
    } catch {
        return [];
    }
}
