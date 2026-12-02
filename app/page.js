const quotes = [
  { name: "Store rebuild", client: "Sample client A", stage: "Accepted" },
  { name: "Speed & security audit", client: "Sample client B", stage: "Accepted" },
  { name: "Membership site", client: "Sample client C", stage: "Accepted" },
  { name: "Hosting migration", client: "Sample client D", stage: "Accepted" },
];

const features = [
  { num: "01", title: "Drafted from your catalog", body: "AI matches each request to the services, rates and hour estimates you already sell — no invented line items." },
  { num: "02", title: "Refine, then approve", body: "Adjust a draft by chatting with it or editing line by line. Nothing goes out until a teammate signs off." },
  { num: "03", title: "On-brand proposals", body: "Your logo, colors and terms on every proposal, sent as a shareable link the client can accept online." },
];

const channels = [
  { title: "Public request form", body: "Embed a form on your site and let prospects describe the project in their own words." },
  { title: "Slack", body: "Turn a message in a client or sales channel into a draft quote without leaving Slack." },
  { title: "Pasted briefs", body: "Drop in an email, RFP or meeting notes and get a structured scope back." },
  { title: "AI assistants", body: "Start quotes straight from the chat assistants your team already works in." },
];

const proposal = [
  "Project overview and goals",
  "Itemised scope of work",
  "Pricing with optional add-ons",
  "Timeline and milestones",
  "Terms and assumptions",
  "Online acceptance and e-signature",
];

const stages = [
  { n: 1, name: "Draft", note: "AI builds the first pass" },
  { n: 2, name: "In review", note: "A teammate checks it" },
  { n: 3, name: "Sent", note: "Client has the link" },
  { n: 4, name: "Accepted", note: "Signed online" },
  { n: 5, name: "In progress", note: "Work is underway" },
  { n: 6, name: "Completed", note: "Hours logged back" },
];

const memory = [
  { value: "[N]", label: "tasks in the starter catalog" },
  { value: "0.5h", label: "estimate steps" },
  { value: "6", label: "pipeline stages" },
  { value: "3", label: "team roles" },
];

const security = [
  { title: "Roles & permissions", body: "Admins, estimators and viewers each see only what they need." },
  { title: "Bring your own AI key", body: "Connect your own model API key to keep usage and billing in your account." },
  { title: "Passwordless sign-in", body: "Magic-link login with optional two-factor authentication." },
  { title: "Audit log", body: "Every edit, approval and send is recorded with who and when." },
];

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#e0e3ff" />
      <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#3730a3" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Heading({ eyebrow, title, text, dark }) {
  return (
    <div className="heading">
      <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p>
      <h2 className={dark ? "on-dark" : ""}>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="top" className="section tint">
        <div className="container row">
          <div className="col gap-24">
            <span className="badge">For web hosts &amp; agencies</span>
            <h1>
              Website project quotes, <span className="accent">in minutes</span>
            </h1>
            <p className="lead hero-lead">
              QuoteDesk turns client requests into priced, branded proposals. AI drafts every quote
              from your own service catalog — your team reviews and approves before anything
              reaches the client.
            </p>
            <div className="btn-row">
              <a href="#cta" className="btn btn-primary">Explore the demo</a>
              <a href="#how" className="btn btn-outline">See how it works</a>
            </div>
          </div>

          <div className="preview">
            <div className="preview-head">
              <div>
                <p className="small muted">Accepted this month · sample</p>
                <p className="preview-total">[$ TOTAL]</p>
              </div>
              <span className="pill-green">4 accepted</span>
            </div>
            {quotes.map((q) => (
              <div key={q.name} className="quote-row">
                <div>
                  <p className="strong">{q.name}</p>
                  <p className="small muted">{q.client}</p>
                </div>
                <span className="pill">{q.stage}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="section">
        <div className="container stack">
          <Heading
            eyebrow="The quoting desk"
            title="From request to proposal — no spreadsheet required"
            text="One place for hosts and agencies to scope, price and send website work, with every number traced back to your catalog."
          />
          <div className="cards">
            {features.map((f) => (
              <div key={f.num} className="card card-lg">
                <div className="num-box">{f.num}</div>
                <h3>{f.title}</h3>
                <p className="muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section id="channels" className="section dark">
        <div className="container stack">
          <Heading dark eyebrow="Request channels" title="Take requests wherever clients already ask" />
          <div className="cards">
            {channels.map((c) => (
              <div key={c.title} className="card card-dark">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposals */}
      <section className="section">
        <div className="container row">
          <div className="col">
            <Heading
              eyebrow="Proposals"
              title="Proposals clients actually read — and sign"
              text="The detailed layout carries everything a buyer needs to say yes. Prefer something shorter? Switch to the classic one-page layout."
            />
          </div>
          <ul className="col checklist">
            {proposal.map((p) => (
              <li key={p}>
                <Check /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pipeline */}
      <section id="how" className="section tint">
        <div className="container stack">
          <Heading
            eyebrow="Pipeline"
            title="Every quote, one clear pipeline"
            text="Track work from first draft to delivered project on a dashboard, a drag-and-drop board, and win-rate analytics."
          />
          <ol className="stages">
            {stages.map((s) => (
              <li key={s.n}>
                <span className="stage-num">0{s.n}</span>
                <span className="strong">{s.name}</span>
                <span className="small muted">{s.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote Memory */}
      <section className="section">
        <div className="container row">
          <div className="col">
            <Heading
              eyebrow="Quote Memory"
              title="Estimates that get sharper with every project"
              text="Log the hours a project really took and QuoteDesk feeds them back into your catalog, so the next estimate for similar work starts closer to reality."
            />
          </div>
          <div className="col stats">
            {memory.map((m) => (
              <div key={m.label} className="card">
                <p className="stat">{m.value}</p>
                <p className="muted">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & security */}
      <section id="team" className="section soft">
        <div className="container stack">
          <Heading eyebrow="Team & security" title="Built for teams that handle client data" />
          <div className="cards">
            {security.map((x) => (
              <div key={x.title} className="card white">
                <h3>{x.title}</h3>
                <p className="muted">{x.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="section">
        <div id="cta" className="container cta">
          <h2>Send your next quote before the client&apos;s coffee cools</h2>
          <p>
            Try the demo workspace with a sample catalog, or talk to us about plans for your team.
            Pricing: [YOUR PRICE].
          </p>
          <div className="btn-row center">
            <a href="#top" className="btn btn-white">Explore the demo</a>
            <a href="#top" className="btn btn-ghost-light">Sign in</a>
          </div>
        </div>
      </section>
    </>
  );
}
