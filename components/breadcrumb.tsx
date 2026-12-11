import Link from "next/link";

type Trail = { name: string; path: string }[];

export function Breadcrumb({ trail }: { trail: Trail }) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="breadcrumb">
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={item.path}>
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.path}>{item.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
