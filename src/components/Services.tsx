/**
 * FORA DO SITE: a seção de serviços foi retirada do menu e da página.
 * O arquivo e os dados (`services`, `servicesIntro` em src/data/site.ts)
 * ficam aqui como referência para uma futura página de serviços.
 */
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { services, servicesIntro } from '../data/site';
import { ArrowUpRight, MaskLines, Pill } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="section section--ice services" id="servicos">
      <div className="container">
        <header className="services__head">
          <div>
            <Pill index={servicesIntro.index}>{servicesIntro.eyebrow}</Pill>
            <MaskLines lines={servicesIntro.title} className="t-display-2 services__title" />
          </div>
          <p className="services__note">{servicesIntro.note}</p>
        </header>

        <div className="services__body">
          <aside className="services__media">
            <div className="services__media-frame">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: EASE }}
                />
              </AnimatePresence>
              <div className="services__media-scrim" aria-hidden="true" />
              <div className="services__media-foot">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.n}
                    className="services__media-num"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {current.n}
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.keyword}
                    className="services__media-key"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="dot" aria-hidden="true" />
                    {current.keyword}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </aside>

          <div className="services__list">
            {services.map((service, i) => {
              const open = i === active;
              return (
                <div className="srv" key={service.n} data-open={open}>
                  <button
                    className="srv__head"
                    type="button"
                    aria-expanded={open}
                    aria-controls={`srv-panel-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="srv__num">{service.n}</span>
                    <span className="srv__title">{service.title}</span>
                    <span className="srv__toggle" aria-hidden="true">
                      <span className="srv__toggle-bar" />
                      <span className="srv__toggle-bar srv__toggle-bar--v" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`srv-panel-${i}`}
                        className="srv__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.6, ease: EASE }, opacity: { duration: 0.35 } }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="srv__panel-inner">
                          <p className="srv__sub">{service.sub}</p>
                          <p className="srv__desc">{service.desc}</p>
                          <ul className="srv__tags">
                            {service.tags.map((tag) => (
                              <li key={tag} className="tag">
                                {tag}
                              </li>
                            ))}
                          </ul>
                          <div className="srv__links">
                            <a className="caps-link" href="#orcamento">
                              Orçar este serviço <ArrowUpRight />
                            </a>
                            <a className="caps-link" href="#projetos">
                              Ver obras <ArrowUpRight />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
