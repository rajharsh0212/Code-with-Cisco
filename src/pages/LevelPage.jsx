// src/pages/LevelPage.jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import HUDBar from '../components/HUDBar.jsx';
import InteractiveConsole from '../components/InteractiveConsole.jsx';
import QteOverlay from '../components/QteOverlay.jsx';
import IncidentLogs from '../components/IncidentLogs.jsx';
import { GLOBAL_NODES, GLOBAL_LINKS } from '../data/levels.js';
import {
  playHover,
  playClick,
  playSecure,
  playAlarm,
  playExplosion,
  playTick
} from '../utils/audio.js';

const QTE_ALERTS = [
  {
    id: 'ca_flood',
    desc: "Clockbreakers are flooding Citadel Root CA with key forging queries. Deploy ML-DSA Cross-Sign signature filters instantly? (Takes 30s of clock time)",
    logSuccess: "Root CA shield activated! Repelled spoofing queries.",
    logFail: "CA spoof bypass succeeds. Temporal risk escalated!"
  },
  {
    id: 'cloud_leak',
    desc: "AWS Cloud databases are experiencing a brute-force decryption leak. Deploy PQC Cloud KMS wrappers immediately? (Takes 40s of clock time)",
    logSuccess: "Cloud wrapper enabled. Safeguarded storage layers.",
    logFail: "Cloud database keys breached. Data leak active!"
  },
  {
    id: 'stormline_auth',
    desc: "Stormline Command router communications are leaking credentials. Install user identity certificates? (Takes 25s of clock time)",
    logSuccess: "Stormline identities verified and secured.",
    logFail: "Stormline network hijacked. Perimeter leak active!"
  }
];

export default function LevelPage({
  level,
  levelIndex,
  totalLevels,
  integrity, // shared starting reliability (Risk)
  clock,     // countdown seconds
  ledgerCarry, // data leak from previous levels
  securedEdges,
  securedNodes,
  onLevelComplete,
  onRetryLevel,
  onGameOver,
  onHome,
}) {
  // --- HUD State ---
  const [localIntegrity, setLocalIntegrity] = useState(integrity);
  const [localClock, setLocalClock] = useState(clock);
  const [ledger, setLedger] = useState(ledgerCarry || 0);
  const [score, setScore] = useState(levelIndex * 500);

  // --- Interaction States ---
  const [selectedElement, setSelectedElement] = useState(null); // { type, id }
  const [phaseState, setPhaseState] = useState('planning'); // 'planning' | 'attack' | 'results'
  const [logs, setLogs] = useState([
    { year: level.year, text: `Security system online for Phase ${level.id}. Targets highlighted.`, type: 'success' }
  ]);

  // --- MCQ Level states ---
  const [selectedWrongOptions, setSelectedWrongOptions] = useState(new Set());
  const [activeFeedback, setActiveFeedback] = useState(null);
  const [solvedTargets, setSolvedTargets] = useState(new Set());

  // Compute helper
  const allTargetsSolved = level.targets?.every(t => solvedTargets.has(t.id)) ?? false;

  // --- Map Guide Overlay state ---
  const [showLevelGuide, setShowLevelGuide] = useState(false);

  // --- Attack Wave Simulation States ---
  const [packets, setPackets] = useState([]);
  const [floatTexts, setFloatTexts] = useState([]);
  const [activeLasers, setActiveLasers] = useState([]);

  // --- QTE States ---
  const [qteAlert, setQteAlert] = useState(null);

  const packetIdCounter = useRef(0);
  const waveTimerRef = useRef(null);
  const clockTimerRef = useRef(null);

  // --- Add log helper ---
  const addLog = useCallback((text, type = 'success') => {
    setLogs((prev) => [...prev, { year: level.year, text, type }]);
  }, [level.year]);

  // Reset console states when level changes
  useEffect(() => {
    setSelectedWrongOptions(new Set());
    setActiveFeedback(null);
    setSolvedTargets(new Set());
    setSelectedElement(null);
    setShowLevelGuide(false);
  }, [level.id]);

  // Reset wrong options/feedback when selected element changes
  useEffect(() => {
    setSelectedWrongOptions(new Set());
    setActiveFeedback(null);
  }, [selectedElement?.id, selectedElement?.type]);

  // --- Countdown Clock Timer ---
  useEffect(() => {
    if (phaseState === 'results') return;
    clockTimerRef.current = setInterval(() => {
      setLocalClock((prev) => {
        if (prev <= 1) {
          clearInterval(clockTimerRef.current);
          onGameOver('clock', ledger);
          return 0;
        }
        if (prev <= 10) {
          try { playTick(); } catch (e) {}
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(clockTimerRef.current);
  }, [phaseState, onGameOver]);

  // --- Reliability Floor check ---
  useEffect(() => {
    if (localIntegrity <= 0) {
      onGameOver('integrity', ledger);
    }
  }, [localIntegrity, onGameOver, ledger]);

  // --- Trigger sound on element hover ---
  const handleElementHover = () => {
    try { playHover(); } catch (e) {}
  };

  // --- MCQ countermeasure choices ---
  const handleSelectMcqOption = (optId) => {
    if (!selectedElement) return;
    const currentTarget = level.targets?.find(t => t.type === selectedElement.type && t.id === selectedElement.id);
    if (!currentTarget) return;

    if (solvedTargets.has(currentTarget.id)) return;
    const opt = currentTarget.options.find(o => o.id === optId);
    if (!opt) return;

    if (opt.isCorrect) {
      try { playSecure(); } catch (e) {}
      setLocalIntegrity(prev => Math.min(100, prev + 10)); // +10% reliability
      setLocalClock(prev => Math.min(600, prev + 30)); // +30s clock
      setSolvedTargets(prev => {
        const next = new Set(prev);
        next.add(currentTarget.id);
        return next;
      });
      setActiveFeedback({ isCorrect: true, text: opt.feedback });
      addLog(`✓ Shield Installed for ${currentTarget.label}: ${opt.text.substring(0, 45)}...`, 'success');
    } else {
      try { playExplosion(); } catch (e) {}
      setSelectedWrongOptions(prev => {
        const next = new Set(prev);
        next.add(optId);
        return next;
      });

      const timePenalty = 60; // 60s clock penalty
      setLocalClock(prev => Math.max(0, prev - timePenalty));
      setLocalIntegrity(prev => Math.max(0, prev - 10)); // -10% reliability
      setLedger(prev => Math.min(100, prev + 8)); // leaks 8% data

      setActiveFeedback({ isCorrect: false, text: opt.feedback });
      addLog(`✗ Exploit Attempt: Option ${optId} failed for ${currentTarget.label}. -60s time penalty, -10% reliability.`, 'danger');
    }
  };

  // --- Real-time Animation of Packets and Laser coordination ---
  useEffect(() => {
    if (phaseState !== 'attack' || packets.length === 0) {
      setActiveLasers([]);
      return;
    }

    const interval = setInterval(() => {
      setPackets((prevPackets) => {
        const nextPackets = [];
        const lasers = [];

        prevPackets.forEach((p) => {
          const nextProgress = p.progress + 2; // move 2% per tick

          if (nextProgress >= 100) {
            // Packet reached Citadel HQ destination!
            handlePacketArrival(p);
          } else {
            // Interpolate position
            const x = p.from.x + (p.to.x - p.from.x) * (nextProgress / 100);
            const y = p.from.y + (p.to.y - p.from.y) * (nextProgress / 100);
            const updatedPacket = { ...p, progress: nextProgress, current: { x, y } };
            nextPackets.push(updatedPacket);

            // Draw laser if path is vulnerable
            if (!p.isSecure && !p.isPartial) {
              lasers.push({
                x1: 82,
                y1: 12,
                x2: x,
                y2: y,
                id: p.id
              });
            }
          }
        });

        setActiveLasers(lasers);
        return nextPackets;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [phaseState, packets]);

  // --- Packet arrival evaluation ---
  const handlePacketArrival = (packet) => {
    const xPct = packet.to.x;
    const yPct = packet.to.y;

    const id = Date.now() + Math.random();

    if (packet.isSecure) {
      try { playSecure(); } catch (e) {}
      setFloatTexts(prev => [...prev, { id, text: '🔒 SECURE (+25)', x: xPct, y: yPct, type: 'secure' }]);
      setScore(prev => prev + 25);
      setLocalIntegrity(prev => Math.min(100, prev + 2));
    } else if (packet.isPartial) {
      try { playSecure(); } catch (e) {}
      setFloatTexts(prev => [...prev, { id, text: '🛡️ COMPENSATED (+10)', x: xPct, y: yPct, type: 'partial' }]);
      setScore(prev => prev + 15);
      setLocalIntegrity(prev => Math.min(100, prev + 1));
    } else {
      try { playExplosion(); } catch (e) {}
      setFloatTexts(prev => [...prev, { id, text: '🛸 DATA LEAK (-15)', x: xPct, y: yPct, type: 'harvest' }]);
      setScore(prev => Math.max(0, prev - 15));
      setLedger(prev => {
        const next = Math.min(100, prev + 6);
        if (next >= 100) {
          onGameOver('ledger', next);
        }
        return next;
      });
      setLocalIntegrity(prev => Math.max(0, prev - 3));
    }

    // Auto-cleanup floating text tags
    setTimeout(() => {
      setFloatTexts(prev => prev.filter(t => t.id !== id));
    }, 1200);
  };

  // --- Threat wave execution ---
  const startThreatWave = () => {
    if (phaseState === 'attack') return;

    setSelectedElement(null);
    try { playClick(); } catch (e) {}
    setPhaseState('attack');
    addLog(`🚨 Clockbreaker data sweep initiated. Launching defenses...`, 'danger');

    let spawned = 0;
    const maxPackets = 12;

    waveTimerRef.current = setInterval(() => {
      // Pick random links from the active focus links of this level
      const activeFocusLinks = GLOBAL_LINKS.filter(l => level.focusLinks.includes(l.id));
      const linkToUse = activeFocusLinks.length > 0
        ? activeFocusLinks[Math.floor(Math.random() * activeFocusLinks.length)]
        : GLOBAL_LINKS[Math.floor(Math.random() * GLOBAL_LINKS.length)];

      const startNode = GLOBAL_NODES[linkToUse.to];
      const endNode = GLOBAL_NODES[linkToUse.from];

      // Check if this packet's path is secured
      // A packet is secure if:
      // - The level target is this link and it is secured
      // - The level target is a node and that node is secured
      // - The link or either endpoint node was secured in a previous level
      const isLinkTarget = level.targets?.some(t => t.type === 'link' && t.id === linkToUse.id) ?? false;
      const isStartNodeTarget = level.targets?.some(t => t.type === 'node' && t.id === startNode.id) ?? false;
      const isEndNodeTarget = level.targets?.some(t => t.type === 'node' && t.id === endNode.id) ?? false;

      // For targets in this level: check solvedTargets
      // For previously secured elements: check securedEdges/securedNodes
      // For focused-but-non-target elements: they are not the player's
      // responsibility this level, so treat them as secure
      const isLinkSecured = isLinkTarget
        ? solvedTargets.has(linkToUse.id)
        : (securedEdges.has(linkToUse.id) || level.focusLinks.includes(linkToUse.id));
      const isStartNodeSecured = isStartNodeTarget
        ? solvedTargets.has(startNode.id)
        : (securedNodes.has(startNode.id) || level.focusNodes.includes(startNode.id));
      const isEndNodeSecured = isEndNodeTarget
        ? solvedTargets.has(endNode.id)
        : (securedNodes.has(endNode.id) || level.focusNodes.includes(endNode.id));

      const isSecure = isLinkSecured || isStartNodeSecured || isEndNodeSecured;

      packetIdCounter.current++;
      const newPacket = {
        id: packetIdCounter.current,
        from: { x: startNode.x, y: startNode.y },
        to: { x: endNode.x, y: endNode.y },
        current: { x: startNode.x, y: startNode.y },
        progress: 0,
        isSecure,
        isPartial: false,
        linkId: linkToUse.id
      };

      setPackets(prev => [...prev, newPacket]);
      spawned++;

      // Trigger QTE event in the middle of waves — only if not all targets are solved
      // (when all targets are solved, the wave is a smooth victory lap)
      if (spawned === 5 && !allTargetsSolved) {
        triggerQteAlert();
      }

      if (spawned >= maxPackets) {
        clearInterval(waveTimerRef.current);
        // Complete wave after all packets travel
        setTimeout(() => {
          completeActiveWave();
        }, 3800);
      }
    }, 1000);
  };

  // --- Trigger emergency QTE alert ---
  const triggerQteAlert = () => {
    try { playAlarm(); } catch (e) {}
    const randomAlert = QTE_ALERTS[Math.floor(Math.random() * QTE_ALERTS.length)];
    setQteAlert(randomAlert);
  };

  const handleQteResolve = (success) => {
    if (success) {
      // Deploy emergency patch
      try { playSecure(); } catch (e) {}
      const timeCost = qteAlert.id === 'ca_flood' ? 30 : (qteAlert.id === 'cloud_leak' ? 40 : 25);
      setLocalClock(prev => Math.max(0, prev - timeCost));
      setLocalIntegrity(prev => Math.min(100, prev + 5));
      setScore(prev => prev + 80);
      addLog(`QTE SUCCESS: ${qteAlert.logSuccess} (Consumed ${timeCost}s)`, 'success');
    } else {
      // Ignore
      try { playExplosion(); } catch (e) {}
      setLedger(prev => Math.min(100, prev + 12));
      setLocalIntegrity(prev => Math.max(0, prev - 8));
      addLog(`QTE IGNORED: ${qteAlert.logFail}`, 'warning');
    }
    setQteAlert(null);
  };

  const handleQteTimeout = () => {
    try { playExplosion(); } catch (e) {}
    setLedger(prev => Math.min(100, prev + 15));
    setLocalIntegrity(prev => Math.max(0, prev - 10));
    addLog(`QTE TIMEOUT: ${qteAlert.logFail}`, 'danger');
    setQteAlert(null);
  };

  // --- Complete current wave ---
  const completeActiveWave = () => {
    setPhaseState('results');
    try { playSecure(); } catch (e) {}
    addLog(`Wave completed successfully! Phase ${level.id} secured.`, 'success');
  };

  // --- Level results handlers ---
  const handleNextLevel = () => {
    onLevelComplete({
      integrity: localIntegrity,
      clock: localClock,
      ledger,
      securedEdges: new Set([
        ...securedEdges,
        ...level.targets.filter(t => t.type === 'link' && solvedTargets.has(t.id)).map(t => t.id)
      ]),
      securedNodes: new Set([
        ...securedNodes,
        ...level.targets.filter(t => t.type === 'node' && solvedTargets.has(t.id)).map(t => t.id)
      ])
    });
  };

  const handleRetryLevel = () => {
    onRetryLevel();
  };

  // Compute stats for results screen
  const timeConsumed = clock - localClock;
  const dataLeakedThisLevel = ledger - (ledgerCarry || 0);


  return (
    <div className="level-page">
      {/* HUD metrics header */}
      <HUDBar
        integrity={localIntegrity}
        clock={localClock}
        ledger={ledger}
        levelId={level.id}
        totalLevels={totalLevels}
        year={level.year}
        onHome={onHome}
      />

      <div className="level-layout">
        {/* Left pane: Interactive Network Visualizer Map */}
        <div className="network-map">
          <h3 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span>🌐 Interactive Network Interface</span>
            <span id="game-status-label" style={{
              fontSize: "0.75rem",
              borderColor: phaseState === 'attack' ? 'var(--pink)' : 'var(--green)',
              color: phaseState === 'attack' ? 'var(--pink)' : 'var(--green)',
              fontWeight: "bold",
              border: "1px solid",
              padding: "2px 8px",
              borderRadius: "4px"
            }}>
              Status: {phaseState === 'attack' ? 'Security Wave Active' : 'Planning Stage'}
            </span>
          </h3>

          <div id="network-viz" className="network-viz">
            {phaseState === 'attack' && (
              <div id="threat-status" className="threat-status-banner" style={{ display: 'block', zIndex: 12 }}>
                CLOCKBREAKER HARVEST ACTIVE
              </div>
            )}

            {/* Floating Level Guide Solver Button */}
            <button
              type="button"
              className="map-info-btn"
              onClick={() => {
                try { playClick(); } catch (e) {}
                setShowLevelGuide(prev => !prev);
              }}
              title="Operational Guide / Solution"
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(0, 240, 255, 0.15)',
                border: '1.5px solid var(--cyan)',
                color: 'var(--cyan)',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 10px rgba(0, 240, 255, 0.3)',
                zIndex: 15,
                transition: 'all 0.2s'
              }}
            >
              i
            </button>

            {/* Floating Level Solution Overlay */}
            {showLevelGuide && (
              <div className="level-solution-guide" style={{
                position: 'absolute',
                top: '55px',
                right: '15px',
                width: '320px',
                maxHeight: '75%',
                background: 'rgba(4, 7, 20, 0.98)',
                border: '1.5px solid var(--cyan)',
                borderRadius: '10px',
                padding: '15px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.9)',
                zIndex: 15,
                overflowY: 'auto',
                animation: 'fade-in 0.2s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0,240,255,0.2)', paddingBottom: '8px', marginBottom: '10px' }}>
                  <span style={{ color: 'var(--cyan)', fontWeight: 'bold', fontSize: '0.85rem' }}>ℹ️ Operational Solution Guide</span>
                  <button onClick={() => setShowLevelGuide(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem', padding: '0 5px' }}>&times;</button>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#fff', marginBottom: '10px', fontWeight: 'bold' }}>
                  To secure Phase {level.id} ({level.year}):
                </p>
                <ol style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '15px', lineHeight: '1.5' }}>
                  {level.solutionSteps.map((step, idx) => (
                    <li key={idx} style={{ marginBottom: '8px' }}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {/* Scrollable Map Wrapper Container */}
            <div className="map-wrapper">
              {/* Static Map Background */}
              <img
                src="/overworld.png"
                alt="Network Background Map"
                className="map-bg"
              />

              {/* SVG Link Layer */}
              <svg id="network-svg-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4 }}>
                {GLOBAL_LINKS.map((link) => {
                  const start = GLOBAL_NODES[link.from];
                  const end = GLOBAL_NODES[link.to];
                  const isLinkTarget = level.targets?.some(t => t.type === 'link' && t.id === link.id) ?? false;
                  const isSolved = solvedTargets.has(link.id);
                  const isSecured = isLinkTarget ? isSolved : securedEdges.has(link.id);
                  const isFocused = level.focusLinks.includes(link.id);

                  let strokeColor = 'rgba(156, 163, 175, 0.6)'; // normal edges should be in dotted grey
                  let strokeWidth = '2';
                  let strokeDasharray = '4,4';

                  if (isLinkTarget && !isSolved) {
                    strokeColor = 'var(--red)';
                    strokeWidth = '5';
                    strokeDasharray = '6,4';
                  } else if (isSecured) {
                    strokeColor = 'var(--green)';
                    strokeWidth = '4';
                    strokeDasharray = '0';
                  }

                  return (
                    <line
                      key={link.id}
                      x1={`${start.x}%`}
                      y1={`${start.y}%`}
                      x2={`${end.x}%`}
                      y2={`${end.y}%`}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeDasharray={strokeDasharray}
                      style={{
                        cursor: (isFocused || isLinkTarget) ? 'pointer' : 'default',
                        pointerEvents: (isFocused || isLinkTarget) ? 'auto' : 'none',
                        transition: 'all 0.3s'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (phaseState !== 'attack' && (isFocused || isLinkTarget)) {
                          setSelectedElement({ type: 'link', id: link.id });
                        }
                      }}
                      onMouseEnter={(isFocused || isLinkTarget) ? handleElementHover : undefined}
                    />
                  );
                })}

                {/* Real-time laser beams tracking packets during attack */}
                {activeLasers.map((laser) => (
                  <line
                    key={laser.id}
                    x1={`${laser.x1}%`}
                    y1={`${laser.y1}%`}
                    x2={`${laser.x2}%`}
                    y2={`${laser.y2}%`}
                    stroke="var(--pink)"
                    strokeWidth="2"
                    strokeDasharray="4,3"
                    opacity="0.8"
                  />
                ))}
              </svg>

              {/* Map Node elements */}
              {Object.keys(GLOBAL_NODES).map((id) => {
                const node = GLOBAL_NODES[id];
                const isNodeTarget = level.targets?.some(t => t.type === 'node' && t.id === id) ?? false;
                const isSolved = solvedTargets.has(id);
                const isSecured = isNodeTarget ? isSolved : securedNodes.has(id);
                const isFocused = level.focusNodes.includes(id);

                let visualState = 'neutral'; // default blue (operational)
                if (isNodeTarget && !isSolved) {
                  visualState = 'faulty'; // shows in red
                } else if (isSecured) {
                  visualState = 'secure'; // shows in green
                } else if (!isFocused) {
                  visualState = 'inactive'; // shows in opacity-blue
                }

                return (
                  <div
                    key={id}
                    id={`node-${id}`}
                    className={`network-node ${node.type} ${visualState}`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      position: 'absolute',
                      transform: 'translate(-50%, -50%)',
                      zIndex: 10,
                      pointerEvents: (isFocused || isNodeTarget) ? 'auto' : 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (phaseState !== 'attack' && (isFocused || isNodeTarget)) {
                        setSelectedElement({ type: 'node', id });
                      }
                    }}
                    onMouseEnter={(isFocused || isNodeTarget) ? handleElementHover : undefined}
                  >
                    <div className="node-icon">{node.icon}</div>
                    <div className="node-label">{node.name.split(' ')[0]}</div>
                  </div>
                );
              })}

              {/* Visual shield bubble ring on secured nodes */}
              {Object.keys(GLOBAL_NODES).map((id) => {
                const isNodeTarget = level.targets?.some(t => t.type === 'node' && t.id === id) ?? false;
                const isSecured = isNodeTarget ? solvedTargets.has(id) : securedNodes.has(id);
                if (!isSecured || (!level.focusNodes.includes(id) && !isNodeTarget)) return null;

                const node = GLOBAL_NODES[id];
                return (
                  <div
                    key={`shield-${id}`}
                    className="node-shield"
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      display: 'block'
                    }}
                  />
                );
              })}

              {/* Spawning animated traveling data packets */}
              {packets.map((p) => (
                <div
                  key={p.id}
                  className={`packet ${p.isSecure || p.isPartial ? 'secure' : 'vulnerable'}`}
                  style={{
                    left: `${p.current.x}%`,
                    top: `${p.current.y}%`
                  }}
                />
              ))}

              {/* Floating indicator text alerts */}
              {floatTexts.map((ft) => (
                <div
                  key={ft.id}
                  className={`floating-indicator ${ft.type === 'harvest' ? 'harvest' : ''}`}
                  style={{
                    left: `${ft.x}%`,
                    top: `${ft.y}%`
                  }}
                >
                  {ft.text}
                </div>
              ))}

              {/* Level badges trust verification schema */}
              {level.mapAssets.challengeModal && level.targets?.[0] && !solvedTargets.has(level.targets[0].id) && (
                <div className="map-modal-overlay">
                  <img
                    src={level.mapAssets.challengeModal}
                    alt="Level badges trust verification schema"
                    className="map-modal-img"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right pane: Scenario briefing + Command wave buttons */}
        <div className="scenario-panel" style={{ position: 'relative', overflow: 'hidden' }}>
          
          {/* Main scenario brief shows only if no element is selected */}
          <div style={{ display: selectedElement ? 'none' : 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="scenario-title" style={{ flexShrink: 0 }}>Command & Control</h3>
            
            <div className="briefing-box" style={{ flex: '1 1 auto', overflowY: 'auto', minHeight: 0, marginBottom: '15px' }}>
              <h4 style={{ color: 'var(--cyan)', fontSize: '0.95rem', marginBottom: '8px' }}>
                {level.title}
              </h4>
              <p style={{ lineHeight: '1.5', whiteSpace: 'pre-line', fontSize: '0.8rem' }}>
                {level.briefing}
              </p>

              <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '15px' }}>
                <h4 style={{ color: 'var(--pink)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '5px' }}>
                  🚨 ACTIVE EXPLOIT THREAT
                </h4>
                <p style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>
                  {allTargetsSolved
                    ? "✓ MCQ Cryptographic Quest Resolved! Network upgraded."
                    : "⚠️ ACTION REQUIRED: Click the highlighted red elements on the map and solve the countermeasure puzzles to deploy the post-quantum patches!"
                  }
                </p>
              </div>
            </div>

            <div className="wave-controls" style={{ flexShrink: 0 }}>
              <button
                id="start-wave-btn"
                className="wave-btn"
                onClick={startThreatWave}
                disabled={phaseState === 'attack'}
                style={{
                  background: phaseState === 'attack' ? 'rgba(255,255,255,0.05)' : 'linear-gradient(90deg, #10b981, #059669)',
                  color: phaseState === 'attack' ? '#64748b' : '#fff',
                  cursor: phaseState === 'attack' ? 'not-allowed' : 'pointer',
                  boxShadow: phaseState === 'attack' ? 'none' : '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}
              >
                {phaseState === 'attack' ? 'Security Wave Active' : 'Start Security Wave'}
              </button>

              <div className="network-legend">
                <div className="legend-item"><span className="dot secure"></span> PQC Secured</div>
                <div className="legend-item"><span className="dot partial"></span> Hybrid Protected</div>
                <div className="legend-item"><span className="dot vulnerable"></span> Vulnerable</div>
              </div>
            </div>
          </div>

          {/* Interactive Console overlays briefing inside the scenario-panel popup container */}
          {selectedElement && (
            <InteractiveConsole
              selectedElement={selectedElement}
              nodes={GLOBAL_NODES}
              links={GLOBAL_LINKS}
              securedNodes={securedNodes}
              securedEdges={securedEdges}
              level={level}
              onSelectMcqOption={handleSelectMcqOption}
              solvedTargets={solvedTargets}
              onClose={() => setSelectedElement(null)}
              selectedWrongOptions={selectedWrongOptions}
              activeFeedback={activeFeedback}
            />
          )}
        </div>
      </div>

      {/* QTE Quick-Time exploit alert Modal popup overlay */}
      {qteAlert && (
        <QteOverlay
          alert={qteAlert}
          clock={localClock}
          onResolve={handleQteResolve}
          onTimeout={handleQteTimeout}
        />
      )}

      {/* Level Completion Results Overlay */}
      {phaseState === 'results' && (
        <div className="level-results-overlay">
          <div className="level-results-card">
            <div className="level-results-icon">🛡️</div>
            <h2 className="level-results-title">Phase {level.id} Secured!</h2>
            <p className="level-results-subtitle">{level.title}</p>

            <div className="level-results-stats">
              <div className="level-results-stat">
                <span className="level-results-stat-label">⏱️ Time Consumed</span>
                <span className="level-results-stat-value">
                  {Math.floor(timeConsumed / 60)}m {timeConsumed % 60}s
                </span>
              </div>
              <div className="level-results-stat">
                <span className="level-results-stat-label">⏳ Time Remaining</span>
                <span className="level-results-stat-value" style={{ color: localClock < 60 ? 'var(--red)' : 'var(--green)' }}>
                  {Math.floor(localClock / 60)}m {localClock % 60}s
                </span>
              </div>
              <div className="level-results-stat">
                <span className="level-results-stat-label">📊 Data Leaked (This Level)</span>
                <span className="level-results-stat-value" style={{ color: dataLeakedThisLevel > 20 ? 'var(--red)' : dataLeakedThisLevel > 0 ? 'var(--amber)' : 'var(--green)' }}>
                  {dataLeakedThisLevel}%
                </span>
              </div>
              <div className="level-results-stat">
                <span className="level-results-stat-label">📈 Total Data Leaked</span>
                <span className="level-results-stat-value" style={{ color: ledger > 50 ? 'var(--red)' : ledger > 20 ? 'var(--amber)' : 'var(--green)' }}>
                  {Math.round(ledger)}%
                </span>
              </div>
              <div className="level-results-stat">
                <span className="level-results-stat-label">🔒 System Integrity</span>
                <span className="level-results-stat-value" style={{ color: localIntegrity < 30 ? 'var(--red)' : localIntegrity < 60 ? 'var(--amber)' : 'var(--green)' }}>
                  {Math.round(localIntegrity)}%
                </span>
              </div>
              <div className="level-results-stat">
                <span className="level-results-stat-label">🎯 Targets Secured</span>
                <span className="level-results-stat-value" style={{ color: 'var(--green)' }}>
                  {solvedTargets.size} / {level.targets?.length ?? 0}
                </span>
              </div>
            </div>

            {/* Performance rating */}
            <div className="level-results-rating">
              {dataLeakedThisLevel === 0 && localIntegrity >= 70 ? (
                <span className="level-results-grade grade-s">★ PERFECT DEFENSE ★</span>
              ) : dataLeakedThisLevel <= 15 && localIntegrity >= 50 ? (
                <span className="level-results-grade grade-a">EXCELLENT</span>
              ) : dataLeakedThisLevel <= 30 ? (
                <span className="level-results-grade grade-b">GOOD</span>
              ) : (
                <span className="level-results-grade grade-c">NEEDS IMPROVEMENT</span>
              )}
            </div>

            <div className="level-results-actions">
              <button
                className="level-results-btn retry"
                onClick={handleRetryLevel}
              >
                🔄 Reattempt Level
              </button>
              <button
                className="level-results-btn next"
                onClick={handleNextLevel}
              >
                {levelIndex >= totalLevels - 1 ? '🏆 Complete Game' : '▶ Next Level'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Security Activity logs console footer */}
      <IncidentLogs logs={logs} />
    </div>
  );
}
