import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { BookButton } from "./ui";

export function Header() {
  const links = nav.map((item) => (
    <Link key={item.href} href={item.href}>
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <Link href="/" className="logo">
          Physio First <span>Rehab</span>
        </Link>

        <nav aria-label="Main" className="site-nav">
          {links}
        </nav>

        <div className="site-header__actions">
          <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="icon-button site-header__phone">
            <Phone aria-hidden />
          </a>
          <BookButton />

          <details className="mobile-nav">
            <summary aria-label="Menu" className="icon-button">
              <Menu aria-hidden />
            </summary>
            <nav aria-label="Mobile" className="mobile-nav__panel">
              <div className="wrap">{links}</div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
