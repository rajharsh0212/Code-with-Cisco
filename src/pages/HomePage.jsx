// src/pages/HomePage.jsx
// Home screen: hero section + 8 level select cards.

import LEVELS from '../data/levels.js';

/**
 * HomePage props:
 *  completedLevels  {Set<number>}  set of completed level IDs (1-8)
 *  onStartLevel     {fn(levelId)}
 */
export default function HomePage({ completedLevels, onStartLevel }) {
  return (
    <div className="home">
      {/* Animated scanline overlay */}
      <div className="home-scanlines" aria-hidden="true" />

      {/* Hero */}
      <header className="home-hero">
        <div className="home-hero__eyebrow">CLASSIFIED · KGRN SECURITY OPERATIONS</div>
        <h1 className="home-hero__title">
          PROJECT<br />
          <span className="home-hero__title-accent">TIMELOCK-Q</span>
        </h1>
        <p className="home-hero__tagline">
          The breach happened in 2026. The world ends in 2065.<br />
          You have ten minutes to stop it.
        </p>
        <div className="home-hero__lore">
          The Clockbreakers are harvesting your encrypted traffic today — to decrypt it with quantum computers in 2065.
          Eight network links. Eight decisions. One wrong move and the archive opens.
        </div>
      </header>

      {/* Level grid */}
      <main className="home-grid-section">
        <div className="home-grid-label">
          <span className="home-grid-label__line" />
          <span>SELECT MISSION</span>
          <span className="home-grid-label__line" />
        </div>

        <div className="home-grid">
          {LEVELS.map((level, idx) => {
            const isCompleted = completedLevels.has(level.id);
            const isUnlocked = idx === 0 || completedLevels.has(LEVELS[idx - 1].id);
            return (
              <LevelCard
                key={level.id}
                level={level}
                isCompleted={isCompleted}
                isUnlocked={isUnlocked}
                onClick={() => isUnlocked && onStartLevel(level.id)}
              />
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="home-progress">
          <div className="home-progress__label">
            NETWORK SECURED: {completedLevels.size} / 8
          </div>
          <div className="home-progress__track">
            <div
              className="home-progress__fill"
              style={{ width: `${(completedLevels.size / 8) * 100}%` }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

// ── Level Card ─────────────────────────────────────────────────────────────
function LevelCard({ level, isCompleted, isUnlocked, onClick }) {
  return (
    <button
      className={`level-card ${isCompleted ? 'level-card--done' : ''} ${!isUnlocked ? 'level-card--locked' : ''}`}
      onClick={onClick}
      disabled={!isUnlocked}
      id={`level-card-${level.id}`}
      aria-label={`Level ${level.id}: ${level.title}`}
    >
      {/* Threat badge */}
      <div
        className="level-card__badge"
        style={{ color: isUnlocked ? level.threatColor : '#475569', borderColor: isUnlocked ? level.threatColor : '#475569' }}
      >
        {level.threatBadge}
      </div>

      {/* Number + year */}
      <div className="level-card__meta">
        <span className="level-card__num">0{level.id}</span>
        <span className="level-card__year">{level.year}</span>
      </div>

      {/* Title */}
      <h3 className="level-card__title">{level.title}</h3>
      <p className="level-card__sub">{level.subtitle}</p>

      {/* State indicator */}
      <div className="level-card__state">
        {isCompleted ? (
          <span className="level-card__state--done">✓ SECURED</span>
        ) : isUnlocked ? (
          <span className="level-card__state--ready">▶ ENTER</span>
        ) : (
          <span className="level-card__state--locked">🔒 LOCKED</span>
        )}
      </div>

      {/* Scan-line hover effect */}
      <div className="level-card__hover-fx" aria-hidden="true" />
    </button>
  );
}
