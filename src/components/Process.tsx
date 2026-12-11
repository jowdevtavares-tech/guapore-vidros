import { processIntro, processSteps } from '../data/site';
import { MaskLines, Pill, Reveal } from './ui';

export default function Process() {
  return (
    <section className="section section--white process" id="processo">
      <div className="container">
        <header className="process__head">
          <div>
            <Pill index={processIntro.index}>{processIntro.eyebrow}</Pill>
            <MaskLines lines={processIntro.title} className="t-display-2 process__title" />
          </div>
          <p className="process__note">{processIntro.note}</p>
        </header>

        <div className="process__grid">
          {processSteps.map((step, i) => (
            <Reveal className="step" key={step.n} delay={i * 0.08}>
              <span className="step__dot" aria-hidden="true" />
              <p className="step__when t-eyebrow">{step.when}</p>
              <h3 className="step__title">
                <span className="step__num">{step.n}</span>
                {step.title}
              </h3>
              <p className="step__desc">{step.desc}</p>
              <p className="step__deliverable">
                <span className="dot" aria-hidden="true" />
                {step.deliverable}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
