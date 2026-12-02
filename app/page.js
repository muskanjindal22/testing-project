import { CountUp } from "./components/Motion";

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
  { title: "Public request form", body: "Embed a form on your site and let prospects describe the project in their own words.", icon: "form" },
  { title: "Slack", body: "Turn a message in a client or sales channel into a draft quote without leaving Slack.", icon: "chat" },
  { title: "Pasted briefs", body: "Drop in an email, RFP or meeting notes and get a structured scope back.", icon: "doc" },
  { title: "AI assistants", body: "Start quotes straight from the chat assistants your team already works in.", icon: "spark" },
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
  { value: "29", label: "tasks in the starter catalog" },
  { value: "0.5h", label: "estimate steps" },
  { value: "6", label: "pipeline stages" },
  { value: "3", label: "team roles" },
];

const security = [
  { title: "Roles & permissions", body: "Admins, estimators and viewers each see only what they need.", icon: "users" },
  { title: "Bring your own AI key", body: "Connect your own model API key to keep usage and billing in your account.", icon: "key" },
  { title: "Passwordless sign-in", body: "Magic-link login with optional two-factor authentication.", icon: "lock" },
  { title: "Audit log", body: "Every edit, approval and send is recorded with who and when.", icon: "list" },
];

const icons = {
  form: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h4" /></>,
  chat: <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z" />,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M21 20c0-2.6-1.7-4.9-4-5.7" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M16 7l3 3" /></>,
  lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
};

function Icon({ name }) {
  return (
    <svg className="icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" className="check">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Heading({ eyebrow, title, text, dark, center }) {
  return (
    <div className={`heading ${center ? "heading-center" : ""}`} data-reveal>
      <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p>
      <h2 className={dark ? "on-dark" : ""}>{title}</h2>
      {text && <p className={`lead ${dark ? "lead-dark" : ""}`}>{text}</p>}
    </div>
  );
}

const bars = [38, 52, 44, 63, 58, 74, 69, 88];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="top" className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <span className="badge enter" style={{ "--d": "0ms" }}><span className="dot" />For web hosts &amp; agencies</span>
          <h1 className="enter" style={{ "--d": "90ms" }}>
            Website project quotes, <em className="serif">in minutes.</em>
          </h1>
          <p className="lead hero-lead enter" style={{ "--d": "180ms" }}>
            QuoteDesk turns client requests into priced, branded proposals. AI drafts every quote
            from your own service catalog — your team reviews and approves before anything
            reaches the client.
          </p>
          <div className="btn-row center enter" style={{ "--d": "270ms" }}>
            <a href="#cta" className="btn btn-primary btn-lg">
              Explore the demo <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href="#how" className="btn btn-ghost btn-lg">See how it works</a>
          </div>
          <p className="hero-proof enter" style={{ "--d": "360ms" }}>AI drafts <span>·</span> People approve <span>·</span> Clients sign</p>
        </div>

        <div className="container">
          <div className="window enter-window">
            <div className="window-bar">
              <span /><span /><span />
              <p className="window-url">app.quotedesk / pipeline</p>
            </div>
            <div className="window-body">
              <div className="window-summary">
                <p className="small muted">Accepted this month · sample</p>
                <p className="preview-total">₹38,450</p>
                <span className="pill-green">4 accepted</span>
                <div className="bars" aria-hidden="true">
                  {bars.map((h, i) => (
                    <span key={i} style={{ height: `${h}%`, "--i": i }} />
                  ))}
                </div>
              </div>
              <div className="window-list">
                {quotes.map((q) => (
                  <div key={q.name} className="quote-row row-in" style={{ "--i": quotes.indexOf(q) }}>
                    <span className="avatar" aria-hidden="true">{q.name[0]}</span>
                    <div className="quote-meta">
                      <p className="strong">{q.name}</p>
                      <p className="small muted">{q.client}</p>
                    </div>
                    <span className="pill">{q.stage}</span>
                  </div>
                ))}
              </div>
            </div>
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
          <div className="bento">
            {features.map((f, i) => (
              <article key={f.num} className={`bento-card ${i === 0 ? "bento-wide" : ""}`} data-reveal style={{ "--d": `${i * 110}ms` }}>
                <span className="bento-num">{f.num}</span>
                <h3>{f.title}</h3>
                <p className="muted">{f.body}</p>
                {i === 0 && (
                  <div className="catalog" aria-hidden="true" data-reveal>
                    <div><span>Theme setup</span><span>6h</span></div>
                    <div><span>Product import</span><span>4.5h</span></div>
                    <div className="hl"><span>Payment gateway</span><span>3h</span></div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section id="channels" className="section dark">
        <div className="dark-glow" aria-hidden="true" />
        <div className="container stack">
          <Heading dark eyebrow="Request channels" title="Take requests wherever clients already ask" />
          <div className="grid-4">
            {channels.map((c, i) => (
              <article key={c.title} className="card-dark" data-reveal style={{ "--d": `${i * 90}ms` }}>
                <span className="icon-box"><Icon name={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Proposals */}
      <section className="section">
        <div className="container split">
          <Heading
            eyebrow="Proposals"
            title="Proposals clients actually read — and sign"
            text="The detailed layout carries everything a buyer needs to say yes. Prefer something shorter? Switch to the classic one-page layout."
          />
          <div className="doc" data-reveal>
            <div className="doc-head">
              <span className="doc-logo" />
              <div>
                <p className="strong">Proposal · Store rebuild</p>
                <p className="small muted">Prepared for Sample client A</p>
              </div>
            </div>
            <ul className="checklist">
              {proposal.map((p, i) => (
                <li key={p} style={{ "--i": i }}>
                  <Check /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section id="how" className="section tint">
        <div className="container stack">
          <Heading
            center
            eyebrow="Pipeline"
            title="Every quote, one clear pipeline"
            text="Track work from first draft to delivered project on a dashboard, a drag-and-drop board, and win-rate analytics."
          />
          <ol className="timeline" data-reveal>
            {stages.map((s) => (
              <li key={s.n} style={{ "--i": s.n - 1 }}>
                <span className="node">0{s.n}</span>
                <span className="strong">{s.name}</span>
                <span className="small muted">{s.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote Memory */}
      <section className="section">
        <div className="container stack">
          <Heading
            eyebrow="Quote Memory"
            title="Estimates that get sharper with every project"
            text="Log the hours a project really took and QuoteDesk feeds them back into your catalog, so the next estimate for similar work starts closer to reality."
          />
          <div className="stats" data-reveal>
            {memory.map((m, i) => (
              <div key={m.label} className="stat-item" style={{ "--i": i }}>
                <p className="stat"><CountUp value={m.value} /></p>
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
          <div className="grid-4">
            {security.map((x, i) => (
              <article key={x.title} className="feature" data-reveal style={{ "--d": `${i * 90}ms` }}>
                <span className="icon-box light"><Icon name={x.icon} /></span>
                <h3>{x.title}</h3>
                <p className="muted">{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="section">
        <div id="cta" className="container">
          <div className="cta" data-reveal>
            <div className="cta-glow" aria-hidden="true" />
            <h2>Send your next quote before the client&apos;s coffee <em className="serif">cools.</em></h2>
            <p>
              Try the demo workspace with a sample catalog, or talk to us about plans for your team.
            </p>
            <p className="price-tag">Pricing: <strong>from ₹999/month.</strong></p>
            <div className="btn-row center">
              <a href="#top" className="btn btn-light btn-lg">Explore the demo</a>
              <a href="#top" className="btn btn-outline-light btn-lg">Sign in</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
