import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// A dropdown for longer text: the title and a one-line summary stay visible, the rest opens on click.
// Plain HTML, no JavaScript needed. Short text should not use this; show it directly.
export function Disclosure({
  id,
  title,
  summary,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  summary?: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <details id={id} className="disclosure">
      <summary>
        {Icon && <Icon aria-hidden />}
        <span className="disclosure__heading">
          <h2 className="title-card">{title}</h2>
          {summary && <span className="copy copy--small">{summary}</span>}
        </span>
        <ChevronDown aria-hidden className="disclosure__chevron" />
      </summary>
      <div className="disclosure__body">{children}</div>
    </details>
  );
}
