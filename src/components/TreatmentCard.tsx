import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/content/treatments";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const Icon = treatment.icon;
  return (
    <Link href={`/treatments/#${treatment.slug}`} className="card treatment-card">
      <Icon aria-hidden />
      <h3 className="title-card">{treatment.title}</h3>
      <span className="copy copy--small">{treatment.summary}</span>
      <span className="arrow-link">
        Read More
        <ArrowRight aria-hidden />
      </span>
    </Link>
  );
}
