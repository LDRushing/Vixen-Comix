import { useEffect } from "react";
import { useLocation } from "react-router-dom";
// Counts a page view in GoatCounter each time the reader moves to a new page.
// The counter script (index.html) is told not to count on its own, because this
// site changes pages without reloading. Only the page path is sent: never the
// part after "?" or "#", so sign-in and reset links are not recorded.
const MAX_TRIES = 20;
const TRY_EVERY_MS = 300;
export default function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    let tries = 0;
    let timer = null;
    function send() {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: pathname });
      } else if (tries < MAX_TRIES) {
        tries += 1;
        timer = setTimeout(send, TRY_EVERY_MS);
      }
    }
    send();
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
}
