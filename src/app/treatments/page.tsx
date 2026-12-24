import type { Metadata } from "next";
import { TreatmentCard } from "@/components/TreatmentCard";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { intro, notes, treatments } from "@/content/treatments";

export const metadata: Metadata = { title: "Treatments" };

export default function Treatments() {
  return (
    <>
      <PageHero eyebrow="Chartered Physiotherapists" title="Our Treatments" intro={intro.join(" ")} />
      <Section>
        <div className="card-grid">
          {treatments.map((t) => (
            <TreatmentCard key={t.slug} treatment={t} />
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <div className="info-grid">
          {notes.map((note) => (
            <section key={note.title} className="stack">
              <h2 className="title-band">{note.title}</h2>
              <p className="copy">{note.text}</p>
            </section>
          ))}
        </div>
      </Section>
      <BookingBand />
    </>
  );
}
