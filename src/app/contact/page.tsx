import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact us" intro="Find us on Cranbrook Road in Ilford, close to Gants Hill station." />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-8">
            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
                <MapPin aria-hidden className="size-5 text-accent" /> Address
              </h2>
              <address className="mt-2 not-italic leading-7 text-muted-foreground">
                {site.legalName}
                {site.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </section>
            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
                <Phone aria-hidden className="size-5 text-accent" /> Telephone
              </h2>
              <a href={site.phoneHref} className="mt-2 block text-primary underline underline-offset-4">{site.phone}</a>
            </section>
            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
                <Clock aria-hidden className="size-5 text-accent" /> Opening hours
              </h2>
              <dl className="mt-2 leading-7 text-muted-foreground">
                {site.hours.map((h) => (
                  <div key={h.days}>
                    <dt className="inline">{h.days}: </dt>
                    <dd className="inline">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          <iframe
            title="Map showing 389 Cranbrook Road, Ilford"
            src={site.mapEmbed}
            loading="lazy"
            className="h-96 w-full rounded-2xl border border-border lg:h-full lg:min-h-96"
          />
        </Container>
      </section>
      <CtaBand title="Ready to book?" text="No referral is needed to book with us." />
    </>
  );
}
