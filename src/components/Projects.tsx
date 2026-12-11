import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projectFilters, projects } from '../data/site';
import { ArrowUpRight } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('Todos');
  const [maxX, setMaxX] = useState(0);
  const [pinned, setPinned] = useState(true);

  const filtered =
    filter === 'Todos' ? projects : projects.filter((p) => p.category === filter);

  /* desativa o pin em telas pequenas */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  /* largura do trilho para calcular o deslocamento */
  useLayoutEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      setMaxX(Math.max(0, el.scrollWidth - window.innerWidth));
    };
    measure();
    const t = window.setTimeout(measure, 300);
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, [filtered.length, pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div
      className="projects"
      id="projetos"
      ref={sectionRef}
      data-pinned={pinned}
      style={pinned ? { height: `calc(100svh + ${maxX}px)` } : undefined}
    >
      <div className="projects__inner">
        <div className="container projects__top">
          <div className="projects__filters" role="tablist" aria-label="Filtrar projetos">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className="projects__filter"
                data-active={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="scroll-label">scroll</span>
        </div>

        <div className="projects__viewport">
          <motion.div
            className="projects__track"
            ref={trackRef}
            style={pinned ? { x } : undefined}
          >
            {filtered.map((project, i) => (
              <motion.article
                className="project"
                key={`${filter}-${project.n}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
              >
                <div className="project__media zoom-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project__tag">{project.category}</span>
                </div>
                <div className="project__meta">
                  <span className="t-mono-sm">
                    {project.n} — {project.year}
                  </span>
                  <span className="t-mono-sm project__place">{project.place}</span>
                </div>
                <h3 className="project__title">{project.title}</h3>
                <dl className="project__specs">
                  {project.specs.map((spec) => (
                    <div key={spec.k}>
                      <dt>{spec.k}</dt>
                      <dd>{spec.v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <div className="container projects__foot">
          <div className="projects__progress" aria-hidden="true">
            <motion.span style={{ width: pinned ? progress : '100%' }} />
          </div>
          <a className="caps-link" href="#orcamento">
            Quero uma obra assim <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}
