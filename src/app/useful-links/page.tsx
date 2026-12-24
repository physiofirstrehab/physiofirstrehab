import type { Metadata } from "next";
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
            <section key={link.href} className="card stack stack--tight">
              <h2 className="title-card">{link.name}</h2>
              <p>
                <a href={link.href} className="text-link">{link.label}</a>
              </p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
