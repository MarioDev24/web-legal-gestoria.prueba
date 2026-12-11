import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/breadcrumb";

type PageHeroProps = {
  title: string;
  lead?: string;
  trail: { name: string; path: string }[];
  meta?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ title, lead, trail, meta, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb trail={trail} />
        <h1 className="page-hero__title">{title}</h1>
        {lead ? <p className="page-hero__lead">{lead}</p> : null}
        {meta ? <div className="page-hero__meta">{meta}</div> : null}
        {children}
      </div>
    </section>
  );
}
