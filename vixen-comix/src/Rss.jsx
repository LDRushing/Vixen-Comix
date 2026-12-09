import { useState } from "react";
const FEED_URL = "https://vixencomix.art/feed.xml";
export default function Rss() {
  const [copied, setCopied] = useState(false);
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(FEED_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h2 className="hub-title">What's RSS?</h2>
      <div className="hub-panel" style={{ textAlign: "left" }}>
        <p>
          RSS lets you follow Vixen Comix without checking the site. Every time a new comic page
          is posted, it shows up in a feed reader app, like a mailbox for websites you follow.
        </p>
        <h3 className="hub-panel-title">How to follow</h3>
        <ol>
          <li>
            Pick a free feed reader, such as <a href="https://feedly.com" target="_blank" rel="noopener noreferrer" className="hub-link">Feedly</a> or{" "}
            <a href="https://www.inoreader.com" target="_blank" rel="noopener noreferrer" className="hub-link">Inoreader</a>.
          </li>
          <li>Copy the feed address below.</li>
          <li>In your reader, choose "Add" or "Follow", and paste the address.</li>
        </ol>
        <div className="rss-address">
          <input type="text" readOnly value={FEED_URL} aria-label="Feed address" onFocus={(e) => e.target.select()} />
          <button type="button" className="hub-btn" onClick={copyAddress}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <p>
          The address opens a page of plain code in your browser. That is normal. It is meant for
          feed readers, not for people.
        </p>
      </div>
    </div>
  );
}
