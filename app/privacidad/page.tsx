import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Política de privacidad",
  description:
    "Cómo se tratan los datos personales enviados a través de este sitio y cómo ejercer los derechos de acceso, rectificación y supresión.",
  path: "/privacidad/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Privacidad", path: "/privacidad/" },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Política de privacidad"
        lead="Qué datos se recogen, para qué se usan y cómo puede ejercer sus derechos."
        trail={trail}
      />

      <section className="section">
        <div className="container">
          <div className="legal">
            <p className="note">
              Plantilla pendiente de revisión. Complete los datos del responsable
              del tratamiento y del proveedor de hosting antes de publicar. El
              texto debe ser revisado por un profesional.
            </p>

            <h2>1. Responsable del tratamiento</h2>
            <p>
              <strong>[Razón social pendiente]</strong>, con domicilio en{" "}
              {site.address.street}, {site.address.city}, {site.address.province},{" "}
              {site.address.country}, CUIT <strong>[CUIT pendiente]</strong>, es
              responsable de los datos personales que se reciben a través de este
              sitio.
            </p>

            <h2>2. Datos que se recogen</h2>
            <ul>
              <li>
                Datos que usted envía en el formulario de contacto: nombre, correo
                electrónico, teléfono (opcional), área de interés y descripción del
                asunto.
              </li>
              <li>
                Datos técnicos mínimos registrados por el servidor que aloja el
                sitio, necesarios para la seguridad y el funcionamiento del
                servicio.
              </li>
            </ul>
            <p>
              No se solicitan datos sensibles ni documentación en el primer
              contacto. Le pedimos que no incluya en el mensaje información médica,
              bancaria ni documentos de identidad.
            </p>

            <h2>3. Finalidad y base legal</h2>
            <p>
              Los datos se utilizan exclusivamente para responder a su consulta,
              coordinar una reunión y, si decide contratar, gestionar la relación
              profesional. La base legal es su consentimiento, prestado al marcar
              la casilla del formulario.
            </p>

            <h2>4. Conservación</h2>
            <p>
              Las consultas se conservan durante el tiempo necesario para
              atenderlas y, si no derivan en una relación profesional, se eliminan
              en un plazo razonable. Los datos vinculados a un expediente se
              conservan según los plazos legales y profesionales aplicables.
            </p>

            <h2>5. Destinatarios</h2>
            <p>
              No se ceden datos a terceros con fines publicitarios. Pueden acceder
              a ellos los proveedores que prestan servicios técnicos necesarios
              —hosting y servicio de envío de formularios— bajo sus propias
              obligaciones de confidencialidad.
            </p>

            <h2>6. Sus derechos</h2>
            <p>
              Puede solicitar el acceso, la rectificación, la actualización o la
              supresión de sus datos escribiendo a{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. También puede
              presentar una solicitud ante la Dirección Nacional de Protección de
              Datos Personales, en los términos de la Ley 25.326.
            </p>

            <h2>7. Seguridad</h2>
            <p>
              Se aplican medidas técnicas y organizativas razonables para proteger
              la información. Ningún sistema es infalible: si detecta un uso
              indebido de sus datos, comuníquelo de inmediato al correo indicado.
            </p>

            <h2>8. Cookies</h2>
            <p>
              Este sitio no utiliza cookies de análisis, publicidad ni
              seguimiento. Puede consultar el detalle en la{" "}
              <Link href="/cookies/">política de cookies</Link>.
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
