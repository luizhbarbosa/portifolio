export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#inicio" className="brand" aria-label="Luiz Henrique — início">
          <span className="brand__mark" aria-hidden="true">
            LH
          </span>
          <span className="brand__name">Luiz Henrique</span>
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#inicio" className="site-nav__link">
            Início
          </a>
          <a href="#projetos" className="site-nav__link">
            Projetos
          </a>
          <a href="#experiencia" className="site-nav__link">
            Experiência
          </a>
          <a href="#sobre" className="site-nav__link">
            Sobre
          </a>
        </nav>

        <a href="#contato" className="btn btn--secondary site-header__cta">
          Contato <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
