import type { Metadata } from "next";
import { Disclosure } from "@/components/Disclosure";
import { OpenFromHash } from "@/components/OpenFromHash";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { intro, notes, treatments } from "@/content/treatments";

export const metadata: Metadata = { title: "Treatments" };

export default function Treatments() {
  return (
    <>
      <PageHero eyebrow="Chartered Physiotherapists" title="Our Treatments" intro={intro.join(" ")} />
      <Section>
        <OpenFromHash />
        <div className="disclosure-list">
          {treatments.map((t) => (
            <Disclosure key={t.slug} id={t.slug} title={t.title} summary={t.summary} icon={t.icon}>
              {t.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {t.list && (
                <>
                  <p>{t.listTitle}</p>
                  <ul>
                    {t.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </Disclosure>
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <div className="info-grid">
          {notes.map((note) => (
            <section key={note.title} id={note.id} className="stack">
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
