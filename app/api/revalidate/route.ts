import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { revalidatePrismicPages } from "@prismicio/next";
import { LIBRARY_CACHE_TAG } from "@/lib/prismic-cache";

type WebhookBody = {
	type?: string;
	secret?: string;
	documents?: unknown;
};

export async function POST(request: Request) {
	let body: WebhookBody;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ revalidated: false }, { status: 400 });
	}

	const secret = process.env.PRISMIC_WEBHOOK_SECRET;
	if (secret && body.secret !== secret) {
		return NextResponse.json({ revalidated: false }, { status: 401 });
	}

	if (body.type === "api-update") {
		const ids = Array.isArray(body.documents)
			? body.documents.filter((id): id is string => typeof id === "string")
			: [];
		// Pages are tagged per document; the library reads share one tag (see lib/prismic-cache.ts).
		revalidatePrismicPages(ids);
		revalidateTag(LIBRARY_CACHE_TAG, { expire: 0 });
	}

	return NextResponse.json({ revalidated: true, now: Date.now() });
}
