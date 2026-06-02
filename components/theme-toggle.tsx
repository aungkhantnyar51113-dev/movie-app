"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
	const [theme, setTheme] = useState<"light" | "dark">("light");

	useEffect(() => {
		const root = document.documentElement;
		const saved = localStorage.getItem("theme");
		const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		const nextTheme = saved === "dark" || (!saved && prefersDark) ? "dark" : "light";

		root.classList.toggle("dark", nextTheme === "dark");
		setTheme(nextTheme);
	}, []);

	function toggleTheme() {
		const nextTheme = theme === "dark" ? "light" : "dark";
		document.documentElement.classList.toggle("dark", nextTheme === "dark");
		localStorage.setItem("theme", nextTheme);
		setTheme(nextTheme);
	}

	return (
		<Button
			type="button"
			variant="outline"
			size="icon"
			onClick={toggleTheme}
			aria-label="Toggle theme">
			{theme === "dark" ? <Sun /> : <Moon />}
		</Button>
	);
}
