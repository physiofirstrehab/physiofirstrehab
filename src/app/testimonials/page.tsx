import type { Metadata } from "next";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { intro, testimonials } from "@/content/testimonials";

export const metadata: Metadata = { title: "Testimonials" };

export default function Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="Testimonials & Comments" intro={intro} />
      <Section>
        <div className="card-grid card-grid--two">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>
      <BookingBand />
    </>
  );
}
