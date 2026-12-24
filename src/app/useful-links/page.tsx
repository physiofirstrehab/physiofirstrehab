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
            <section key={link.name} className="card stack stack--tight">
              <h2 className="title-card">{link.name}</h2>
              <p className="copy">{link.label}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
