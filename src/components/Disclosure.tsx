import { ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// A dropdown: the title is always visible, the content opens on click. Plain HTML, no JavaScript needed.
export function Disclosure({
  id,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <details id={id} className="disclosure">
      <summary>
        {Icon && <Icon aria-hidden />}
        <h2 className="title-card">{title}</h2>
        <ChevronDown aria-hidden className="disclosure__chevron" />
      </summary>
      <div className="disclosure__body">{children}</div>
    </details>
  );
}
