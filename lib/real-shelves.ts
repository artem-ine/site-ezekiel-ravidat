import { isFilled } from "@prismicio/client";
import { cacheLife } from "next/cache";
import { createClient } from "@/prismicio";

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

const DEFAULT_BOARD: RealShelvesBoard = {
  title: "the real shelves",
  subtitle: "more cramped but equally cherished",
  photos: [],
};

/** The corkboard before the backrooms door, as edited in the Prismic "Real shelves" document. */
export async function getRealShelves(): Promise<RealShelvesBoard> {
  "use cache";
  cacheLife("hours");

  try {
    const doc = await createClient().getSingle("real_shelves");
    const photos = doc.data.photos.flatMap((item): RealShelfPhoto[] => {
      if (!isFilled.image(item.photo)) return [];
      const caption = item.caption?.trim() || null;
      return [
        {
          src: item.photo.url,
          alt: item.photo.alt?.trim() || caption || "A photo of the real shelves at home",
          caption,
        },
      ];
    });
    return {
      title: doc.data.title?.trim() || DEFAULT_BOARD.title,
      subtitle: doc.data.subtitle?.trim() || DEFAULT_BOARD.subtitle,
      photos,
    };
  } catch {
    return DEFAULT_BOARD;
  }
}
