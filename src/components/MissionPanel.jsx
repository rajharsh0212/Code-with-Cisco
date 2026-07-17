// src/components/MissionPanel.jsx
// Right-hand panel: briefing → question → options → debrief → next button.

/**
 * MissionPanel props:
 *  level          {object}
 *  answered       {boolean}
 *  selectedOption {string|null}
 *  shake          {boolean}  triggers shake animation on wrong answer
 *  isLastLevel    {boolean}
 *  onSelectOption {fn(id)}
 *  onNextLevel    {fn}
 */
export default function MissionPanel({
  level,
  answered,
  selectedOption,
  shake,
  isLastLevel,
  onSelectOption,
  onNextLevel,
}) {
  const chosen = level.options.find(o => o.id === selectedOption) ?? null;
  const correctlyAnswered = chosen?.isCorrect ?? false;

  return (
    <div className={`mission-panel ${shake ? 'mission-panel--shake' : ''}`}>

      {/* Threat badge */}
      <div className="mp-threat-badge" style={{ borderColor: level.threatColor, color: level.threatColor }}>
        ⚠ {level.threatBadge}
      </div>

      {/* Level header */}
      <div className="mp-header">
        <div className="mp-header__meta">
          LEVEL {level.id} &nbsp;·&nbsp; {level.year}
        </div>
        <h2 className="mp-header__title">{level.title}</h2>
        <div className="mp-header__subtitle">{level.subtitle}</div>
      </div>

      {/* Mission brief */}
      <div className="mp-brief">
        <div className="mp-section-label">SITUATION</div>
        <p className="mp-brief__body">{level.situation}</p>
      </div>

      {/* Question */}
      <div className="mp-question">
        <div className="mp-section-label">SELECT COUNTERMEASURE</div>
        <p className="mp-question__text">{level.question}</p>
      </div>

      {/* Options */}
      <div className="mp-options" role="group" aria-label="Answer options">
        {level.options.map((opt) => {
          let state = '';
          if (answered) {
            if (opt.id === selectedOption) state = opt.isCorrect ? 'correct' : 'wrong';
          }
          if (opt.isIgnore && !answered) state = 'ignore';
          if (opt.isIgnore && answered && opt.id !== selectedOption) state = 'ignore-dim';

          return (
            <button
              key={opt.id}
              id={`opt-${level.id}-${opt.id}`}
              className={`mp-option mp-option--${state || 'default'}`}
              onClick={() => onSelectOption(opt.id)}
              disabled={answered && correctlyAnswered}
              aria-pressed={opt.id === selectedOption}
            >
              <span className="mp-option__key">{opt.id}</span>
              <span className="mp-option__text">{opt.text}</span>
              {answered && opt.id === selectedOption && (
                <span className="mp-option__icon">{opt.isCorrect ? '✓' : '✗'}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Debrief card */}
      {answered && chosen && (
        <div className={`mp-debrief mp-debrief--${chosen.isCorrect ? 'correct' : 'wrong'}`}>
          <div className="mp-debrief__header">
            {chosen.isCorrect ? '✓ CORRECT — LINK SECURED' : '✗ INCORRECT — RETRY IN 3s'}
          </div>
          <p className="mp-debrief__body">{chosen.feedback}</p>
        </div>
      )}

      {/* Next level */}
      {correctlyAnswered && (
        <button
          id="next-level-btn"
          className="mp-next-btn"
          onClick={onNextLevel}
        >
          {isLastLevel ? '▶  MISSION COMPLETE' : '▶  NEXT LEVEL'}
          <span className="mp-next-btn__arrow">→</span>
        </button>
      )}
    </div>
  );
}
