// src/components/QteOverlay.jsx
import { useState, useEffect, useRef } from 'react';

export default function QteOverlay({ alert, clock, onResolve, onTimeout }) {
  const [progress, setProgress] = useState(100);
  const timerRef = useRef(null);

  const timeCost = alert.id === 'ca_flood' ? 30 : (alert.id === 'cloud_leak' ? 40 : 25);

  useEffect(() => {
    setProgress(100);
    const stepTime = 100; // ms
    const totalTime = 4000; // 4 seconds
    const decrement = (stepTime / totalTime) * 100;

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev <= decrement) {
          clearInterval(timerRef.current);
          onTimeout();
          return 0;
        }
        return prev - decrement;
      });
    }, stepTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [alert, onTimeout]);

  const handlePatch = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    onResolve(true); // patch
  };

  const handleIgnore = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    onResolve(false); // ignore
  };

  return (
    <div className="qte-overlay" style={{ display: 'flex' }}>
      <div className="qte-card" role="alertdialog" aria-labelledby="qte-title" aria-describedby="qte-desc">
        <div id="qte-title" className="qte-title">🚨 Quantum Exploit Alert!</div>
        <p id="qte-desc" className="qte-desc">{alert.desc}</p>
        <div className="qte-timer-bar" aria-hidden="true">
          <div className="qte-timer-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="qte-actions">
          <button
            className="qte-btn patch"
            onClick={handlePatch}
            disabled={clock < timeCost}
          >
            Deploy Shield (-{timeCost}s)
          </button>
          <button className="qte-btn ignore" onClick={handleIgnore}>
            Isolate Node (Ignore)
          </button>
        </div>
      </div>
    </div>
  );
}
