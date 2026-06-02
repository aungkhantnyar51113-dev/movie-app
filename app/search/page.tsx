import Movie from "@/components/movie";
import { MovieType } from "@/types/global";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

async function searchMovies(query: string): Promise<MovieType[]> {
	try {
		const encodedQuery = encodeURIComponent(query);
		const res = await fetch(
			`https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&include_adult=false`,
			{
				headers: {
					Authorization: `Bearer ${TMDB_TOKEN}`,
				},
			},
		);

		if (!res.ok) {
			return [];
		}

		const data = await res.json();
		return Array.isArray(data.results) ? data.results : [];
	} catch {
		return [];
	}
}

export default async function SearchPage({
	searchParams,
}: {
	searchParams: Promise<{ q?: string }>;
}) {
	const { q } = await searchParams;
	const query = q?.trim() ?? "";
	const movies = query ? await searchMovies(query) : [];

	return (
		<div>
			<h2 className="py-2 mb-4 border-b text-xl font-bold">
				Search: {query || "Type a movie name"}
			</h2>

			{query && movies.length === 0 ? (
				<p className="text-muted-foreground">No movies found.</p>
			) : null}

			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
				{movies.map(movie => (
					<Movie
						key={movie.id}
						movie={movie}
					/>
				))}
			</div>
		</div>
	);
}
