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
		<div className="space-y-8">
			<section>
				<h2 className="py-2 mb-4 border-b text-xl font-bold flex items-center justify-between">
					<span>Now Playing</span>
				</h2>
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
					{playing.map(movie => (
						<Movie
							key={movie.id}
							movie={movie}
						/>
					))}
				</div>
			</section>

			<section>
				<h2 className="py-2 mb-4 border-b text-xl font-bold">Popular</h2>
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
					{popular.map(movie => (
						<Movie
							key={movie.id}
							movie={movie}
						/>
					))}
				</div>
			</section>
		</div>
	);
}
