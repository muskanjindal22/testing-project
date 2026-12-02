import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#4338ca" />
        <path d="M8 9h12M8 14h8M8 19h5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20" cy="19" r="2.4" fill="#fff" />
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
          <Link href="/#platform">Platform</Link>
          <Link href="/#channels">Integrations</Link>
          <Link href="/#team">Solutions</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="btn-row tight">
          <Link href="/#cta" className="btn btn-outline btn-sm">Contact sales</Link>
          <Link href="/#cta" className="btn btn-primary btn-sm">Dashboard</Link>
        </div>
      </nav>
    </header>
  );
}
