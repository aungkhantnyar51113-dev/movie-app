import { MovieType } from "@/types/global";
import Link from "next/link";

const url = "https://image.tmdb.org/t/p/w500";

export default function Movie({ movie }: { movie: MovieType }) {
	const year = movie.release_date?.split("-")[0] ?? "Unknown";
	const poster = movie.poster_path
		? url + movie.poster_path
		: "https://placehold.co/185x278?text=No+Poster";

	return (
		<div className="w-[140px] sm:w-46 text-center">
			<Link href={`/view/${movie.id}`}>
				<img
					className="w-full h-auto hover:scale-105 transition-all rounded-lg"
					src={poster}
					alt={movie.title}
				/>
			</Link>
			<h3 className="font-bold mt-2 text-sm sm:text-base line-clamp-1">{movie.title}</h3>
			<div className="text-xs sm:text-sm text-muted-foreground">{year}</div>
		</div>
	);
}
