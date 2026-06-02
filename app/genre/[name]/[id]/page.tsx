import Movie from "@/components/movie";
import { MovieType } from "@/types/global";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

async function fetchGenre(id: string): Promise<MovieType[]> {
	try {
		const res = await fetch(
			`https://api.themoviedb.org/3/discover/movie?with_genres=${id}`,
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

export default async function Genre({
	params,
}: {
	params: Promise<{ id: string; name: string }>;
}) {
	const { id, name } = await params;
	const movies = await fetchGenre(id);

	return (
		<div>
			<h2 className="py-2 mb-4 border-b text-xl font-bold">
				{name}
			</h2>
			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
				{movies.map(movie => {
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
