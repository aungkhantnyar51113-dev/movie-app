import { MovieType } from "@/types/global";
import Link from "next/link";

const url = "http://image.tmdb.org/t/p/w185";

export default function Movie({ movie }: { movie: MovieType }) {
	const year = movie.release_date?.split("-")[0] ?? "Unknown";
	const poster = movie.poster_path
		? url + movie.poster_path
		: "https://placehold.co/185x278?text=No+Poster";

	return (
		<div className="w-46 text-center">
			<Link href={`/view/${movie.id}`}>
				<img
					className="hover:scale-105 transition-all"
					src={poster}
					alt={movie.title}
				/>
			</Link>
			<h3 className="font-bold mt-2">{movie.title}</h3>
			<div>{year}</div>
		</div>
	);
}
