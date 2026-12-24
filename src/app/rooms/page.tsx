import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container, PageHero, Placeholder } from "@/components/ui";
import { rooms } from "@/content/rooms";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Rooms" };

export default function Rooms() {
  return (
    <>
      <PageHero eyebrow="Room hire" title="Medical consultation rooms" intro={rooms.intro} />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-primary-dark">What each room includes</h2>
            <ul className="mt-6 space-y-3">
              {rooms.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-7 text-muted-foreground">{rooms.rates}</p>
            <p className="mt-2 leading-7 text-muted-foreground">{rooms.hours}</p>
            <p className="mt-6 font-semibold">
              Call us: <a href={site.phoneHref} className="text-primary underline underline-offset-4">{site.phone}</a>
            </p>
          </div>
          <Placeholder label="Consultation room photo" className="aspect-[4/3] self-start" />
        </Container>
      </section>
      <section className="border-t border-border bg-muted py-12 sm:py-16">
        <Container>
          <h2 className="text-3xl font-semibold text-primary-dark">Find us</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {rooms.travel.map((t) => (
              <section key={t.title} className="rounded-2xl border border-border bg-white p-5">
                <h3 className="font-semibold text-primary-dark">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t.text}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
