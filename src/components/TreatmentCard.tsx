import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/content/treatments";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const Icon = treatment.icon;
  return (
    <Link href={`/treatments/${treatment.slug}`} className="card treatment-card">
      <span className="treatment-card__head">
        <Icon aria-hidden />
        <h3 className="title-card">{treatment.title}</h3>
        <ArrowRight aria-hidden />
      </span>
      <span className="copy copy--small">{treatment.summary}</span>
    </Link>
  );
}
