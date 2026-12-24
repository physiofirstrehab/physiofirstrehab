import { site } from "@/content/site";

export function Address({ oneLine }: { oneLine?: boolean }) {
  if (oneLine) return <address>{site.address.join(", ")}</address>;
  return (
    <address>
      {site.address.map((line) => (
        <span key={line}>
          {line}
          <br />
        </span>
      ))}
    </address>
  );
}

export function Phones() {
  return (
    <p>
      Tel: <PhoneLink />
    </p>
  );
}

export function PhoneLink({ prefix = "" }: { prefix?: string }) {
  return (
    <a href={site.phoneHref} className="text-link">
      {prefix}
      {site.phone}
    </a>
  );
}

// "rows" shows label and time on opposite sides; the default is a simple list.
export function OpeningHours({ rows }: { rows?: boolean }) {
  return (
    <dl className={rows ? "data-list" : "inline-list"}>
      {site.hours.map((h) => (
        <div key={h.days}>
          <dt>{h.days}{rows ? "" : ": "}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}
