import type { Metadata } from "next";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = { title: "Testimonials" };

export default function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="In our patients’ words"
        intro="What our valued patients are saying about our treatments and services."
      />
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
