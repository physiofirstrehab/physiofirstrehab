import type { Metadata } from "next";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, Container, CtaBand, PageHero, Placeholder } from "@/components/ui";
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
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t) => (
              <TreatmentCard key={t.slug} treatment={t} />
            ))}
          </div>
        </Container>
      </section>
      <section className="pb-14 sm:pb-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-primary-dark">Assessment first, then treatment</h2>
            <ol className="mt-6">
              {steps.map((s) => (
                <li key={s.title} className="border-t border-border py-5">
                  <h3 className="text-lg font-semibold text-primary-dark">{s.title}</h3>
                  <p className="mt-1 leading-7 text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
            <ArrowLink href="/treatments/assessment">More about assessments</ArrowLink>
          </div>
          <Placeholder label="Treatment photo" className="aspect-[4/3] self-start" />
        </Container>
      </section>
      <CtaBand title="Ready to get started?" text="No referral is needed to book with us." />
    </>
  );
}
