import Movie from "@/components/movie";
import { MovieType } from "@/types/global";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

async function fetchPopular(): Promise<MovieType[]> {
	try {
		const res = await fetch("https://api.themoviedb.org/3/movie/popular", {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return [];
		}

		const data = await res.json();
		return Array.isArray(data.results) ? data.results : [];
	} catch {
		return [];
	}
}

async function fetchNowPlaying(): Promise<MovieType[]> {
	try {
		const res = await fetch("https://api.themoviedb.org/3/movie/now_playing", {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return [];
		}

		const data = await res.json();
		return Array.isArray(data.results) ? data.results : [];
	} catch {
		return [];
	}
}

export default async function Home() {
	const popular = await fetchPopular();
	const playing = await fetchNowPlaying();

	return (
		<div>
			<h2 className="py-4 mb-4 border-b text-xl font-bold">Now Playing</h2>
			<div className="flex flex-wrap gap-3">
				{playing.map(movie => {
					return (
						<Movie
							key={movie.id}
							movie={movie}
						/>
					);
				})}
			</div>

			<h2 className="py-4 mb-4 border-b text-xl font-bold">Popular</h2>
			<div className="flex flex-wrap gap-3">
				{popular.map(movie => {
					return (
						<Movie
							key={movie.id}
							movie={movie}
						/>
					);
				})}
			</div>
		</div>
	);
}
