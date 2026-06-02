export type MovieType = {
	id: string | number;
	backdrop_path: string | null;
	poster_path: string | null;
	title: string;
	release_date: string | null;
	overview: string | null;
};

export type PersonType = {
	id: string | number;
	name: string;
	character: string | null;
	profile_path: string | null;
};

export type MovieCreditsType = {
	cast: PersonType[];
};
