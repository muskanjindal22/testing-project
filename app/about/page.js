export const metadata = { title: "About — QuoteDesk" };

export default function About() {
  return (
    <section className="section">
      <div className="container narrow-page stack">
        <span className="badge">About</span>
        <h1>We got tired of quoting in spreadsheets</h1>
        <p className="lead">
          QuoteDesk started as an internal tool at a small web studio. Every new lead meant hours of
          copying line items, guessing hours and fixing formatting before a proposal could go out.
          So we automated the boring part — and kept people in charge of the final call.
        </p>
        <h2>What we believe</h2>
        <ul className="checklist">
          <li><strong>Software drafts, people approve.</strong>&nbsp;AI is great at first drafts; your team owns what gets sent.</li>
          <li><strong>Your pricing is yours.</strong>&nbsp;Estimates come from your catalog and history, not generic averages.</li>
          <li><strong>Fast shouldn&apos;t mean sloppy.</strong>&nbsp;Every proposal should look like you spent a day on it.</li>
        </ul>
        <p className="small muted">This is a demo site built as a practice project.</p>
      </div>
    </section>
  );
}
