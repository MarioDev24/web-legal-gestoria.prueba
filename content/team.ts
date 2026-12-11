import type { ProcessStep, TeamArea } from "./types";

export const teamAreas: TeamArea[] = [
  {
    title: "Derecho civil y familia",
    description:
      "Sucesiones, contratos, locaciones, divorcios, cuidado personal y alimentos. Un enfoque que busca acuerdos sostenibles y protege el patrimonio familiar.",
    tags: ["Sucesiones", "Contratos", "Divorcios", "Alimentos"],
  },
  {
    title: "Laboral, mercantil y societario",
    description:
      "Despidos, reclamos, constitución de sociedades, pactos de socios y contratos comerciales. Prevención y defensa con criterio práctico.",
    tags: ["Despidos", "Reclamos", "SRL y SAS", "Pactos de socios"],
  },
  {
    title: "Fiscalidad y gestoría",
    description:
      "Monotributo, vencimientos, requerimientos, habilitaciones y trámites registrales. Coordinación entre el cumplimiento fiscal y la realidad administrativa del cliente.",
    tags: ["Monotributo", "Vencimientos", "Habilitaciones", "Registros"],
  },
];

export const teamIntro =
  "Un equipo multidisciplinar que coordina la parte jurídica, fiscal y administrativa de cada asunto. Cada cliente tiene un interlocutor claro y accesible.";

export const teamNote =
  "Los perfiles profesionales se publicarán cuando el estudio facilite los datos definitivos. Mientras tanto, estas son las áreas que cubre el equipo.";

export const processSteps: ProcessStep[] = [
  {
    title: "Primera conversación",
    description:
      "Escuchamos su situación y revisamos la documentación básica. Sin tecnicismos y sin compromiso de contratación.",
  },
  {
    title: "Diagnóstico y propuesta",
    description:
      "Le explicamos las vías posibles, los plazos previsibles y el costo. Recibe el alcance por escrito antes de decidir.",
  },
  {
    title: "Ejecución y seguimiento",
    description:
      "Presentamos, tramitamos y le informamos el estado del expediente con una periodicidad acordada.",
  },
  {
    title: "Cierre y próximos pasos",
    description:
      "Entregamos la documentación final, explicamos qué quedó resuelto y qué conviene prever a futuro.",
  },
];

export const values = [
  {
    title: "Un solo interlocutor",
    description:
      "La persona que toma su caso lo sigue hasta el final y responde sus consultas sin derivaciones internas.",
  },
  {
    title: "Mirada jurídica y administrativa",
    description:
      "Muchos asuntos se traban en el trámite, no en el derecho. Trabajamos las dos dimensiones con el mismo equipo.",
  },
  {
    title: "Lenguaje claro",
    description:
      "Explicamos qué se va a hacer, cuánto cuesta y qué depende de terceros. Sin promesas de resultado.",
  },
  {
    title: "Confidencialidad",
    description:
      "La información que comparte queda reservada y se trata solo para el asunto que nos encarga.",
  },
];
