import Link from "next/link";

import { site } from "@/content/site";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label={`${site.name}, inicio`}>
      <span className="brand__mark" aria-hidden="true">
        {site.initials}
      </span>
      <span className="brand__text">
        <span className="brand__name">{site.name}</span>
        <span className="brand__tag">{site.brandTagline}</span>
      </span>
    </Link>
  );
}
