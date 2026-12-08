import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Views from "@/components/Views";
import { api } from "@/lib/api";
import { primaryUrl } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const project = await api.project(params.slug);
    if (!project) return {};
    return {
        alternates: { canonical: primaryUrl(`/projects/${params.slug}`) },
        title: project.title,
        description: project.description,
        twitter: {
            card: "summary_large_image",
            title: project.title,
            description: project.description,
            creator: "@json_delara",
            creatorId: "1640890839705718784",
            images: project.image ? [project.image] : [],
        },
    };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
    const project = await api.project(params.slug);
    if (!project) notFound();

    const links = [
        project.live && { name: "Live", href: project.live },
        project.github && { name: "GitHub", href: project.github },
    ].filter((link): link is { name: string; href: string } => Boolean(link));

    return (
        <article className="w-[90vw] md:w-2/3 mx-auto mb-12">
            {project.video ? (
                <video
                    src={project.video}
                    poster={project.image ?? undefined}
                    controls
                    className="object-contain object-top w-full md:h-[50vh] mb-4"
                />
            ) : (
                project.image && (
                    <Image
                        src={project.image}
                        width={800}
                        height={800}
                        className="object-contain object-top w-full md:h-[50vh] mb-4"
                        alt={project.title}
                    />
                )
            )}
            <div id="feature-image" className="mx-auto font-thin prose dark:prose-invert">
                <h1 className="">
                    {project.title}
                    <Views
                        path={`/projects/${project.slug}`}
                        className="text-sm align-middle ml-2 font-light dark:text-fourth text-third"
                    />
                </h1>
                <p className="lead">{project.description}</p>
                <ul className="flex flex-wrap gap-1 list-none pl-0">
                    {project.technologies?.map((tech) => (
                        <li
                            className="px-4 py-2 mr-1 text-sm font-semibold text-white rounded-full whitespace-nowrap dark:text-white bg-seventh"
                            key={tech}
                        >
                            {tech}
                        </li>
                    ))}
                </ul>
                <div dangerouslySetInnerHTML={{ __html: project.html }} />
                {project.hosting && (
                    <p>
                        <strong>Hosting:</strong> {project.hosting}
                    </p>
                )}
                {links.length > 0 && (
                    <>
                        <h2>Links</h2>
                        {links.map((link) => (
                            <Link className="mr-4" key={link.name} href={link.href}>
                                {link.name}
                            </Link>
                        ))}
                    </>
                )}
            </div>
        </article>
    );
}
