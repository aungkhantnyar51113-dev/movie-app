"use client";

import { useState } from "react";
import Link from "next/link";
import { Clapperboard, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/theme-toggle";

export default function TopNav({ children }: { children?: React.ReactNode }) {
	const [isSearchOpen, setIsSearchOpen] = useState(false);

	return (
		<header className="fixed top-0 right-0 left-0 z-50 p-4 border-b bg-background/95 backdrop-blur flex justify-between items-center h-16">
			<div className="flex items-center gap-2">
				{/* Mobile Nav Trigger will be passed or handled here */}
				{children}
				{!isSearchOpen && (
					<h1 className="font-bold text-xl sm:text-2xl flex gap-2 items-center truncate">
						<Link
							href="/"
							className="flex gap-2 items-center">
							<Clapperboard className="hidden sm:block" />
							<span>Movie App</span>
						</Link>
					</h1>
				)}
			</div>

			<div className="flex items-center gap-1">
				{/* Search Form */}
				<form
					action="/search"
					method="GET"
					className={`${
						isSearchOpen 
							? "flex absolute inset-0 bg-background z-50 p-4 items-center gap-2" 
							: "hidden md:flex items-center gap-1"
					}`}>
					{isSearchOpen && (
						<Button 
							type="button" 
							variant="ghost" 
							size="icon" 
							onClick={() => setIsSearchOpen(false)}
							className="md:hidden"
						>
							<X />
						</Button>
					)}
					<Input
						name="q"
						placeholder="Search movie..."
						className={`${isSearchOpen ? "flex-1" : "w-40 lg:w-64"}`}
						autoFocus={isSearchOpen}
					/>
					<Button type="submit" size={isSearchOpen ? "icon" : "default"}>
						<Search className="h-4 w-4" />
						{!isSearchOpen && <span className="hidden lg:inline ml-2">Search</span>}
					</Button>
				</form>

				{/* Mobile Search Toggle */}
				{!isSearchOpen && (
					<Button
						variant="ghost"
						size="icon"
						className="md:hidden"
						onClick={() => setIsSearchOpen(true)}>
						<Search />
					</Button>
				)}

				{!isSearchOpen && <ThemeToggle />}
			</div>
		</header>
	);
}
