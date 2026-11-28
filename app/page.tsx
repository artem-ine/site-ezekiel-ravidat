import { Suspense } from "react";
import { LibraryWalk } from "@/components/library2d/LibraryWalk";
import { getLibraryBooks } from "@/lib/books";
import { getRealShelves } from "@/lib/real-shelves";

export default function Home() {
  return (
    <Suspense fallback={<p className="walk-loading">Opening the library…</p>}>
      <HomeLibrary />
    </Suspense>
  );
}

async function HomeLibrary() {
  const [books, realShelves] = await Promise.all([getLibraryBooks(), getRealShelves()]);
  return <LibraryWalk books={books} realShelves={realShelves} />;
}
