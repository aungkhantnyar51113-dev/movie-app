import { MovieCreditsType, MovieType } from "@/types/global";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

async function fetchMovie(id: string): Promise<MovieType | null> {
	try {
		const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return null;
		}

		const data = await res.json();
		return data;
	} catch {
		return null;
	}
}

async function fetchMovieCredits(id: string): Promise<MovieCreditsType | null> {
	try {
		const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return null;
		}

		const data = await res.json();
		return {
			cast: Array.isArray(data.cast) ? data.cast : [],
		};
	} catch {
		return null;
	}
}

export default async function ViewMovie({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const [movie, credits] = await Promise.all([fetchMovie(id), fetchMovieCredits(id)]);

	if (!movie) {
		return <div className="text-lg font-semibold">Movie not found.</div>;
	}

	const poster = movie.poster_path
		? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
		: "https://placehold.co/342x513?text=No+Poster";
	const backdrop = movie.backdrop_path
		? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
		: null;
	const cast = credits?.cast?.slice(0, 12) ?? [];

	return (
		<div className="max-w-5xl mx-auto">
			{backdrop ? (
				<div className="relative w-full aspect-video md:h-72 mb-6">
					<img
						src={backdrop}
						alt={movie.title}
						className="w-full h-full object-cover rounded-lg"
					/>
				</div>
			) : null}

			<div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
				<img
					src={poster}
					alt={movie.title}
					className="w-48 sm:w-56 h-auto rounded-lg shadow-lg"
				/>
				<div className="flex-1 text-center md:text-left">
					<h1 className="text-2xl sm:text-3xl font-bold mb-2">{movie.title}</h1>
					<p className="text-sm text-muted-foreground mb-4">
						Release date: {movie.release_date || "Unknown"}
					</p>
					<p className="leading-7 text-sm sm:text-base">{movie.overview || "No overview available."}</p>
					<div className="mt-6">
						<h2 className="text-xl font-semibold mb-3">Cast</h2>
						{cast.length ? (
							<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
								{cast.map(person => (
									<div
										key={person.id}
										className="border rounded-md p-2 bg-card">
										{person.profile_path ? (
											<>
												<img
													src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
													alt={person.name}
													className="w-full h-32 sm:h-36 object-cover rounded mb-2"
												/>
												<div className="font-medium line-clamp-1">{person.name}</div>
												<div className="text-muted-foreground text-xs line-clamp-1">
													{person.character || "Unknown role"}
												</div>
											</>
										) : (
											<div className="w-full h-32 sm:h-36 rounded mb-2 border bg-muted flex items-center justify-center text-center px-2 font-medium text-xs">
												{person.name}
											</div>
										)}
									</div>
								))}
							</div>
						) : (
							<p className="text-sm text-muted-foreground">No cast data available.</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
