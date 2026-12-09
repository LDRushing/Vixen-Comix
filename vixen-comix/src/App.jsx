import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";
import Home from "./Home";
import Bio from "./Bio";
import Comics from "./Comics";
import ComicTOC from "./ComicTOC";
import Prints from "./Prints";
import Film from "./Film";
import Vixenverse from "./Vixenverse";
import ChapterPages from "./ChapterPages";
import Contact from "./Contact";
import Privacy from "./Privacy";
import Reader from "./pages/Reader";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import ContinueReading from "./pages/ContinueReading";
import AuthNav from "./auth/AuthNav";
import { AuthProvider } from "./auth/AuthContext";
import { ReadingProvider } from "./auth/ReadingContext";
import { CatalogProvider } from "./catalog/CatalogContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import "./hub.css";
import { SiBluesky, SiX, SiInstagram, SiTumblr, SiKofi, SiRedbubble, SiRss } from "react-icons/si";
import { KOFI_URL, REDBUBBLE_URL, TUMBLR_URL } from "./lib/links.js";
import NotFound from "./pages/NotFound";
import Rss from "./Rss";
import Analytics from "./Analytics";

function App() {
  return (
    <Router>
      <Analytics />
      <CatalogProvider>
      <AuthProvider>
      <ReadingProvider>
        <div className="min-h-screen bg-gray-100 flex flex-col">
          {/* Header Section */}
          <header className="art-header relative overflow-hidden">
            <div className="header-content relative z-10 text-center py-8 px-4">
              <h1 className="font-bold drop-shadow-lg tracking-wider">
                <span className="logo-yellow">Vixen Comix</span>
              </h1>
            </div>
          </header>

          {/* Navigation Section */}
          <nav className="vixen-nav-main shadow-lg">
            <div className="w-full px-8">
              <div className="nav-row-links flex justify-center mb-4 font-medium flex-wrap items-center">
                <Link to="/" className="nav-button">Home</Link>
                <Link to="/bio" className="nav-button">Bio</Link>
                <Link to="/comics" className="nav-button">Comics</Link>
                <Link to="/vixenverse" className="nav-button">Vixen-Verse</Link>
                <Link to="/prints" className="nav-button">Prints</Link>
                <Link to="/film" className="nav-button">Film</Link>
                <Link to="/contact" className="nav-button">Contact</Link>
              </div>
              <AuthNav />
            </div>
          </nav>

          {/* Main Content Area */}
          <main className="container mx-auto p-6 flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bio" element={<Bio />} />
              <Route path="/comics" element={<Comics />} />
              <Route path="/comics/:slug" element={<ComicTOC />} />
              <Route path="/comics/:slug/:chapterSlug" element={<ChapterPages />} />
              <Route path="/login" element={<Login mode="login" />} />
              <Route path="/register" element={<Login mode="register" />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/continue-reading" element={<ContinueReading />} />
              <Route path="/home" element={<Navigate to="/continue-reading" replace />} />
              <Route path="/:comicSlug/:chapterSlug/:pageSlug" element={<Reader />} />
              <Route path="/prints" element={<Prints />} />
              <Route path="/film" element={<Film />} />
              <Route path="/vixenverse" element={<Vixenverse />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/rss" element={<Rss />} />
              <Route
                path="*"
                element={
                  <NotFound
                    message="We couldn't find that page. It may have moved, or the address may have a typo."
                    links={[
                      { to: "/", label: "Home" },
                      { to: "/comics", label: "Comics" },
                    ]}
                  />
                }
              />
            </Routes>
          </main>

          <ToastContainer position="top-right" autoClose={3000} />

          {/* Footer Section */}
          <footer className="art-footer mt-auto bg-white border-t">
            <div className="footer-content py-10">
              <p className="footer-text">Follow Vixen Comix for updates and new releases</p>
              <div className="vixen-social-row">
                <a href="https://bsky.app/profile/vixencomix.bsky.social" target="_blank" rel="noreferrer"><SiBluesky size={35} /></a>
                <a href="https://twitter.com/vixencomix" target="_blank" rel="noreferrer"><SiX size={30} /></a>
                <a href="https://instagram.com/vixencomix816" target="_blank" rel="noreferrer" aria-label="Instagram"><SiInstagram size={35} /></a>
                <a href={TUMBLR_URL} target="_blank" rel="noreferrer" aria-label="Tumblr"><SiTumblr size={32} /></a>
                <a href={KOFI_URL} target="_blank" rel="noreferrer" aria-label="Ko-fi"><SiKofi size={35} /></a>
                <a href={REDBUBBLE_URL} target="_blank" rel="noreferrer" aria-label="Redbubble shop"><SiRedbubble size={32} /></a>
                <Link to="/rss" aria-label="What is RSS? How to follow new pages"><SiRss size={30} /></Link>
              </div>
              <p className="copyright-text">
                All art and stories © 2026 Vixen Comix. Please don't repost without credit.
              </p>
              <p className="copyright-text">
                <Link to="/privacy">Privacy</Link>
              </p>
            </div>
          </footer>
        </div>
      </ReadingProvider>
      </AuthProvider>
      </CatalogProvider>
    </Router>
  );
}

export default App;
