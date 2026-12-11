import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { nav, contact, waLink } from '../data/site';
import { ArrowUpRight } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 220);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="header" data-scrolled={scrolled} data-hidden={hidden && !open} data-menu={open}>
        <div className="header__inner">
          <a className="header__logo" href="#top" aria-label="Guaporé Vidros — início">
            <img className="logo-dark" src="/img/logo-dark.png" alt="Guaporé Vidros" width={1200} height={354} />
            <img className="logo-light" src="/img/logo-light.png" alt="" width={1200} height={354} aria-hidden="true" />
          </a>

          <nav className="header__nav" aria-label="Navegação principal">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="header__link">
                <span>{item.label}</span>
                <span className="header__link-line" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="header__right">
            <a
              className="header__phone"
              href={waLink('Olá! Vim pelo site e gostaria de um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="dot" aria-hidden="true" />
              {contact.whatsappLabel}
            </a>
            <a className="header__cta" href="#orcamento">
              Pedir orçamento
              <ArrowUpRight />
            </a>
            <button
              className="header__burger"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span data-open={open} />
              <span data-open={open} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="menu__inner">
              <nav className="menu__nav" aria-label="Menu">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="menu__link"
                    onClick={() => setOpen(false)}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.18 + i * 0.07, ease: EASE }}
                  >
                    <span className="menu__num">0{i + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={20} />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="menu__foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
              >
                <div>
                  <p className="t-eyebrow menu__label">Contato</p>
                  <a href={waLink()} className="menu__foot-link" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  <a href={`mailto:${contact.email}`} className="menu__foot-link">
                    {contact.email}
                  </a>
                </div>
                <div>
                  <p className="t-eyebrow menu__label">Horário</p>
                  <p className="menu__foot-text">{contact.hours}</p>
                  <p className="menu__foot-text muted-dark">{contact.addressLines[0]}</p>
                </div>
                <a className="menu__cta" href="#orcamento" onClick={() => setOpen(false)}>
                  Pedir orçamento
                  <ArrowUpRight size={16} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
