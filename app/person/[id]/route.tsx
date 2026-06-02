import { PersonType } from "@/types/global";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN ?? process.env.TMDB_TOKEN;

async function fetchPerson(id: string): Promise<PersonType | null> {
	try {
		const res = await fetch(`https://api.themoviedb.org/3/person/${id}`, {
			headers: {
				Authorization: `Bearer ${TMDB_TOKEN}`,
			},
		});

		if (!res.ok) {
			return null;
		}

		return await res.json();
	} catch {
		return null;
	}
}

export async function GET(
	_req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const person = await fetchPerson(id);

	if (!person) {
		return NextResponse.json({ message: "Person not found" }, { status: 404 });
	}

	return NextResponse.json(person);
}
