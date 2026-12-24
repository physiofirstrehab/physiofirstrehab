import Link from "next/link";
import { nav, site } from "@/content/site";
import { Address, OpeningHours, PhoneLink } from "./ClinicInfo";

const links = [...nav, { href: "/testimonials", label: "Testimonials" }, { href: "/useful-links", label: "Useful Links" }];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <section>
          <h2 className="site-footer__brand">{site.name}</h2>
          <p>a company by {site.legalName}</p>
        </section>
        <section>
          <h2>Contact Information</h2>
          <Address />
          <p>
            <PhoneLink />
          </p>
        </section>
        <section>
          <h2>Appointments</h2>
          <OpeningHours />
        </section>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap site-footer__bottom">
        <p>Copyright © {site.legalName} All rights reserved</p>
        <p>Demo site · v{process.env.NEXT_PUBLIC_VERSION}</p>
      </div>
    </footer>
  );
}
