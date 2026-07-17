// src/components/InteractiveConsole.jsx
import { useState, useEffect } from 'react';
import { playClick } from '../utils/audio.js';

export default function InteractiveConsole({
  selectedElement,
  nodes,
  links,
  securedNodes,
  securedEdges,
  level,
  onSelectMcqOption,
  solvedTargets,
  onClose,
  selectedWrongOptions,
  activeFeedback
}) {
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    setShowGuide(false);
  }, [level.id, selectedElement?.id]);

  if (!selectedElement) return null;

  const { type, id } = selectedElement;
  const isActive = selectedElement !== null;

  // Check if this selected element is a level target
  const currentTarget = level.targets?.find(t => t.type === type && t.id === id);
  const isLevelTarget = !!currentTarget;
  const isTargetSolved = currentTarget ? solvedTargets.has(currentTarget.id) : false;

  let title = '';
  let desc = '';
  let cryptLevel = '';

  if (type === 'node') {
    const node = nodes[id];
    title = node.name;
    desc = node.desc;
    
    const isSecured = isLevelTarget ? isTargetSolved : securedNodes.has(id);
    if (isSecured) {
      cryptLevel = '🟢 Full Post-Quantum Shield (Secure)';
    } else if (isLevelTarget) {
      cryptLevel = '🔴 Classical Encryption (Vulnerable)';
    } else {
      cryptLevel = '🔵 Legacy Connection (Passive Monitoring)';
    }
  } else if (type === 'link') {
    const link = links.find(l => l.id === id);
    const nodeA = nodes[link.from];
    const nodeB = nodes[link.to];
    title = `VPN Tunnel: ${nodeA.name.split(' ')[0]} ↔ ${nodeB.name.split(' ')[0]}`;
    desc = `Primary WAN tunnel link: ${link.name}`;
    
    const isSecured = isLevelTarget ? isTargetSolved : securedEdges.has(id);
    if (isSecured) {
      cryptLevel = '🟢 Hybrid ML-KEM Encrypted (Secure)';
    } else if (isLevelTarget) {
      cryptLevel = '🔴 Classical Key Exchange (Vulnerable)';
    } else {
      cryptLevel = '🔵 Legacy Key Exchange (Passive Monitoring)';
    }
  }

  return (
    <div className={`security-console ${isActive ? 'active' : ''}`} role="dialog" aria-labelledby="console-title">
      <div className="console-header">
        <h3 id="console-title" className="console-title">Node Config Console</h3>
        <button className="console-close" onClick={onClose} aria-label="Close config console">&times;</button>
      </div>

      <div className="console-body">
        {/* Element Info */}
        <div className="console-section">
          <h4 style={{ color: isLevelTarget ? 'var(--pink)' : 'var(--cyan)' }}>
            {isLevelTarget ? '⚠️ PRIMARY LEVEL OBJECTIVE' : 'TARGET DIAGNOSTICS'}
          </h4>
          <h3 style={{ fontSize: '1rem', margin: '5px 0' }}>{title}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{desc}</p>
        </div>

        <div className="console-section">
          <h4>Current Cryptographic Level</h4>
          <p style={{ fontWeight: 'bold', color: '#fff', fontSize: '0.8rem' }}>{cryptLevel}</p>
        </div>

        {/* Level MCQ Objective or Passive Diagnostics */}
        {isLevelTarget && currentTarget ? (
          <div className="console-section">
            <h4 style={{ color: 'var(--pink)' }}>Level Security Quest</h4>
            <p style={{ fontSize: '0.78rem', marginBottom: '10px', color: '#fff' }}>
              <strong>SITUATION:</strong> {currentTarget.situation}
            </p>

            <div style={{ marginBottom: '15px' }}>
              <button 
                type="button"
                className="btn-concept-guide" 
                onClick={() => {
                  try { playClick(); } catch(e){}
                  setShowGuide(!showGuide);
                }}
                style={{
                  background: 'rgba(0, 240, 255, 0.1)',
                  border: '1px solid var(--cyan)',
                  color: 'var(--cyan)',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '0.65rem',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  transition: 'all 0.25s'
                }}
              >
                {showGuide ? 'Hide Concept Dossier' : '🔍 Read Concept Dossier'}
              </button>
              {showGuide && (
                <div style={{
                  marginTop: '10px',
                  background: 'rgba(0,0,0,0.5)',
                  borderLeft: '3px solid var(--cyan)',
                  padding: '10px',
                  fontSize: '0.72rem',
                  lineHeight: '1.45',
                  color: '#e2e8f0',
                  borderRadius: '0 4px 4px 0'
                }}>
                  <strong>INTELLIGENCE DOSSIER:</strong> {currentTarget.guide}
                </div>
              )}
            </div>

            <p style={{ fontSize: '0.82rem', marginBottom: '12px', color: 'var(--cyan)', fontWeight: 'bold' }}>
              {currentTarget.question}
            </p>

            <div className="mp-options">
              {currentTarget.options.map((opt) => {
                const isWrong = selectedWrongOptions.has(opt.id);
                const isCorrect = isTargetSolved && opt.isCorrect;
                
                let state = 'default';
                if (isCorrect) state = 'correct';
                else if (isWrong) state = 'wrong';
                else if (opt.isIgnore && !isTargetSolved) state = 'ignore';

                return (
                  <button
                    key={opt.id}
                    className={`mp-option mp-option--${state}`}
                    onClick={() => onSelectMcqOption(opt.id)}
                    disabled={isWrong || isTargetSolved}
                    aria-pressed={isCorrect}
                  >
                    <span className="mp-option__key">{opt.id}</span>
                    <span className="mp-option__text">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {activeFeedback && (
              <div className={`mp-debrief mp-debrief--${activeFeedback.isCorrect ? 'correct' : 'wrong'}`} style={{ marginTop: '12px' }}>
                <div className="mp-debrief__header">
                  {activeFeedback.isCorrect ? '✓ SECURED' : '✗ SYSTEM EXPLOIT WARNING'}
                </div>
                <p className="mp-debrief__body">
                  {activeFeedback.text}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="console-section" style={{ textAlign: 'center', padding: '20px 10px' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🛡️</div>
            <h4 style={{ color: 'var(--cyan)' }}>Diagnostics Operational</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4', marginTop: '5px' }}>
              This segment is currently running in passive diagnostic mode. To secure the network, focus on the primary target highlighted on the map.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

