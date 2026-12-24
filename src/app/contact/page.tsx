import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Address, OpeningHours, Phones } from "@/components/ClinicInfo";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="See ways to contact us" title="Contact Us" intro="Please find us on the map below." />
      <Section>
        <div className="split split--aside-main">
          <div className="contact-list">
            <section className="stack copy">
              <h2>
                <MapPin aria-hidden /> {site.legalName}
              </h2>
              <Address />
            </section>
            <section className="stack copy">
              <h2>
                <Phone aria-hidden /> Telephone
              </h2>
              <Phones />
            </section>
            <section className="stack copy">
              <h2>
                <Clock aria-hidden /> Appointments
              </h2>
              <OpeningHours />
            </section>
          </div>
          <iframe title="Map showing 389 Cranbrook Road, Ilford" src={site.mapEmbed} loading="lazy" className="map-frame" />
        </div>
      </Section>
      <BookingBand />
    </>
  );
}
