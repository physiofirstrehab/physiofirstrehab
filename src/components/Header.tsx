import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { BookButton, Container } from "./ui";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <Container className="flex h-16 items-center justify-between gap-2">
        <Link href="/" className="font-heading text-base font-bold whitespace-nowrap text-primary-dark sm:text-lg">
          Physio First <span className="font-normal text-accent">Rehab</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="hidden size-11 items-center justify-center rounded-full text-primary hover:bg-muted sm:flex"
          >
            <Phone aria-hidden className="size-5" />
          </a>
          <BookButton />

          <details className="lg:hidden">
            <summary
              aria-label="Menu"
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full hover:bg-muted [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden className="size-6" />
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-16 border-b border-border bg-white">
              <Container className="flex flex-col py-2">
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} className="border-b border-border py-3 font-medium last:border-0">
                    {item.label}
                  </Link>
                ))}
              </Container>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
