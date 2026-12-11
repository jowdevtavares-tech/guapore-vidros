import { contact, footerLinks, waLink } from '../data/site';
import { ArrowUpRight } from './ui';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              className="footer__logo"
              src="/img/logo-light.png"
              alt="Guaporé Vidros"
              width={1200}
              height={354}
              loading="lazy"
            />
            <p className="footer__desc">
              Vidro sob medida — temperado, laminado, box, espelho, fachada e guarda-corpo.
              Feito do jeito certo, por uma equipe só.
            </p>
            <div className="footer__socials">
              <a
                href={waLink('Olá! Vim pelo site.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a href={`mailto:${contact.email}`}>E-mail</a>
              <a href="#orcamento">Orçamento</a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Empresa">
            <p className="t-eyebrow footer__col-title">Empresa</p>
            <ul>
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col" id="orcamento">
            <p className="t-eyebrow footer__col-title">Contato</p>
            <ul>
              {contact.addressLines.map((line) => (
                <li key={line}>
                  <span>{line}</span>
                </li>
              ))}
              <li>
                <span>{contact.hours}</span>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a className="footer__contact-cta" href="#orcamento">
                  Pedir orçamento <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__pages">
          <span className="t-eyebrow footer__pages-label">Páginas</span>
          <div className="footer__pages-links">
            <a href="#top">Início</a>
            <a href="#projetos">Projetos</a>
            <a href="#processo">Como funciona</a>
            <a href="#faq">Dúvidas</a>
          </div>
        </div>

        <div className="footer__big" aria-hidden="true">
          <span className="t-footer">
            EXIJA&nbsp;<span className="word-blindex">BLINDEX</span>
          </span>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Guaporé Vidros. Todos os direitos reservados.</p>
          <div className="footer__bottom-links">
            <a href="#top">Voltar ao topo</a>
            <a href="#orcamento">Pedir orçamento</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
