import { site } from "@/content/site";
import { ArrowLink, Band } from "./ui";

export function VisitBand() {
  const hours = site.hours.map((h) => `${h.days} ${h.time}`).join(" · ");
  return (
    <Band
      tone="dark"
      title="Visit our clinic in Ilford"
      text={
        <>
          {site.address.join(", ")}
          <br />
          {hours}
        </>
      }
    >
      <div className="actions">
        <ArrowLink href="/contact">Clinic details and map</ArrowLink>
        <ArrowLink href="/appointments">Appointments & fees</ArrowLink>
      </div>
    </Band>
  );
}
