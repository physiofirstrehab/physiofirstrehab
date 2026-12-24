import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { usefulLinks } from "@/content/links";

export const metadata: Metadata = { title: "Useful Links" };

export default function UsefulLinks() {
  return (
    <>
      <PageHero eyebrow="Links" title="Useful Links" />
      <Section>
        <div className="card-grid card-grid--two">
          {usefulLinks.map((link) => (
            <section key={link.name} className="card stack stack--tight">
              <h2 className="title-card">{link.name}</h2>
              <p>
                <Link href="/under-construction" className="text-link">
                  {link.label}
                </Link>
              </p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
