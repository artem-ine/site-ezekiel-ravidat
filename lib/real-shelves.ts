import { isFilled, type Content } from "@prismicio/client";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@/prismicio";
import { resolveDevRef } from "@/lib/books";
import { LIBRARY_CACHE_TAG } from "@/lib/prismic-cache";

export type RealShelfPhoto = {
  src: string;
  alt: string;
  caption: string | null;
};

export type RealShelvesBoard = {
  title: string;
  subtitle: string;
  photos: RealShelfPhoto[];
};

const DEFAULT_TITLE = "the real shelves";
const DEFAULT_SUBTITLE = "more cramped but equally cherished";
const DEFAULT_ALT = "A photo of the real shelves at home";

/**
 * Used only when the Prismic "Real shelves" document is missing or has no photos.
 * To add one: drop the image in public/real-shelves/ and add a line here.
 */
export const REAL_SHELF_PHOTOS: RealShelfPhoto[] = [];

export function boardFromDocument(data: Content.RealShelvesDocumentData): RealShelvesBoard {
  const photos = data.photos.flatMap((item): RealShelfPhoto[] => {
    if (!isFilled.image(item.photo)) return [];
    const caption = item.caption?.trim() || null;
    return [{ src: item.photo.url, alt: item.photo.alt?.trim() || caption || DEFAULT_ALT, caption }];
  });
  return {
    title: data.title?.trim() || DEFAULT_TITLE,
    subtitle: data.subtitle?.trim() || DEFAULT_SUBTITLE,
    photos: photos.length > 0 ? photos : REAL_SHELF_PHOTOS,
  };
}

/** The corkboard before the backrooms door, as edited in the Prismic "Real shelves" document. */
export async function getRealShelves(): Promise<RealShelvesBoard> {
  "use cache";
  cacheLife("hours");
  cacheTag(LIBRARY_CACHE_TAG);

  try {
    const ref = await resolveDevRef();
    const doc = await createClient().getSingle("real_shelves", ref ? { ref } : {});
    return boardFromDocument(doc.data);
  } catch {
    return {
      title: DEFAULT_TITLE,
      subtitle: DEFAULT_SUBTITLE,
      photos: REAL_SHELF_PHOTOS,
    };
  }
}
