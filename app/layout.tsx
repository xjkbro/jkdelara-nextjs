import "../styles/globals.css";
import "../styles/custom.css";
import ClientPageWrapper from "@/components/ClientPageWrapper";

import { meta, viewport as siteViewport } from "@/constants/meta";
import FramerBG from "@/components/FramerBG";
import Script from "next/script";

// Self-hosted Umami; tracking is off when no website ID is set (e.g. local dev).
const UMAMI_URL = process.env.NEXT_PUBLIC_UMAMI_URL ?? "https://analytics.jkdelara.com";
const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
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
			{UMAMI_WEBSITE_ID && (
				<Script
					src={`${UMAMI_URL}/script.js`}
					data-website-id={UMAMI_WEBSITE_ID}
					strategy="afterInteractive"
				/>
			)}
		</html>
	);
}
