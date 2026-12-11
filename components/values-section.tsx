import { values } from "@/content/team";

export function ValuesSection() {
  return (
    <section className="section section--ink" aria-labelledby="valores-title">
      <div className="container values">
        <div>
          <p className="eyebrow">Por qué elegirnos</p>
          <h2 className="values__title" id="valores-title">
            Derecho y gestión administrativa en el mismo equipo.
          </h2>
          <p className="values__text">
            Muchos asuntos no se traban en el derecho, sino en el trámite.
            Trabajamos las dos dimensiones juntas para que usted no tenga que
            coordinar despachos distintos ni repetir su historia en cada puerta.
          </p>
          <p className="values__note">
            No prometemos resultados: explicamos el camino, los plazos posibles y
            lo que depende de terceros.
          </p>
        </div>

        <ul className="values__grid">
          {values.map((value) => (
            <li className="value" key={value.title}>
              <h3 className="value__title">{value.title}</h3>
              <p className="value__text">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
