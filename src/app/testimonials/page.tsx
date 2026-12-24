import type { Metadata } from "next";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Container, CtaBand, PageHero } from "@/components/ui";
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
      <section className="py-12 sm:py-16">
        <Container className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </Container>
      </section>
      <CtaBand title="Ready to get started?" text="No referral is needed to book with us." />
    </>
  );
}
