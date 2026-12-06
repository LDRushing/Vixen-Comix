import React from "react";
import { useParams, Link } from "react-router-dom";
import { useCatalog } from "./catalog/CatalogContext.jsx";
import { findComic, findChapter, readerPath } from "./lib/comics.js";
import NotFound from "./pages/NotFound.jsx";
import Panel from "./pages/Panel.jsx";
export default function ChapterPages() {
  const { slug, chapterSlug } = useParams();
  const { status, catalog } = useCatalog();
  if (status === "loading") return <Panel>Loading chapter...</Panel>;
  if (status === "error") {
    return <Panel title="Comics are unavailable">We couldn't load the comics list. Please try again in a moment.</Panel>;
  }
  const comic = findComic(catalog, slug);
  const chapter = findChapter(comic, chapterSlug);
  if (!comic || comic.status === "coming-soon" || !chapter || chapter.pages.length === 0) {
    return <NotFound title="Chapter not found" message="That chapter doesn't exist yet." />;
  }
  return (
    <div className="hub-page">
      <Link to={`/comics/${comic.slug}`} className="hub-link hub-back">&larr; Back to {comic.title}</Link>
      <h2 className="hub-title">{chapter.title}</h2>
      <div className="page-grid">
        {chapter.pages.map((path, index) => (
          <Link
            key={path}
            to={readerPath(comic.slug, chapter.slug, index + 1)}
            className="page-thumb"
            aria-label={`${chapter.title}, page ${index + 1}`}
          >
            <img src={encodeURI(path)} alt="" loading="lazy" />
            <span className="page-thumb-num">{index + 1}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
