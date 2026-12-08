"use client";
import { motion } from "framer-motion";
import Views from "@/components/Views";
import type { NoteSummary } from "@/lib/api";
import { categoryInfo } from "@/constants/noteCategories";

export default function SingleNote({ note, i }: { note: NoteSummary; i: number }) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                translateY: 50,
            }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{
                type: "spring",
                stiffness: 100,
                duration: 1,
                delay: 0.3 * i,
            }}
        >
            <div className="p-4 transition-all rounded-md h-fit md:min-h-[12rem] dark:bg-second shadow-xl hover:-translate-y-1 duration-200 bg-white hover:bg-fifth">
                <div className="md:mb-2">
                    <div className="mb-2 flex flex-wrap items-center gap-1">
                        {note.categories?.map((cat) => (
                            <span
                                key={cat}
                                className="z-10 px-2 py-1 text-sm rounded-full bg-eighth text-fifth"
                            >
                                {categoryInfo(cat).name.singular}
                            </span>
                        ))}
                        <Views
                            path={`/note/${note.slug}`}
                            className="ml-2 text-sm text-second dark:text-fourth"
                        />
                    </div>
                    <span className="block text-lg font-bold">{note.title}</span>
                </div>
                <p className="prose dark:prose-invert">
                    {note.description.length > 200
                        ? `${note.description.substring(0, 200)}...`
                        : note.description}
                </p>
            </div>
        </motion.article>
    );
}
