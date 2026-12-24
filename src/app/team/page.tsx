import type { Metadata } from "next";
import { ArrowLink, Band, PageHero, Section } from "@/components/ui";
import { about, highlights } from "@/content/home";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Our Team" };

export default function Team() {
  return (
    <>
      <PageHero eyebrow="Our Team" title="Learn about our team" intro={highlights[2].text} />
      <Section>
        <article className="article">
          <h2>{site.legalName}</h2>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      </Section>
      <Band title="Our Treatments">
        <ArrowLink href="/treatments">Read More</ArrowLink>
      </Band>
    </>
  );
}
