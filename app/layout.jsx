import "./globals.css";
import { Poppins, Jost } from "next/font/google";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import { Analytics } from "@vercel/analytics/react";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-poppins",
});

const jost = Jost({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-jost",
});

export const metadata = {
	metadataBase: new URL("https://atulraj.vercel.app"),
	title: "Atul Raj | Portfolio",
	description:
		"Atul Raj — Full-Stack Developer & AI/ML Engineer. Co-Founder at NexusForge, building 3D navigation web apps and intelligent automation systems.",
	author: "Atul Raj",
	siteUrl: "https://atulraj.vercel.app",
	applicationName: "Atul Raj Portfolio",
	keywords: [
		"Atul Raj",
		"Atul Raj Portfolio",
		"Atul Raj Developer",
		"NexusForge",
		"Asansol Engineering College",
		"Full Stack Developer",
		"AI ML Engineer",
	],
	openGraph: {
		type: "website",
		url: "https://atulraj.vercel.app",
		title: "Atul Raj | Portfolio",
		siteName: "Atul Raj | Portfolio",
		description:
			"Personal portfolio of Atul Raj — Full-Stack Developer & AI/ML Engineer.",
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Atul Raj Portfolio",
				width: 1200,
				height: 630,
			},
		],
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Atul Raj",
	url: "https://atulraj.vercel.app",
	jobTitle: "Full Stack & AI/ML Engineer",
	worksFor: [
		{ "@type": "Organization", name: "NexusForge", url: "https://nexusforgeagency.in" },
	],
	affiliation: {
		"@type": "CollegeOrUniversity",
		name: "Asansol Engineering College",
	},
	sameAs: [
		"https://github.com/rajatul07-aiml",
		"https://www.linkedin.com/in/atul-raj-515103430",
		"https://www.instagram.com/rajatul07/",
	],
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${poppins.variable} ${jost.variable}`}>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Analytics />
			</body>
		</html>
	);
}