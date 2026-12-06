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
import { SiBluesky, SiX, SiInstagram } from "react-icons/si";

export default function vixenverse() {
    return (
        <div className="film-container">
            <h3 className="film-header">What is the Vixen-Verse?</h3>
            <p className="basic-summary">To put it simply, the Vixen-Verse is the universe that Vixen Comix's stories take place in! 
                While The Vale of Wales is the only story out as of 2026, it is simply the first stop on an ongoing saga about the pursuit of
                hope and purpose in a world burdened by war and tragedy, told by the various communities therein, human and otherwise. 
            </p>
            <p className="indented-paragraph">
                As Le Monstre Social and The War Dolls come into focus, vixencomix.art will only get bigger and more detailed. 
                Thank you so much for coming along on this wild ride with me! Happy Reading! 
            </p>
            <p><i>- Lucy</i></p>
        </div>
    );
}
