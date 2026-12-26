const skillGroups = [
  {
    label: 'Linguagens',
    items: 'JavaScript, Python e C# (básico)',
  },
  {
    label: 'Front-end',
    items: 'HTML, CSS e React.js',
  },
  {
    label: 'Back-end',
    items: 'Node.js, Express, NestJS, FastAPI, MySQL e Supabase',
  },
  {
    label: 'Ferramentas',
    items: 'Git, GitHub, GitHub Actions, Docker (básico), Scrum e Kanban',
  },
];

export function About() {
  return (
    <section id="sobre" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <p className="mono-label">03 / Sobre</p>
          <h2 className="section-title">Sobre mim</h2>
        </div>

        <div className="about-grid">
          <div>
            <h3 className="about-column__title">Formação</h3>
            <p className="about-education__course">Engenharia da Computação</p>
            <p className="about-education__school">
              Universidade Federal do Recôncavo da Bahia (UFRB) — em andamento
            </p>
            <p className="about-education__bio">
              Estudante de Engenharia da Computação na UFRB e desenvolvedor na
              Recode Jr, com experiência em JavaScript, React.js, NestJS,
              Node.js e Python (FastAPI). Uso Git e GitHub no dia a dia em
              projetos em equipe e atuo também na coordenação de projetos.
            </p>
          </div>

          <div>
            <h3 className="about-column__title">Habilidades</h3>
            <div className="skills-list">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="skill-group__label">{group.label}</p>
                  <p className="skill-group__items">{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
