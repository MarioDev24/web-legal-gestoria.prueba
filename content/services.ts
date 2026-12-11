import type { Service } from "./types";

/**
 * Áreas de práctica.
 *
 * Criterio editorial: lenguaje llano, sin promesas de resultado, sin cifras ni
 * especializaciones que no estén verificadas. Cada área incluye un FAQ breve que
 * se muestra en la página de detalle y alimenta el JSON-LD FAQPage.
 */
export const services: Service[] = [
  {
    slug: "derecho-civil",
    title: "Derecho civil y sucesiones",
    shortTitle: "Civil y sucesiones",
    summary:
      "Sucesiones, contratos, propiedad horizontal y reclamos civiles, con un plan claro desde la primera reunión.",
    lead: "Ordenamos el patrimonio y las relaciones civiles que más peso tienen en la vida diaria.",
    intro:
      "Revisamos la documentación, identificamos los plazos y le explicamos qué opciones existen antes de iniciar cualquier trámite o reclamo. Si el asunto admite un acuerdo, lo exploramos; si requiere intervención judicial, preparamos el caso con rigor y sin dilaciones.",
    audience:
      "Familias que deben resolver una sucesión, propietarios, inquilinos y personas que necesitan firmar un contrato con garantías o reclamar un derecho.",
    bullets: [
      "Sucesiones y declaratorias de herederos",
      "Compraventas, locaciones y contratos civiles",
      "Conflictos en consorcios de propietarios",
      "Reclamos por daños y perjuicios",
    ],
    icon: "civil",
    faq: [
      {
        question: "¿Cuándo conviene iniciar una sucesión?",
        answer:
          "Cuando existe un fallecimiento y hay bienes, cuentas o vehículos que deben transferirse. No hace falta esperar a una venta: ordenar la sucesión permite disponer de los bienes con seguridad jurídica y evita costos mayores con el tiempo.",
      },
      {
        question: "¿Puedo firmar una compraventa sin escribano?",
        answer:
          "La escritura traslativa de dominio de un inmueble requiere intervención notarial. Nuestro trabajo es revisar el contrato, los antecedentes de dominio y las condiciones antes de la firma, y coordinar el trámite con la escribanía.",
      },
    ],
    seo: {
      title: "Derecho civil y sucesiones en La Plata",
      description:
        "Sucesiones, contratos, propiedad horizontal y reclamos civiles en La Plata. Revisamos su caso y le explicamos los pasos con claridad.",
    },
  },
  {
    slug: "derecho-de-familia",
    title: "Derecho de familia",
    shortTitle: "Familia",
    summary:
      "Divorcios, cuidado personal, alimentos y acuerdos familiares, con un enfoque que prioriza el diálogo.",
    lead: "Acompañamiento jurídico en decisiones sensibles, con criterio y sin agregar conflicto.",
    intro:
      "Cada familia tiene su historia y sus tiempos. Escuchamos, ordenamos la información relevante y proponemos una estrategia realista: primero el acuerdo posible y, si no hay margen, la vía judicial mejor preparada.",
    audience:
      "Parejas que se separan, familias con hijos menores y personas que necesitan revisar una cuota alimentaria o regularizar el cuidado de los hijos.",
    bullets: [
      "Divorcios de mutuo acuerdo y contenciosos",
      "Cuidado personal, régimen de comunicación y alimentos",
      "Modificación y ejecución de acuerdos",
      "Liquidación de la comunidad de bienes",
    ],
    icon: "familia",
    faq: [
      {
        question: "¿Hace falta estar de acuerdo para divorciarse?",
        answer:
          "No. El divorcio puede solicitarse de forma unilateral. El acuerdo entre las partes es necesario para los efectos que se pactan, como la distribución de bienes, no para disolver el vínculo.",
      },
      {
        question: "¿Cómo se fija la cuota alimentaria?",
        answer:
          "Se pondera el interés superior del niño, los ingresos y gastos de cada progenitor y las necesidades concretas. Reunimos la prueba necesaria y proponemos una cifra fundada, revisable si cambian las circunstancias.",
      },
    ],
    seo: {
      title: "Derecho de familia en La Plata",
      description:
        "Divorcios, cuidado personal, alimentos y acuerdos familiares en La Plata. Un enfoque cercano, ordenado y orientado al acuerdo.",
    },
  },
  {
    slug: "derecho-laboral",
    title: "Derecho laboral",
    shortTitle: "Laboral",
    summary:
      "Despidos, diferencias salariales y negociación de salidas, con una lectura práctica de los plazos.",
    lead: "Defendemos sus derechos como trabajador o revisamos las relaciones laborales de su empresa.",
    intro:
      "Los reclamos laborales tienen plazos cortos y requieren pruebas ordenadas. Analizamos la situación, calculamos los importes que podrían corresponder y explicamos las consecuencias de cada camino antes de presentar una intimación o una demanda.",
    audience:
      "Trabajadores registrados o no registrados y empleadores que necesitan revisar contratos, liquidaciones o procedimientos internos.",
    bullets: [
      "Despidos, indemnizaciones y certificaciones laborales",
      "Diferencias salariales y horas no abonadas",
      "Trabajo no registrado y regularización",
      "Negociación de salidas y acuerdos",
    ],
    icon: "laboral",
    faq: [
      {
        question: "¿Cuánto tiempo tengo para reclamar?",
        answer:
          "Los plazos dependen del tipo de crédito y de la instancia. En materia laboral suelen ser breves, por lo que conviene consultar con la documentación a mano: recibos, contratos, mensajes y registros de asistencia.",
      },
      {
        question: "¿Puedo reclamar si nunca estuve registrado?",
        answer:
          "Sí, es posible. Se analiza la prueba de la relación laboral —testigos, transferencias, mensajes, uniformes— y se encuadra el reclamo en el régimen que corresponda.",
      },
    ],
    seo: {
      title: "Derecho laboral en La Plata",
      description:
        "Despidos, diferencias salariales, trabajo no registrado y negociación de salidas en La Plata. Consulta con documentación y plazos claros.",
    },
  },
  {
    slug: "fiscal-y-contable",
    title: "Fiscal y contable",
    shortTitle: "Fiscal y contable",
    summary:
      "Monotributo, obligaciones mensuales y requerimientos, coordinados con la realidad administrativa de su actividad.",
    lead: "Cumplimiento fiscal ordenado, sin sorpresas y con explicaciones en lenguaje llano.",
    intro:
      "Llevamos el calendario de vencimientos, revisamos la categorización y respondemos requerimientos con la documentación respaldatoria. Cuando un trámite fiscal depende de una cuestión societaria o registral, lo coordinamos dentro del mismo equipo.",
    audience:
      "Monotributistas, profesionales independientes, comercios y pymes que necesitan ordenar sus obligaciones y anticipar vencimientos.",
    bullets: [
      "Alta, recategorización y exclusión del monotributo",
      "Declaraciones juradas y vencimientos mensuales",
      "Requerimientos y notificaciones",
      "Organización contable y documental",
    ],
    icon: "fiscal",
    faq: [
      {
        question: "¿Trabajan con monotributistas?",
        answer:
          "Sí. Acompañamos el alta, la recategorización anual y el seguimiento de vencimientos, y explicamos qué comprobantes conviene conservar para respaldar la actividad.",
      },
      {
        question: "¿Se pueden regularizar deudas anteriores?",
        answer:
          "Depende del régimen vigente y del tipo de obligación. Revisamos la situación, verificamos las notificaciones recibidas y evaluamos los planes de pago disponibles antes de proponer una alternativa.",
      },
    ],
    seo: {
      title: "Asesoría fiscal y contable en La Plata",
      description:
        "Monotributo, vencimientos, requerimientos y organización contable en La Plata. Ordenamos sus obligaciones fiscales con explicaciones claras.",
    },
  },
  {
    slug: "derecho-mercantil",
    title: "Derecho mercantil y societario",
    shortTitle: "Mercantil",
    summary:
      "Constitución de sociedades, pactos de socios y contratos comerciales, con foco en prevenir conflictos.",
    lead: "Estructura jurídica para que su proyecto crezca con reglas claras.",
    intro:
      "Las decisiones societarias tomadas a tiempo evitan conflictos costosos. Revisamos la estructura, los acuerdos entre socios y los contratos con proveedores o clientes, y dejamos por escrito quién decide qué y cómo se resuelven las diferencias.",
    audience:
      "Emprendedores, sociedades en formación y pymes que necesitan ordenar su gobierno societario o revisar contratos relevantes.",
    bullets: [
      "Constitución de SRL y SAS",
      "Pactos de socios y acuerdos de gobierno",
      "Contratos comerciales y de servicios",
      "Cesiones y reorganizaciones societarias",
    ],
    icon: "mercantil",
    faq: [
      {
        question: "¿Conviene una SRL o una SAS?",
        answer:
          "Depende del proyecto, de los socios y de la forma de financiamiento prevista. Comparamos ambos regímenes en costos, administración y salida antes de decidir, y dejamos la decisión documentada.",
      },
      {
        question: "¿Es necesario un pacto de socios?",
        answer:
          "No es obligatorio, pero reduce la incertidumbre ante desacuerdos, ingreso de nuevos socios o salidas. Bien redactado, evita litigios y ordena la toma de decisiones.",
      },
    ],
    seo: {
      title: "Derecho mercantil y societario en La Plata",
      description:
        "Constitución de SRL y SAS, pactos de socios y contratos comerciales en La Plata. Prevención y estructura jurídica para su proyecto.",
    },
  },
  {
    slug: "gestoria-administrativa",
    title: "Gestoría y trámites administrativos",
    shortTitle: "Gestoría",
    summary:
      "Habilitaciones, trámites registrales y certificaciones, con seguimiento de cada expediente.",
    lead: "La parte administrativa en orden, para que usted dedique el tiempo a su actividad.",
    intro:
      "Conocemos el recorrido de los expedientes y los requisitos que suelen demorar un trámite. Preparamos la documentación completa, presentamos y hacemos seguimiento hasta la resolución, informando cada avance.",
    audience:
      "Comercios, profesionales y particulares que necesitan habilitar una actividad, regularizar documentación o realizar trámites ante organismos provinciales y municipales.",
    bullets: [
      "Habilitaciones comerciales y certificados municipales",
      "Trámites ante ARBA y organismos provinciales",
      "Inscripciones y presentaciones registrales",
      "Legalizaciones, poderes y certificaciones",
    ],
    icon: "gestoria",
    faq: [
      {
        question: "¿Se encargan del seguimiento del expediente?",
        answer:
          "Sí. Cada expediente tiene un responsable y acordamos una periodicidad de informe. Si aparece un requisito nuevo, se lo comunicamos junto con la alternativa disponible.",
      },
      {
        question: "¿Pueden tramitar en mi nombre?",
        answer:
          "En muchos casos se requiere un poder o una autorización específica. Revisamos qué instrumento corresponde y lo preparamos antes de presentar la solicitud.",
      },
    ],
    seo: {
      title: "Gestoría y trámites en La Plata",
      description:
        "Habilitaciones comerciales, trámites ante ARBA, presentaciones registrales y legalizaciones en La Plata, con seguimiento de cada expediente.",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceSlugs = services.map((service) => service.slug);
