import type { Metadata } from "next";
import { Address, OpeningHours, Phones } from "@/components/ClinicInfo";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { fees, info, intro } from "@/content/appointments";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Appointments" };

export default function Appointments() {
  return (
    <>
      <PageHero eyebrow="Flexible appointments" title="Appointments" intro={intro} />
      <Section>
        <div className="split split--aside-main">
          <div className="stack">
            <section className="card card--muted stack">
              <h2 className="title-band">We are open</h2>
              <OpeningHours rows />
            </section>
            <section className="card stack copy">
              <h2 className="title-card">Contact Information</h2>
              <p>
                {site.name} a company by {site.legalName}
              </p>
              <Address />
              <Phones />
            </section>
          </div>
          <section className="stack">
            <h2 className="title-section">Fees</h2>
            <div className="card-grid card-grid--two">
              {fees.map((group) => (
                <section key={group.title} className="card stack">
                  <h3>{group.title}</h3>
                  <dl className="data-list data-list--compact">
                    {group.rows.map((row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.price}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </section>
        </div>
      </Section>
      <Section tone="muted">
        <div className="info-grid">
          {info.map((item) => (
            <section key={item.id} id={item.id} className="stack">
              <h2 className="title-band">{item.title}</h2>
              {item.body.map((p) => (
                <p key={p} className="copy">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </Section>
      <BookingBand />
    </>
  );
}
