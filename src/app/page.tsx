import { PhoneLink } from "@/components/ClinicInfo";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, Band, BookButton, Placeholder, Section, SectionHeader } from "@/components/ui";
import { VisitBand } from "@/components/VisitBand";
import { about, highlights, partners, welcome } from "@/content/home";
import { site } from "@/content/site";
import { teaser, testimonials } from "@/content/testimonials";
import { treatments } from "@/content/treatments";

const homeCare = treatments.find((t) => t.slug === "home-care-services")!;

export default function Home() {
  return (
    <>
      <Section tone="dark">
        <div className="split split--center">
          <div className="stack">
            <p className="eyebrow">{site.location}</p>
            <h1 className="title-page">Physiotherapy and Sports Injury Clinic</h1>
            <p className="lead">{welcome}</p>
            <div className="actions">
              <BookButton label="Book Appointment" />
              <PhoneLink prefix="Tel: " />
            </div>
          </div>
          <Placeholder label="Clinic photo" />
        </div>
      </Section>

      <Section band>
        <div className="row">
          <h2 className="title-card">We are recognized by medical insurance companies</h2>
          <ul className="chip-list">
            {site.insurers.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Band tone="plain" eyebrow="Home visits" title={homeCare.title} text={homeCare.summary}>
        <ArrowLink href={`/treatments/${homeCare.slug}`}>Read More</ArrowLink>
      </Band>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Treatments"
          title="Our Treatments"
          link={<ArrowLink href="/treatments">Read More</ArrowLink>}
        />
        <div className="card-grid">
          {treatments.map((t) => (
            <TreatmentCard key={t.slug} treatment={t} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="split">
          <div className="stack">
            <p className="eyebrow">About us</p>
            <h2 className="title-section">{site.legalName}</h2>
          </div>
          <div className="stack">
            {about.map((p) => (
              <p key={p} className="copy">{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="card-grid">
          {highlights.map((h) => (
            <section key={h.href} className="card stack">
              <h2 className="title-card">{h.title}</h2>
              <p className="copy copy--small">{h.text}</p>
              <ArrowLink href={h.href}>Read More</ArrowLink>
            </section>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow={teaser}
          title="Testimonials & Comments"
          link={<ArrowLink href="/testimonials">Read testimonials</ArrowLink>}
        />
        <div className="card-grid">
          {testimonials.slice(1, 4).map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      <Section band>
        <div className="row">
          <h2 className="title-card">Our Partners</h2>
          <ul className="chip-list">
            {partners.map((p) => (
              <li key={p.name}>
                <a href={p.href}>{p.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <VisitBand />
    </>
  );
}
