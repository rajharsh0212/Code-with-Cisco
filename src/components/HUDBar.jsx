// src/components/HUDBar.jsx
// Persistent top bar with three sci-fi meters: Reliability, Clock, Data Leak.
import { useState, useEffect, useRef } from 'react';

/**
 * HUDBar props:
 *  integrity     {number}  0-100
 *  clock         {number}  seconds remaining
 *  ledger         {number}  0-100 data leak percentage
 *  levelId       {number}  1-8
 *  totalLevels   {number}
 *  year          {number}
 *  onHome        {fn}      navigate back to home
 */
export default function HUDBar({ integrity, clock, ledger, levelId, totalLevels, year, onHome }) {
  const mm = Math.floor(clock / 60).toString().padStart(2, '0');
  const ss = (clock % 60).toString().padStart(2, '0');

  const intClass = integrity <= 0 ? 'danger' : integrity < 50 ? 'warning' : 'ok';
  
  // Calculate dynamic color for data leak ledger (0% is green (142 Hue), 100% is red (0 Hue))
  const ledgerHue = Math.max(0, Math.min(142, 142 - (142 * (ledger / 100))));
  const ledgerColor = `hsl(${ledgerHue}, 75%, 45%)`;
  const ledgerGlow = `0 0 10px hsl(${ledgerHue}, 75%, 45%)`;

  // Time subtraction penalty detector
  const prevClockRef = useRef(clock);
  const [penaltyText, setPenaltyText] = useState(null);
  const [penaltyId, setPenaltyId] = useState(0);

  useEffect(() => {
    const diff = prevClockRef.current - clock;
    // Show penalty if clock drops by more than 5 seconds in one frame
    if (diff > 5) {
      setPenaltyText(`-${diff}s`);
      setPenaltyId(prev => prev + 1);
    }
    prevClockRef.current = clock;
  }, [clock]);

  // Autoclean penalty text after 1.5s
  useEffect(() => {
    if (penaltyText) {
      const timer = setTimeout(() => {
        setPenaltyText(null);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [penaltyText, penaltyId]);

  return (
    <div className="hud-bar">
      {/* Back to home */}
      <button className="hud-home-btn" onClick={onHome} title="Back to levels">
        ◀ LEVELS
      </button>

      {/* Reliability meter */}
      <div className="hud-meter hud-meter--reliability">
        <div className="hud-meter__label">RELIABILITY</div>
        <div className="hud-meter__track">
          <div
            className={`hud-meter__fill hud-meter__fill--${intClass}`}
            style={{ width: `${Math.max(0, integrity)}%` }}
          />
          <div className="hud-meter__ticks">
            {[25, 50, 75].map(v => (
              <div key={v} className="hud-meter__tick" style={{ left: `${v}%` }} />
            ))}
          </div>
        </div>
        <div className={`hud-meter__value hud-value--${intClass}`}>{integrity}%</div>
      </div>

      {/* Year badge */}
      <div className="hud-year">
        <div className="hud-year__label">YEAR</div>
        <div className="hud-year__value">{year}</div>
      </div>

      {/* Clock - Ticking in Red */}
      <div className="hud-clock hud-clock--danger" style={{ position: 'relative' }}>
        <div className="hud-clock__label">TIMELINE</div>
        <div className="hud-clock__digits" style={{ color: 'var(--red)', textShadow: '0 0 8px rgba(239, 68, 68, 0.6)' }}>{mm}:{ss}</div>
        
        {penaltyText && (
          <div
            key={penaltyId}
            className="hud-clock-penalty-flash"
            style={{
              position: 'absolute',
              top: '-18px',
              right: '5px',
              color: 'var(--red)',
              fontWeight: '900',
              fontSize: '1.25rem',
              textShadow: '0 0 8px var(--red)',
              animation: 'penalty-float 1.5s ease-out forwards',
              pointerEvents: 'none',
              zIndex: 99
            }}
          >
            {penaltyText}
          </div>
        )}
      </div>

      {/* Data Leak - Gradient from Green to Red */}
      <div className="hud-meter hud-meter--ledger">
        <div className="hud-meter__label">DATA LEAK</div>
        <div className="hud-meter__track">
          <div
            className="hud-meter__fill"
            style={{
              width: `${Math.min(100, ledger)}%`,
              backgroundColor: ledgerColor,
              boxShadow: ledgerGlow,
              transition: 'width 0.1s linear, background-color 0.2s ease'
            }}
          />
        </div>
        <div className="hud-meter__value" style={{ color: ledgerColor, textShadow: `0 0 4px ${ledgerColor}` }}>
          {Math.floor(ledger)}% LEAKED
        </div>
      </div>

      {/* Level badge */}
      <div className="hud-level-badge">
        LVL {levelId} / {totalLevels}
      </div>
    </div>
  );
}
