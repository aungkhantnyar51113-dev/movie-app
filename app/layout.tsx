import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Link from "next/link";
import { Clapperboard, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/theme-toggle";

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
				<header className="fixed top-0 right-0 left-0 z-50 p-4 border-b bg-background/95 backdrop-blur flex justify-between">
					<h1 className="font-bold text-2xl flex gap-2 items-center">
						<Link
							href="/"
							className="flex gap-2 items-center">
							<Clapperboard />
							Movie App
						</Link>
					</h1>
					<form
						action="/search"
						method="GET"
						className="flex gap-1 items-center">
						<Input
							name="q"
							placeholder="Search movie..."
						/>
						<Button type="submit">
							<Search />
						</Button>
						<ThemeToggle />
					</form>
				</header>
				<main className="flex pt-20">
					<nav className="w-70 p-4 border-r flex flex-col gap-2 sticky top-20 h-[calc(100vh-5rem)] overflow-auto">
						<Button
							variant="outline"
							asChild>
							<Link
								href="/"
								className="flex justify-start">
								<Play />
								All Genre
							</Link>
						</Button>
						{genres.map(genre => {
							return (
								<Button
									key={genre.id}
									variant="outline"
									className="w-full"
									asChild>
									<Link
										href={`/genre/${genre.name}/${genre.id}`}
										className="flex justify-start">
										<Play />
										{genre.name}
									</Link>
								</Button>
							);
						})}
					</nav>
					<section className="p-4 flex-1">{children}</section>
				</main>
			</body>
		</html>
	);
}
