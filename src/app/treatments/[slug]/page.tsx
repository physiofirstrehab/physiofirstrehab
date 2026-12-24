import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CtaBand, PageHero, Placeholder } from "@/components/ui";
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
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <article className="space-y-5 text-lg leading-8">
            {treatment.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {treatment.list && (
              <>
                <h2 className="pt-2 text-xl font-semibold text-primary-dark">{treatment.listTitle}</h2>
                <ul className="list-disc space-y-1 pl-6">
                  {treatment.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            <Placeholder label={`${treatment.title} photo`} className="aspect-video" />
          </article>
          <nav aria-label="Other treatments" className="self-start rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-primary-dark">Other treatments</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {treatments
                .filter((t) => t.slug !== slug)
                .map((t) => (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}`} className="text-primary underline underline-offset-4">
                      {t.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </Container>
      </section>
      <CtaBand title="Book an appointment" text="No referral is needed to book with us." />
    </>
  );
}
