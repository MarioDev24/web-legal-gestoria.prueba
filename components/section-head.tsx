import Link from "next/link";
import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: { href: string; label: string };
  id?: string;
};

export function SectionHead({ eyebrow, title, lead, action, id }: SectionHeadProps) {
  return (
    <div className={`section-head${action ? " section-head--row" : ""}`}>
      <div className="section-head__text">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="section-head__title" id={id}>
          {title}
        </h2>
        {lead ? <p className="section-head__lead">{lead}</p> : null}
      </div>
      {action ? (
        <Link className="link-arrow" href={action.href}>
          {action.label}
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}
