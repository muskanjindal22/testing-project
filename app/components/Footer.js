import Link from "next/link";

const columns = [
  { title: "Product", links: ["Drafting", "Proposals", "Pipeline", "Quote Memory"] },
  { title: "Resources", links: ["Articles", "Product updates", "Help center"] },
  { title: "Company", links: ["About", "Contact sales", "Privacy", "Terms"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo">QuoteDesk</p>
            <p>AI-drafted, human-approved quotes for website work.</p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="footer-col">
              <p className="footer-title">{col.title}</p>
              {col.links.map((l) =>
                l === "About" ? (
                  <Link key={l} href="/about">{l}</Link>
                ) : (
                  <a key={l} href="#top">{l}</a>
                )
              )}
            </div>
          ))}
        </div>
        <p className="footer-word" aria-hidden="true">QuoteDesk</p>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} QuoteDesk. All rights reserved.</p>
          <p>Made for web hosts &amp; agencies.</p>
        </div>
      </div>
    </footer>
  );
}
