import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBand, PageHero, Placeholder, Section } from "@/components/ui";
import { treatments } from "@/content/treatments";

type Props = PageProps<"/treatments/[slug]">;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: treatments.find((t) => t.slug === slug)?.title };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const treatment = treatments.find((t) => t.slug === slug);
  if (!treatment) notFound();

  return (
    <>
      <PageHero eyebrow="Treatments" title={treatment.title} intro={treatment.summary} />
      <Section>
        <div className="split split--main-aside">
          <article className="article">
            {treatment.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {treatment.list && (
              <>
                <h2>{treatment.listTitle}</h2>
                <ul>
                  {treatment.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            <Placeholder label={`${treatment.title} photo`} wide />
          </article>
          <nav aria-label="Other treatments" className="card stack">
            <h2 className="title-card">Other treatments</h2>
            <ul className="link-list">
              {treatments
                .filter((t) => t.slug !== slug)
                .map((t) => (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}`} className="text-link">
                      {t.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </Section>
      <BookingBand title="Book an appointment" />
    </>
  );
}
