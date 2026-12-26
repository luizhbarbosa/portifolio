const interests = ['Front-end', 'Back-end', 'Bancos de dados'];

export function InterestsStrip() {
  return (
    <div className="interests" aria-label="Áreas de interesse">
      <div className="container interests__inner">
        <span className="mono-label">Áreas de interesse</span>
        <div className="interests__list">
          {interests.map((item, idx) => (
            <span key={item}>
              {idx > 0 && (
                <span className="interests__sep" aria-hidden="true">
                  /
                </span>
              )}
              {idx > 0 ? ' ' : ''}
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
