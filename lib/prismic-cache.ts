/**
 * Cache tag shared by every cached Prismic read behind the library: the books, their
 * authors, genres and series, and the real shelves board.
 *
 * One tag instead of one per document: cacheTag keeps at most 128 tags per call, the
 * library has hundreds of documents, and a document published for the first time has no
 * tag on any cache entry yet. The revalidate webhook expires this tag on every publish.
 */
export const LIBRARY_CACHE_TAG = "prismic-library";
