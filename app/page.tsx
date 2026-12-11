// "use client"
import DisplayQuote from "@/components/DisplayQuote";

import { meta } from "@/constants/meta";
import Terminal from "@/components/Terminal";
import IntroBlock from "@/components/IntroBlock";
import AboutBlock from "@/components/AboutBlock";
import RecentPostBlock from "@/components/RecentPostBlock";
import ServiceBlock from "@/components/ServiceBlock";
import WhereBlock from "@/components/WhereBlock";
import FeaturedProjectsBlock from "@/components/FeaturedProjectsBlock";
import SkillBlock from "@/components/SkillBlock";
import CallToAction from "@/components/CallToAction";
import { api, type Profile } from "@/lib/api";
import type { Metadata } from "next";
import { randomQuote } from "@/constants/quotes";

export async function generateMetadata(): Promise<Metadata> {
    const profile = await api.profile();
    const description = profile ? describe(profile) : meta.description;

    return {
        ...meta,
        title: "Home",
        description,
        alternates: { canonical: "/" },
        openGraph: { ...meta.openGraph, description: description ?? undefined },
        twitter: { ...meta.twitter, description: description ?? undefined },
    };
}

function describe(profile: Profile) {
    return profile.location
        ? `${profile.short_bio} Based in ${profile.location}.`
        : profile.short_bio;
}

export default async function Home() {
    const { quote, quotee } = randomQuote();
    const [projects, profile] = await Promise.all([
        api.projects({ featured: true, limit: 3 }),
        api.profile(),
    ]);
    return (
        <div className="">
            <IntroBlock name={profile?.name} />
            {profile && <AboutBlock profile={profile} />}
            <DisplayQuote quote={quote} quotee={quotee} />
            {/* <div className="bg-red-500 -ml-[5%] -mr-[5%] md:-ml-[100%] md:-mr-[100%] overflow-hidden h-12">
                lkjalsd
            </div> */}

            {/* <Terminal /> */}
            {/* <div className="z-[5] flex flex-col items-center mx-auto md:justify-between py-12 px-8 lg:flex-row bg-sixth dark:bg-second -ml-[5%] -mr-[5%] md:-ml-[25%] md:-mr-[25%]">
                <TextToScreen />
            </div> */}
            <SkillBlock />
            <FeaturedProjectsBlock projects={projects} />
            {/* <ServiceBlock /> */}
            {/* <WhereBlock /> */}
            {/* <RecentPostBlock notes={notes} /> */}
            <CallToAction />
        </div>
    );
}
function AnimatedBorderFixed({ children }) {
    return (
        <div className="flex items-center justify-center p-4 border-4 rounded-full border-eighth">
            {children}
        </div>
    );
}

function AnimatedBorder({ children }) {
    return (
        <div className="animate-border rounded-xl h-full bg-white from-teal-500 via-purple-500 to-pink-500 bg-[length:400%_400%] p-1 transition bg-gradient-to-r">
            <div className=" p-4 md:p-12 transition-all h-full w-full rounded-[11px] dark:bg-second bg-fifth">
                {children}
            </div>
        </div>
    );
}
