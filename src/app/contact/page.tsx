import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Address, OpeningHours, PhoneLink } from "@/components/ClinicInfo";
import { BookingBand, PageHero, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact us" intro="Find us on Cranbrook Road in Ilford, close to Gants Hill station." />
      <Section>
        <div className="split split--aside-main">
          <div className="contact-list">
            <section className="stack copy">
              <h2>
                <MapPin aria-hidden /> Address
              </h2>
              <p>{site.legalName}</p>
              <Address />
            </section>
            <section className="stack">
              <h2>
                <Phone aria-hidden /> Telephone
              </h2>
              <p>
                <PhoneLink />
              </p>
            </section>
            <section className="stack copy">
              <h2>
                <Clock aria-hidden /> Opening hours
              </h2>
              <OpeningHours />
            </section>
          </div>
          <iframe title="Map showing 389 Cranbrook Road, Ilford" src={site.mapEmbed} loading="lazy" className="map-frame" />
        </div>
      </Section>
      <BookingBand title="Ready to book?" />
    </>
  );
}
