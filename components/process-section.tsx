import { SectionHead } from "@/components/section-head";
import { processSteps } from "@/content/team";

export function ProcessSection() {
  return (
    <section className="section section--paper" aria-labelledby="metodo-title">
      <div className="container">
        <SectionHead
          eyebrow="Cómo trabajamos"
          title="Un método sin sorpresas."
          lead="Cuatro pasos que ordenan el trabajo desde la primera conversación hasta el cierre del expediente."
          id="metodo-title"
        />

        <ol className="process__grid">
          {processSteps.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="process-step__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
