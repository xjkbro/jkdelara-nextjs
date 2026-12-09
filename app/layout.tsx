import "../styles/globals.css";
import "../styles/custom.css";
import ClientPageWrapper from "@/components/ClientPageWrapper";

import { meta, viewport as siteViewport } from "@/constants/meta";
import FramerBG from "@/components/FramerBG";
import Script from "next/script";

// Self-hosted Umami. Production builds only, so local dev doesn't count visits.
const UMAMI_URL = process.env.NEXT_PUBLIC_UMAMI_URL ?? "https://analytics.jkdelara.com";
const UMAMI_WEBSITE_ID =
	process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "f47e7022-12d0-406c-8d3f-80bc05c2193f";
const TRACK = process.env.NODE_ENV === "production";
export const viewport = siteViewport;

export const metadata = {
	...meta,
	title: {
		default: "JKDELARA",
		template: "%s | Jason-Kyle De Lara",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className=" antialiased scroll-smooth">
			{/* <Script
                id="Adsense-id"
                async
                // strategy="beforeInteractive"
                src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.GOOGLE_ADS_KEY}`}
            /> */}
			<ClientPageWrapper>
				<main>
					{children}
					<FramerBG />
				</main>
			</ClientPageWrapper>
			{TRACK && (
				<Script
					src={`${UMAMI_URL}/script.js`}
					data-website-id={UMAMI_WEBSITE_ID}
					strategy="afterInteractive"
				/>
			)}
		</html>
	);
}
