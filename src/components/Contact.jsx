export function Contact() {
  return (
    <section id="contato" className="contact-section">
      <div className="container">
        <p className="mono-label">04 / Contato</p>
        <h2 className="contact-section__title">Vamos conversar?</h2>
        <p className="contact-section__text">
          Cruz das Almas, BA — para trocar ideias ou falar sobre um projeto.
        </p>

        <div className="contact-section__actions">
          <a
            href="mailto:luizhsbarbosa598@gmail.com"
            className="btn btn--outline-light"
          >
            E-mail <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/luizhbarbosa"
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline-light"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://www.linkedin.com/in/luiz-henrique-dos-santos-barbosa-11a69a271"
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline-light"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
