import Link from "next/link";

import { Icon } from "@/components/icon";

export default function NotFound() {
  return (
    <section className="error-page">
      <div className="container">
        <p className="error-page__code" aria-hidden="true">
          404
        </p>
        <h1 className="error-page__title">No encontramos esta página</h1>
        <p className="error-page__text">
          Puede que el enlace esté mal escrito o que la página se haya movido. Si
          buscaba información sobre un área de práctica, empiece por el listado de
          servicios.
        </p>
        <div className="error-page__actions">
          <Link className="btn btn--primary" href="/">
            Volver al inicio
            <Icon name="arrow-right" size={18} />
          </Link>
          <Link className="btn btn--ghost" href="/servicios/">
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
