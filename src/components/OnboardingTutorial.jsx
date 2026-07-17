// src/components/OnboardingTutorial.jsx
import { useState, useEffect, useRef } from 'react';
import { playClick } from '../utils/audio.js';

const TUTORIAL_STEPS = [
  {
    text: 'Welcome, Chief Security Architect! I am K.E.V.I.N. — your network AI assistant. The Clockbreakers from the year 2065 are harvesting our encrypted data right now, planning to decrypt it in the future using quantum computers. Your mission: upgrade our network to post-quantum cryptography before it is too late!',
    target: null
  },
  {
    text: '📊 This is your Mission HUD. "Reliability" shows how vulnerable your network is — start at 100%, and keep it high! "Data Leak" shows how much data the Clockbreakers have intercepted — if it reaches 100%, you lose! Keep both bars in check.',
    target: '.hud-meters'
  },
  {
    text: '⏱️ This is your Timeline Clock. It ticks down continuously. Wrong countermeasure answers or emergency patches deduct time as a penalty! Resolving level objectives correctly awards bonus time.',
    target: '.hud-clock'
  },
  {
    text: '🌐 This is your Interactive Network Map. The glowing circles are NODES — each one represents a real facility or cloud server in the KGRN network. The center node ⚛️ is Keystone Citadel HQ. Other nodes represent remote research sites, field teams, and cloud hubs.',
    target: '#network-viz'
  },
  {
    text: '🔗 The LINES connecting nodes are VPN Tunnels. Red lines = VULNERABLE to quantum interception. Yellow = partially hardened. Green = fully PQC-secured. Your goal is to keep lines green by upgrading them!',
    target: '#network-viz'
  },
  {
    text: '🖱️ HOW TO PATCH: Click the red highlighted node or link under attack. The Config Console will open directly inside your control panel. Access the Concept Dossier to analyze the threat and select the correct patch.',
    target: '.network-map'
  },
  {
    text: '📋 This is your Command Panel. It shows your current scenario briefing and active MCQ question. You must select the correct countermeasure for the highlighted threat to unlock the wave!',
    target: '.scenario-panel'
  },
  {
    text: '⚔️ HOW TO PLAY: Solve the MCQ in the console to turn the level\'s primary path green. Once secured, click "Start Security Wave" to launch the attack stage. Packets will fly. Vulnerable channels leak data, while secured channels block data leaks!',
    target: '#start-wave-btn'
  },
  {
    text: '🚨 During attack waves, EMERGENCY ALERTS may appear! These are timed Quick-Time Events — you must click "Deploy Emergency Shield" before the timer runs out (consuming time), or the Clockbreakers gain a massive advantage.',
    target: null
  },
  {
    text: '🎯 There are 8 phases (years 2026–2035). Survive all waves with >0% Reliability and <100% Data Leak to win! Good luck, Architect!',
    target: null,
    isFinal: true
  }
];

export default function OnboardingTutorial({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [spotlightStyle, setSpotlightStyle] = useState({ display: 'none' });
  const [boxStyle, setBoxStyle] = useState({});
  const boxRef = useRef(null);

  const step = TUTORIAL_STEPS[stepIndex];

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [stepIndex]);

  const updateLayout = () => {
    if (!step) return;

    if (step.target) {
      const el = document.querySelector(step.target);
      if (el) {
        const rect = el.getBoundingClientRect();
        const pad = 8;

        // Position spotlight
        setSpotlightStyle({
          display: 'block',
          left: `${rect.left - pad}px`,
          top: `${rect.top - pad}px`,
          width: `${rect.width + pad * 2}px`,
          height: `${rect.height + pad * 2}px`,
        });

        // Position tutorial box near the target
        const boxW = 380;
        const margin = 18;
        const viewW = window.innerWidth;
        const viewH = window.innerHeight;
        const boxH = boxRef.current ? boxRef.current.offsetHeight : 220;

        let top, left;

        // Determine vertical position: prefer below target
        if (rect.bottom + margin + boxH < viewH) {
          top = rect.bottom + margin;
        } else if (rect.top - margin - boxH > 0) {
          top = rect.top - margin - boxH;
        } else {
          top = Math.max(10, (viewH - boxH) / 2);
        }

        // Horizontal: center on target, clamped to viewport
        left = rect.left + rect.width / 2 - boxW / 2;
        left = Math.max(10, Math.min(left, viewW - boxW - 10));

        setBoxStyle({
          left: `${left}px`,
          top: `${top}px`,
          position: 'fixed'
        });
        return;
      }
    }

    // No target: center the box
    setSpotlightStyle({ display: 'none' });
    const boxW = 380;
    const boxH = boxRef.current ? boxRef.current.offsetHeight : 220;
    setBoxStyle({
      left: `${(window.innerWidth - boxW) / 2}px`,
      top: `${(window.innerHeight - boxH) / 2}px`,
      position: 'fixed'
    });
  };

  const handleNext = () => {
    try { playClick(); } catch (e) {}
    if (stepIndex < TUTORIAL_STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    try { playClick(); } catch (e) {}
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  const handleSkip = () => {
    try { playClick(); } catch (e) {}
    onComplete();
  };

  return (
    <div className={`tutorial-overlay ${!step.target ? 'dimmed' : ''}`} style={{ display: 'block' }}>
      {/* Spotlight box shadow overlay */}
      <div className="tutorial-spotlight" style={spotlightStyle} aria-hidden="true" />

      {/* Tutorial Box */}
      <div ref={boxRef} className="tutorial-box" style={boxStyle} role="dialog" aria-labelledby="tutorial-title">
        <div className="tutorial-box-header">
          <span className="tutorial-avatar">🤖</span>
          <span id="tutorial-title" className="tutorial-guide-name">K.E.V.I.N. (Network AI)</span>
          <span className="tutorial-step-counter">{stepIndex + 1} / {TUTORIAL_STEPS.length}</span>
        </div>
        <div className="tutorial-text">{step.text}</div>
        <div className="tutorial-buttons">
          <div style={{ display: 'flex', gap: '8px' }}>
            {stepIndex > 0 && (
              <button className="tutorial-btn prev" onClick={handlePrev} style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--cyan)',
                border: '1px solid var(--panel-border)',
                padding: '8px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>
                ← Prev
              </button>
            )}
            {!step.isFinal && (
              <button className="tutorial-btn skip" onClick={handleSkip}>
                Skip
              </button>
            )}
          </div>
          <button className="tutorial-btn next" onClick={handleNext}>
            {step.isFinal ? '🚀 Play' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
