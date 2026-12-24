import type { Metadata } from "next";
import { PhoneLink } from "@/components/ClinicInfo";
import { ArrowLink, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Under construction" };

// Where unfinished features (booking, placeholder links) send people for now.
export default function UnderConstruction() {
  return (
    <>
      <PageHero
        eyebrow="Coming soon"
        title="Under construction"
        intro="This part of the website is not ready yet. Please check back soon."
      />
      <Section>
        <div className="stack">
          <p>
            To book an appointment in the meantime, call us: <PhoneLink />
          </p>
          <ArrowLink href="/">Back to home</ArrowLink>
        </div>
      </Section>
    </>
  );
}
