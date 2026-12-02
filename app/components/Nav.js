import Link from "next/link";

const links = [
  { href: "/#platform", label: "Platform" },
  { href: "/#channels", label: "Integrations" },
  { href: "/#how", label: "How it works" },
  { href: "/#team", label: "Security" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="QuoteDesk home">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="8" fill="currentColor" />
        <path d="M8 9h12M8 14h8M8 19h5" stroke="var(--logo-ink, #fff)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20" cy="19" r="2.4" fill="var(--accent-2)" />
      </svg>
      QuoteDesk
    </Link>
  );
}

export default function Nav() {
  return (
    <header className="nav">
      <nav className="container nav-inner">
        <Logo />
        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link href="/#cta" className="btn btn-ghost btn-sm">Contact sales</Link>
          <Link href="/#cta" className="btn btn-primary btn-sm">Dashboard</Link>
        </div>
        <details className="nav-menu">
          <summary aria-label="Open menu">
            <span /><span />
          </summary>
          <div className="nav-menu-panel">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/#cta" className="btn btn-primary">Dashboard</Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
