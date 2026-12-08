import SingleProject from "./project";
import { api } from "@/lib/api";
import { primaryUrl } from "@/lib/seo";

export const metadata = { title: "Projects", alternates: { canonical: primaryUrl("/projects") } };

export default async function Projects() {
    // Newest first, as the API returns them.
    const projects = await api.projects();
    return (
        <div className="w-[90vw] md:w-2/3 mx-auto">
            <div className="mb-8 pb-16 px-6 mx-auto max-w-screen-xl ">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-3">
                    {projects.map((project, i) => (
                        <SingleProject key={project.slug} project={project} i={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
