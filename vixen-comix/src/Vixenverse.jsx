import { Link } from "react-router-dom";

export default function Vixenverse() {
    return (
        <div className="film-container">
            <h3 className="film-header">What is the Vixen-Verse?</h3>
            <p className="indented-paragraph">To put it simply, the Vixen-Verse is the universe that Vixen Comix's stories take place in! 
                While The Vale of Wales is the only story out as of 2026, it is simply the first stop on an ongoing saga about the pursuit of
                hope and purpose in a world burdened by war and tragedy, told by the various communities therein, human and otherwise. 
            </p>
            <p className="indented-paragraph">
                As Le Monstre Social and The War Dolls come into focus, vixencomix.art will only get bigger and more detailed. 
                Thank you so much for coming along on this wild ride with me! Happy Reading! 
            </p>
            <p><i>- Lucy</i></p>
            <p className="verse-links">
                <Link to="/comics/vale-of-wales" className="hub-btn">Read The Vale of Wales</Link>
                <Link to="/comics" className="hub-link">See all comics</Link>
            </p>
        </div>
    );
}
