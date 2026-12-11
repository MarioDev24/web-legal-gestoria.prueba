/**
 * Datos de la empresa.
 *
 * TODO: sustituir los marcadores de posición por los datos reales del estudio
 * antes de publicar (razón social, CUIT, dirección, teléfono, email y dominio).
 */

export type OpeningHours = {
  days: string[];
  opens: string;
  closes: string;
};

export type Site = {
  name: string;
  shortName: string;
  initials: string;
  tagline: string;
  brandTagline: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  geo: { latitude: string; longitude: string };
  hours: { label: string; time: string }[];
  openingHours: OpeningHours[];
  serviceArea: string[];
  legalNote: string;
  notice: string;
  foundedYear?: number;
};

export const site: Site = {
  name: "Gestiones Legales Asociados",
  shortName: "Gestiones Legales",
  initials: "GL",
  tagline: "Asesoría jurídica y gestoría administrativa",
  brandTagline: "Jurídico y gestoría",
  description:
    "Estudio jurídico y de gestoría administrativa en La Plata. Derecho civil, familia, laboral, fiscal, societario y trámites, con un interlocutor claro para cada asunto.",
  url: "https://gestioneslegales.example",
  email: "contacto@gestioneslegales.example",
  phone: "+54 221 000 0000",
  phoneHref: "+542210000000",
  address: {
    street: "Calle 50 N.º 000, piso 0, oficina 0",
    city: "La Plata",
    province: "Buenos Aires",
    postalCode: "B1900",
    country: "Argentina",
  },
  geo: { latitude: "-34.9215", longitude: "-57.9545" },
  hours: [
    { label: "Lunes a viernes", time: "9:00 – 18:00" },
    { label: "Sábados", time: "Con cita previa" },
  ],
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  ],
  serviceArea: ["La Plata", "City Bell", "Gonnet", "Villa Elisa", "Berisso", "Ensenada"],
  legalNote:
    "La información de este sitio no constituye asesoramiento jurídico individualizado.",
  notice:
    "Los datos de contacto, la razón social y el CUIT son marcadores de posición pendientes de sustituir por los datos reales del estudio.",
};

export const fullAddress = [
  site.address.street,
  `${site.address.city}, ${site.address.province}`,
  site.address.postalCode,
  site.address.country,
].join(", ");
