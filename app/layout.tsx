import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Link from "next/link";
import { Clapperboard, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/theme-toggle";
import { DesktopSideNav, MobileSideNav } from "@/components/side-nav";
import TopNav from "@/components/top-nav";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Movie App",
	description: "Browse movies by genre and details",
};

async function fetchGenres(): Promise<{ id: string; name: string }[]> {
	try {
		const res = await fetch("https://api.themoviedb.org/3/genre/movie/list", {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return [];
		}

		const data = await res.json();
		return Array.isArray(data.genres) ? data.genres : [];
	} catch {
		return [];
	}
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const genres = await fetchGenres();

	return (
		<html
			lang="en"
			suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<script
					dangerouslySetInnerHTML={{
						__html: `
              (() => {
                const saved = localStorage.getItem("theme");
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                const theme = saved === "dark" || (!saved && prefersDark) ? "dark" : "light";
                document.documentElement.classList.toggle("dark", theme === "dark");
              })();
            `,
					}}
				/>
				<TopNav>
					<MobileSideNav genres={genres} />
				</TopNav>
				<main className="flex pt-16">
					<DesktopSideNav genres={genres} />
					<section className="p-4 flex-1 w-full min-w-0 overflow-hidden">{children}</section>
				</main>
			</body>
		</html>
	);
}
