import { PhoneLink } from "@/components/ClinicInfo";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, Band, BookButton, Placeholder, Section, SectionHeader } from "@/components/ui";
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
      <Section tone="dark">
        <div className="split split--center">
          <div className="stack">
            <p className="eyebrow">Physiotherapy in {site.location}</p>
            <h1 className="title-page">Physiotherapy and rehabilitation, in clinic or at home.</h1>
            <p className="lead">
              A diverse team of chartered physiotherapists providing care tailored to your individual needs, from
              musculoskeletal problems to stroke rehabilitation.
            </p>
            <div className="actions">
              <BookButton label="Book an appointment" />
              <PhoneLink prefix="Call " />
            </div>
          </div>
          <Placeholder label="Clinic photo" />
        </div>
      </Section>

      <Section band>
        <div className="row">
          <h2 className="title-card">Private health insurance? We work with major insurers.</h2>
          <ul className="chip-list">
            {site.insurers.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Band
        tone="plain"
        eyebrow="Care brought to you"
        title="Physiotherapy at home"
        text="Home visits for patients who are unable to travel to the clinic."
      >
        <ArrowLink href="/treatments/home-visits">About home visits</ArrowLink>
      </Band>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Our treatments"
          title="How can we help you?"
          link={<ArrowLink href="/treatments">View all treatments</ArrowLink>}
        />
        <div className="card-grid">
          {treatments.slice(0, 6).map((t) => (
            <TreatmentCard key={t.slug} treatment={t} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="split">
          <div className="stack">
            <p className="eyebrow">Why choose us</p>
            <h2 className="title-section">Care you can trust</h2>
            <p className="copy">
              We adhere to the highest standards of corporate and clinical governance, and work with all major
              insurance providers to facilitate your care.
            </p>
          </div>
          <ul className="feature-list">
            {reasons.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p className="copy copy--small">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Band title="Meet our team" text={teamIntro[0]}>
        <ArrowLink href="/team">Meet your physiotherapists</ArrowLink>
      </Band>

      <Section>
        <SectionHeader
          eyebrow="Testimonials"
          title="In our patients’ words"
          link={<ArrowLink href="/testimonials">Read all testimonials</ArrowLink>}
        />
        <div className="card-grid">
          {testimonials.slice(0, 3).map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      <VisitBand />
    </>
  );
}
