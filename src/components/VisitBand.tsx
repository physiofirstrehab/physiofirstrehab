import { site } from "@/content/site";
import { ArrowLink, Band } from "./ui";

export function VisitBand() {
  const hours = site.hours.map((h) => `${h.days} ${h.time}`).join(" · ");
  return (
    <Band
      tone="dark"
      centred
      title="Contact Information"
      text={
        <>
          {site.address.join(", ")}
          <br />
          {hours}
        </>
      }
    >
      <div className="actions">
        <ArrowLink href="/contact">Contact Us</ArrowLink>
        <ArrowLink href="/appointments">Appointments</ArrowLink>
      </div>
    </Band>
  );
}
