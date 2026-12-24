import { site } from "@/content/site";
import { ArrowLink, Container } from "./ui";

export function VisitBand() {
  return (
    <section className="bg-primary-dark py-10 text-white">
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Visit our clinic in Ilford</h2>
          <p className="mt-2 text-sm text-white/75">{site.address.join(", ")}</p>
          <p className="mt-1 text-sm text-white/75">
            {site.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ArrowLink href="/contact" light>Clinic details and map</ArrowLink>
          <ArrowLink href="/appointments" light>Appointments & fees</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
