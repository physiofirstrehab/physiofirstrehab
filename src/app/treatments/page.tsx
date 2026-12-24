import type { Metadata } from "next";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, BookingBand, PageHero, Placeholder, Section } from "@/components/ui";
import { treatments } from "@/content/treatments";

export const metadata: Metadata = { title: "Treatments" };

const steps = [
  { title: "Understand the problem", text: "We discuss your condition with you and carefully examine the nature of your problem." },
  { title: "Decide the right approach", text: "We decide whether physiotherapy alone or a combination with sports rehabilitation is appropriate." },
  { title: "A programme tailored to you", text: "Only then is a treatment programme tailored to your needs put in place." },
];

export default function Treatments() {
  return (
    <>
      <PageHero
        eyebrow="Our treatments"
        title="What can we help you with?"
        intro="We use a wide range of manual techniques such as mobilisations, spinal and peripheral manipulation, massage and exercise therapy, aided by electrotherapy equipment."
      />
      <Section>
        <div className="card-grid">
          {treatments.map((t) => (
            <TreatmentCard key={t.slug} treatment={t} />
          ))}
        </div>
      </Section>
      <Section>
        <div className="split">
          <div className="stack">
            <h2 className="title-section">Assessment first, then treatment</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3 className="title-card">{s.title}</h3>
                  <p className="copy">{s.text}</p>
                </li>
              ))}
            </ol>
            <ArrowLink href="/treatments/assessment">More about assessments</ArrowLink>
          </div>
          <Placeholder label="Treatment photo" />
        </div>
      </Section>
      <BookingBand />
    </>
  );
}
