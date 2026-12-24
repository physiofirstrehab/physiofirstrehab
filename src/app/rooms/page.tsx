import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PhoneLink } from "@/components/ClinicInfo";
import { PageHero, Placeholder, Section, SectionHeader } from "@/components/ui";
import { rooms } from "@/content/rooms";

export const metadata: Metadata = { title: "Rooms" };

export default function Rooms() {
  return (
    <>
      <PageHero eyebrow="Room hire" title="Medical consultation rooms" intro={rooms.intro} />
      <Section>
        <div className="split">
          <div className="stack">
            <h2 className="title-section">What each room includes</h2>
            <ul className="check-list">
              {rooms.features.map((f) => (
                <li key={f}>
                  <Check aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <p className="copy">{rooms.rates}</p>
            <p className="copy">{rooms.hours}</p>
            <p>
              Call us: <PhoneLink />
            </p>
          </div>
          <Placeholder label="Consultation room photo" />
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeader eyebrow="Getting here" title="Find us" />
        <div className="card-grid">
          {rooms.travel.map((t) => (
            <section key={t.title} className="card stack">
              <h3 className="title-card">{t.title}</h3>
              <p className="copy copy--small">{t.text}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
