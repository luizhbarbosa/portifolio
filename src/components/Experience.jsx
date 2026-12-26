const experiences = [
  {
    id: 'recode-jr',
    org: 'Recode Jr',
    meta: 'Empresa júnior de tecnologia da UFRB · Cruz das Almas, BA',
    period: 'set/2023 — atual',
    roles: [
      {
        title: 'Diretor de Projetos',
        period: 'jan/2026 — jan/2027',
        bullets: [
          'Coordeno projeto web com NestJS e React, organizando tarefas e entregas da equipe com metodologias ágeis (Scrum/Kanban).',
          'Participo do desenvolvimento full stack e acompanho a qualidade técnica das entregas.',
          'Diante de prazos apertados, mudei o formato de organização dos projetos e, depois de cerca de dois meses, as entregas passaram a sair mais rápido.',
        ],
      },
      {
        title: 'Desenvolvedor de Software',
        period: 'dez/2023 — dez/2026',
        bullets: [
          'Desenvolvi aplicações web com JavaScript, React.js e Node.js, usando Git e GitHub para versionamento e colaboração.',
          'Apoiei a preparação e a organização de aulas de JavaScript para trainees.',
        ],
      },
      {
        title: 'Trainee',
        period: 'set/2023 — dez/2023',
        bullets: [],
      },
    ],
  },
  {
    id: 'synergy-4-tech',
    org: 'Synergy 4 Tech',
    meta: 'Colaboração pontual',
    period: 'out/2025 — jun/2026',
    roles: [
      {
        title: 'Desenvolvedor',
        period: 'out/2025 — jun/2026',
        bullets: [
          'Colaborei pontualmente no desenvolvimento de projeto em C#, em equipe.',
        ],
      },
    ],
  },
  {
    id: 'kalmoveis',
    org: 'Kalmoveis',
    meta: 'Vínculo CLT',
    period: 'desde fevereiro — atual',
    roles: [
      {
        title: 'Administrador',
        period: 'desde fevereiro — atual',
        bullets: [],
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <p className="mono-label">02 / Experiência</p>
          <h2 className="section-title">Experiência</h2>
        </div>

        <div className="experience-list">
          {experiences.map((item) => (
            <article key={item.id} className="experience-item">
              <div>
                <h3 className="experience-item__org">{item.org}</h3>
                <p className="experience-item__meta">{item.meta}</p>
                <p className="experience-item__period">{item.period}</p>
              </div>

              <div className="experience-roles">
                {item.roles.map((role) => (
                  <div key={role.title}>
                    <div className="experience-role__header">
                      <h4 className="experience-role__title">{role.title}</h4>
                      <span className="experience-role__period">
                        {role.period}
                      </span>
                    </div>
                    {role.bullets.length > 0 && (
                      <ul className="experience-role__bullets">
                        {role.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
