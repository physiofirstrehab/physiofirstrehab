import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <section>
          <h2 className="text-lg font-semibold">{site.name}</h2>
          <p className="mt-2 text-sm text-white/70">A company by {site.legalName}</p>
        </section>
        <section>
          <h2 className="text-sm font-semibold">Visit us</h2>
          <address className="mt-2 text-sm not-italic leading-6 text-white/70">
            {site.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <a href={site.phoneHref} className="mt-2 block text-white underline underline-offset-4">
              {site.phone}
            </a>
          </address>
        </section>
        <section>
          <h2 className="text-sm font-semibold">Opening hours</h2>
          <dl className="mt-2 text-sm leading-6 text-white/70">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="inline">{h.days}: </dt>
                <dd className="inline">{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-2 space-y-1 text-sm text-white/70">
            {[...nav, { href: "/testimonials", label: "Testimonials" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-wrap justify-between gap-2 border-t border-white/15 py-5 text-xs text-white/60">
        <p>© {site.legalName}</p>
        <p>Demo site · v{process.env.NEXT_PUBLIC_VERSION}</p>
      </Container>
    </footer>
  );
}
