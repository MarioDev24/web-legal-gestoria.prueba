"use client";

import Link from "next/link";
import { useState } from "react";

import { services } from "@/content/services";
import { site } from "@/content/site";

type Field =
  | "nombre"
  | "email"
  | "telefono"
  | "area"
  | "mensaje"
  | "consent";

type Status = { kind: "success" | "error" | "info"; message: string } | null;

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: si un bot completa este campo, no se envía nada.
    if (String(data.get("website") ?? "").trim() !== "") return;

    const values = {
      nombre: String(data.get("nombre") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      telefono: String(data.get("telefono") ?? "").trim(),
      area: String(data.get("area") ?? "").trim(),
      mensaje: String(data.get("mensaje") ?? "").trim(),
      consent: data.get("consent") === "on",
    };

    const nextErrors: Partial<Record<Field, string>> = {};
    if (values.nombre.length < 2) {
      nextErrors.nombre = "Indique su nombre para que podamos responderle.";
    }
    if (!emailPattern.test(values.email)) {
      nextErrors.email = "Revise el correo electrónico.";
    }
    if (values.mensaje.length < 20) {
      nextErrors.mensaje = "Cuéntenos brevemente el asunto (mínimo 20 caracteres).";
    }
    if (!values.consent) {
      nextErrors.consent = "Necesitamos su consentimiento para tratar la consulta.";
    }

    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      setStatus({ kind: "error", message: "Revise los campos marcados." });
      return;
    }

    setPending(true);

    if (!endpoint) {
      const subject = encodeURIComponent(
        `Consulta web${values.area ? `: ${values.area}` : ""}`,
      );
      const body = encodeURIComponent(
        `Nombre: ${values.nombre}\nCorreo: ${values.email}\nTeléfono: ${values.telefono || "No indicado"}\nÁrea: ${values.area || "No indicada"}\n\n${values.mensaje}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus({
        kind: "info",
        message: `Abrimos su programa de correo con la consulta preparada. Si no se abre, escríbanos a ${site.email} o llame al ${site.phone}.`,
      });
      setPending(false);
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("No se pudo enviar");

      form.reset();
      setStatus({
        kind: "success",
        message:
          "Recibimos su consulta. Le responderemos en horario de atención al correo indicado.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: `No pudimos enviar el formulario. Escríbanos a ${site.email} o llame al ${site.phone}.`,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      action={endpoint || undefined}
      method={endpoint ? "post" : undefined}
      noValidate
    >
      <div className="form__head">
        <h2 className="form__title" id="form-title">
          Cuéntenos su caso
        </h2>
        <p className="form__intro">
          Respondemos en horario de atención. No comparta documentación sensible
          en este primer mensaje.
        </p>
      </div>

      <div className="form__row">
        <div className={`field${errors.nombre ? " field--error" : ""}`}>
          <label htmlFor="nombre">Nombre y apellido</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.nombre)}
            aria-describedby={errors.nombre ? "nombre-error" : undefined}
          />
          {errors.nombre ? (
            <p className="field__error" id="nombre-error">
              {errors.nombre}
            </p>
          ) : null}
        </div>

        <div className={`field${errors.email ? " field--error" : ""}`}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p className="field__error" id="email-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="telefono">
            Teléfono <span className="field__hint">(opcional)</span>
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
          />
        </div>

        <div className="field">
          <label htmlFor="area">Área</label>
          <select id="area" name="area" defaultValue="">
            <option value="">Seleccione un área</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.shortTitle}
              </option>
            ))}
            <option value="Otro asunto">Otro asunto</option>
          </select>
        </div>
      </div>

      <div className={`field${errors.mensaje ? " field--error" : ""}`}>
        <label htmlFor="mensaje">Descripción del asunto</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          required
          aria-invalid={Boolean(errors.mensaje)}
          aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
        />
        {errors.mensaje ? (
          <p className="field__error" id="mensaje-error">
            {errors.mensaje}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label className="check" htmlFor="consent">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            Autorizo el tratamiento de mis datos para responder a esta consulta,
            conforme a la{" "}
            <Link href="/privacidad/">política de privacidad</Link>.
          </span>
        </label>
        {errors.consent ? (
          <p className="field__error" id="consent-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">No complete este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="btn btn--primary" type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Enviar consulta"}
      </button>

      <noscript>
        <p className="form__status form__status--error">
          Para enviar su consulta sin JavaScript, escríbanos a {site.email} o
          llame al {site.phone}.
        </p>
      </noscript>

      {status ? (
        <p
          className={`form__status${status.kind === "error" ? " form__status--error" : ""}`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
