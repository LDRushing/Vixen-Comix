const CONTACT_EMAIL = "faeriecongress@vixencomix.art";

export default function Privacy() {
  return (
    <div className="container mx-auto p-6" style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h2 className="text-3xl font-bold text-center mb-8" style={{ color: "#006b40" }}>
        Privacy Policy
      </h2>
      <div className="hub-panel" style={{ textAlign: "left" }}>
        <p>
          This page explains what Vixen Comix (vixencomix.art) stores about you. Reading the
          comics, prints and other pages does not require an account.
        </p>

        <h3 className="hub-panel-title">What we store if you make an account</h3>
        <ul>
          <li>
            <strong>Your email address.</strong> If you sign in with Google, we receive your
            Google account email address and the name and picture Google shares with
            apps. We never see your Google password.
          </li>
          <li>
            <strong>Your password,</strong> if you register with email. It is stored in a
            scrambled (hashed) form that we cannot read.
          </li>
          <li>
            <strong>Your saved spot</strong> in each comic: the chapter and page number, and
            when you saved it.
          </li>
          <li>
            <strong>Your reading history</strong>: the latest page you read in each chapter,
            and when. It powers your Continue Reading list.
          </li>
        </ul>

        <h3 className="hub-panel-title">How it is used</h3>
        <p>
          Your saved spots and history are used only to show you your own Continue Reading
          list. Your email address is used to confirm your account, reset your password and
          sign you in. We do not use your data for advertising or analytics, we do not sell
          it, and we do not share it with other readers or other companies, other than the
          services that run the site, listed below.
        </p>

        <h3 className="hub-panel-title">Who handles the data</h3>
        <ul>
          <li>
            <strong>Supabase</strong> stores accounts, saved spots and reading history. Each
            reader can see only their own rows.
          </li>
          <li>
            <strong>Google</strong> signs you in if you choose Sign in with Google.
          </li>
          <li>
            <strong>IONOS</strong> hosts this website and sends confirmation and
            password-reset emails. As with most web hosts, it may keep standard server logs.
          </li>
        </ul>
        <p>
          To keep you signed in, the site stores a sign-in token in your browser's storage.
          Clearing your browser data signs you out.
        </p>

        <h3 className="hub-panel-title">Visitor counts</h3>
        <p>
          To see how many people visit and which pages they read, this site uses{" "}
          <a href="https://www.goatcounter.com" target="_blank" rel="noopener noreferrer">GoatCounter</a>,
          a privacy-friendly counter. It records the page address you visit (without anything
          after the page name), where you came from, your browser and system type, your screen
          width, your language, and your country, worked out from your network address. It
          does not store your network address, does not use cookies or other browser storage,
          does not follow you to other sites, and shares nothing with advertisers. It counts
          visitors whether or not you have an account, and it is not linked to your account.
          Read{" "}
          <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">GoatCounter's privacy policy</a>{" "}
          for details.
        </p>

        <h3 className="hub-panel-title">The Contact form</h3>
        <p>
          The Contact form does not need an account. The name, email address and message you
          type are emailed to {CONTACT_EMAIL} so we can reply, and they are kept in that
          mailbox, not on the website. To stop one visitor from sending a flood of messages,
          the server briefly keeps a scrambled code made from your network address, for about
          an hour.
        </p>

        <h3 className="hub-panel-title">Deleting your data</h3>
        <p>
          To delete your account along with your saved spots and reading history, or to ask
          what is stored about you, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address on your
          account.
        </p>

        <h3 className="hub-panel-title">Changes</h3>
        <p>
          If this policy changes, the new version will be posted on this page.
        </p>
      </div>
    </div>
  );
}
