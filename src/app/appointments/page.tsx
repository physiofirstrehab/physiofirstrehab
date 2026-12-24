import type { Metadata } from "next";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { fees, info } from "@/content/appointments";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Appointments & fees" };

export default function Appointments() {
  return (
    <>
      <PageHero
        eyebrow="Appointments & fees"
        title="Flexible appointments"
        intro="We offer flexible appointments six days a week. You can refer yourself, with no doctor's referral needed."
      />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="self-start rounded-2xl border border-border bg-muted p-6">
            <h2 className="text-xl font-semibold text-primary-dark">Opening hours</h2>
            <dl className="mt-4 space-y-3">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt>{h.days}</dt>
                  <dd className="whitespace-nowrap text-right font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-primary-dark">Fees</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {fees.map((group) => (
                <section key={group.title} className="rounded-2xl border border-border p-5">
                  <h3 className="font-semibold text-primary-dark">{group.title}</h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    {group.rows.map((row) => (
                      <div key={row.label} className="flex justify-between gap-4">
                        <dt className="text-muted-foreground">{row.label}</dt>
                        <dd className="font-semibold">{row.price}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <section className="border-t border-border bg-muted py-12 sm:py-16">
        <Container className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {info.map((item) => (
            <section key={item.id} id={item.id} className="scroll-mt-24 border-t border-border pt-5">
              <h2 className="text-xl font-semibold text-primary-dark">{item.title}</h2>
              {item.body.map((p) => (
                <p key={p} className="mt-3 leading-7 text-muted-foreground">{p}</p>
              ))}
            </section>
          ))}
        </Container>
      </section>
      <CtaBand title="Ready to book?" text={`Or call us on ${site.phone}.`} />
    </>
  );
}
