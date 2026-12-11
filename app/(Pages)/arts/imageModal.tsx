"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Art } from "@/lib/api";

const altText = (art: Art) =>
    "artbyjkd " + (art.title || art.description || "photograph");

export default function ImageModal({ art, i }: { art: Art; i: number }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-0 left-0 z-10 flex items-center justify-center w-full h-full bg-black/70"
                        onClick={() => setOpen(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={art.title || "Photograph"}
                    >
                        <motion.figure
                            initial={{ opacity: 0, translateY: 50 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: "spring", stiffness: 100, duration: 1 }}
                            className="flex flex-col items-center justify-center w-[90%] md:w-fit max-h-[95vh]"
                        >
                            <Image
                                src={art.image}
                                alt={altText(art)}
                                className="max-h-[85vh] w-auto object-contain"
                                width={1600}
                                height={1600}
                                quality={90}
                            />
                            {(art.title || art.description) && (
                                <figcaption className="mt-2 text-sm text-center text-white">
                                    {art.title && <span className="font-bold">{art.title}</span>}
                                    {art.title && art.description && " · "}
                                    {art.description}
                                </figcaption>
                            )}
                        </motion.figure>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.div
                initial={{ opacity: 0, translateY: 50 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    duration: 1,
                    delay: 0.1 * Math.min(i, 12),
                }}
                className="w-full h-full"
            >
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="block w-full h-full"
                    aria-label={`Open ${art.title || "photograph"}`}
                >
                    <Image
                        src={art.image}
                        priority={i < 8}
                        alt={altText(art)}
                        width={300}
                        height={300}
                        className="hover:cursor-pointer rounded-[11px] aspect-square object-cover w-full"
                    />
                </button>
            </motion.div>
        </>
    );
}
