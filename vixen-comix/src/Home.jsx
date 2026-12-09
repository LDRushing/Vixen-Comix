import { Link } from "react-router-dom";
import { useCatalog } from "./catalog/CatalogContext.jsx";
import { useReading } from "./auth/ReadingContext.jsx";
import { buildContinueStrip } from "./lib/readingData.js";
import { latestPage } from "./lib/comics.js";

const COMING_SOON_COVER = "/placeholders/coming-soon.svg";

export default function Home() {
  const { status, catalog } = useCatalog();
  const { continueList } = useReading();
  const strip = buildContinueStrip(continueList, 3);
  let latest = null;
  if (status === "ready") {
    for (const comic of catalog.comics) {
      const found = latestPage(comic);
      if (found) {
        latest = {
          path: found.path,
          pageNum: found.pageNum,
          comicTitle: comic.title,
          chapterTitle: found.chapter.title,
          image: found.chapter.pages[found.pageNum - 1],
        };
        break;
      }
    }
  }

  return (
    <div>
      <img src="/vixencomix 2026Shading.jpg" alt="Vixen Comix Print" className="home-main-image" />
      <div className="home-hero">
        <h2>Your home for webcomics, prints, and animation updates!</h2>
        <p className="home-verse-link">
          New here? <Link to="/vixenverse" className="hub-link">Explore the Vixen-Verse</Link>
        </p>
      </div>
      {latest && (
        <section className="home-latest" aria-labelledby="home-latest-heading">
          <h2 id="home-latest-heading" className="hub-title">Latest Page</h2>
          <Link to={latest.path} className="home-latest-card">
            <img src={encodeURI(latest.image)} alt="" loading="lazy" />
            <span className="home-latest-text">
              <span className="home-comic-title">{latest.comicTitle}</span>
              <span className="home-continue-where">{latest.chapterTitle} - Page {latest.pageNum}</span>
              <span className="hub-btn">Read the newest page</span>
            </span>
          </Link>
        </section>
      )}
      {strip.length > 0 && (
        <section className="home-comics home-continue" aria-labelledby="home-continue-heading">
          <h2 id="home-continue-heading" className="hub-title">Continue Reading</h2>
          <div className="home-comic-grid">
            {strip.map((spot) => (
              <Link key={spot.comicSlug} to={spot.path} className="home-comic-card">
                <img src={encodeURI(spot.cover ?? COMING_SOON_COVER)} alt="" />
                <span className="home-comic-title">{spot.comicTitle}</span>
                <span className="home-continue-where">{spot.label}</span>
              </Link>
            ))}
          </div>
          <p><Link to="/continue-reading" className="hub-link">See your whole reading list</Link></p>
        </section>
      )}
      {status === "ready" && catalog.comics.length > 0 && (
        <section className="home-comics">
          <h2 className="hub-title">Comics</h2>
          <div className="home-comic-grid">
            {catalog.comics.map((comic) => (
              <Link key={comic.slug} to={`/comics/${comic.slug}`} className="home-comic-card">
                <img src={encodeURI(comic.cover ?? COMING_SOON_COVER)} alt={comic.title} />
                <span className="home-comic-title">{comic.title}</span>
                {comic.status === "coming-soon" && <span className="badge-soon">Coming soon</span>}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
