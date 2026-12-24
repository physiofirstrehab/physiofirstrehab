import { Check } from "lucide-react";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, BookButton, Container, Eyebrow, Placeholder } from "@/components/ui";
import { VisitBand } from "@/components/VisitBand";
import { site } from "@/content/site";
import { teamIntro } from "@/content/team";
import { testimonials } from "@/content/testimonials";
import { treatments } from "@/content/treatments";

const reasons = [
  { title: "No referral needed", text: "You can refer yourself. You do not need a doctor to refer you to us." },
  { title: "Registered physiotherapists", text: "Our staff are registered with the Chartered Society of Physiotherapy (MCSP) and the HCPC." },
  { title: "In clinic or at home", text: "In-clinic consultations in Ilford, and home visits for patients who cannot travel." },
  { title: "Female physiotherapist on request", text: "Your gender and religious preferences are respected in your treatment." },
];

export default function Home() {
  return (
    <>
      <section className="bg-primary-dark text-white">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <Eyebrow light>Physiotherapy in {site.location}</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Physiotherapy and rehabilitation, in clinic or at home.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              A diverse team of chartered physiotherapists providing care tailored to your individual needs, from
              musculoskeletal problems to stroke rehabilitation.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <BookButton light label="Book an appointment" />
              <a href={site.phoneHref} className="text-sm font-semibold underline underline-offset-4">
                Call {site.phone}
              </a>
            </div>
          </div>
          <Placeholder label="Clinic photo" className="aspect-[4/3] border-white/20 bg-white/10 text-white/70" />
        </Container>
      </section>

      <section className="border-b border-border bg-white py-6">
        <Container className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-lg font-semibold text-primary-dark">Private health insurance? We work with major insurers.</h2>
          <ul className="flex flex-wrap gap-2">
            {site.insurers.map((name) => (
              <li key={name} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                {name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-8">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="border-l-2 border-accent pl-4">
            <Eyebrow>Care brought to you</Eyebrow>
            <h2 className="mt-1 text-2xl font-semibold text-primary-dark">Physiotherapy at home</h2>
            <p className="mt-1 text-muted-foreground">Home visits for patients who are unable to travel to the clinic.</p>
          </div>
          <ArrowLink href="/treatments/home-visits">About home visits</ArrowLink>
        </Container>
      </section>

      <section className="bg-muted py-14 sm:py-20">
        <Container>
          <Eyebrow>Our treatments</Eyebrow>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-primary-dark sm:text-4xl">How can we help you?</h2>
            <ArrowLink href="/treatments">View all treatments</ArrowLink>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.slice(0, 6).map((t) => (
              <TreatmentCard key={t.slug} treatment={t} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-primary-dark sm:text-4xl">Care you can trust</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              We adhere to the highest standards of corporate and clinical governance, and work with all major
              insurance providers to facilitate your care.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="border-t border-border pt-4">
                <h3 className="flex items-center gap-2 font-semibold text-primary-dark">
                  <Check aria-hidden className="size-4 shrink-0 text-accent" />
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{r.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-border bg-muted py-10">
        <Container className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-primary-dark">Meet our team</h2>
            <p className="mt-2 leading-7 text-muted-foreground">{teamIntro[0]}</p>
          </div>
          <ArrowLink href="/team">Meet your physiotherapists</ArrowLink>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <Eyebrow>Testimonials</Eyebrow>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-primary-dark sm:text-4xl">In our patients’ words</h2>
            <ArrowLink href="/testimonials">Read all testimonials</ArrowLink>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </Container>
      </section>

      <VisitBand />
    </>
  );
}
