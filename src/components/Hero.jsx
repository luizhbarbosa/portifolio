import fotoPerfil from '../assets/foto-de-perfil.jpeg';

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="mono-label">Portfólio / Engenharia da Computação</p>
          <h1 className="hero__title">Luiz Henrique</h1>
          <p className="hero__tagline">Do front-end ao back-end.</p>
          <p className="hero__description">
            Estudante de Engenharia da Computação na UFRB e desenvolvedor na
            Recode Jr, atuando com JavaScript, React.js, NestJS, Node.js e
            Python (FastAPI).
          </p>
          <div className="hero__actions">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos <span aria-hidden="true">↓</span>
            </a>
            <a href="#sobre" className="btn btn--secondary">
              Sobre mim
            </a>
          </div>
        </div>

        <figure className="portrait-card portrait-card--photo">
          <div className="portrait-card__media">
            <img
              src={fotoPerfil}
              alt="Foto de perfil de Luiz Henrique"
              className="portrait-card__img"
            />
          </div>
          <div className="portrait-card__frame" aria-hidden="true">
            <span className="portrait-card__corner portrait-card__corner--tl" />
            <span className="portrait-card__corner portrait-card__corner--tr" />
            <span className="portrait-card__corner portrait-card__corner--bl" />
            <span className="portrait-card__corner portrait-card__corner--br" />
          </div>
        </figure>
      </div>
    </section>
  );
}
