// src/components/EndScreen.jsx
// Detailed game outcomes dashboard matching the reference project's results structure

export default function EndScreen({
  type,
  integrity, // Reliability score (0 - 100)
  clock,     // Seconds remaining
  ledger,    // Data leak percentage (0 - 100)
  score,     // Final score
  levelsWon,
  nodesSecuredPct,
  linksSecuredPct,
  onRestart,
  onHome
}) {
  const mm = Math.floor(clock / 60).toString().padStart(2, '0');
  const ss = (clock % 60).toString().padStart(2, '0');

  let outcomeText = '';
  let outcomeClass = '';
  let description = '';

  if (type === 'ledger' || ledger >= 100) {
    outcomeText = 'CRITICAL TEMPORAL FAILURE';
    outcomeClass = 'bad';
    description = 'The Clockbreakers caused a 100% data leak across KGRN’s databases. By 2065, their quantum mainframes successfully decrypted the entire library of defense simulations and genetic profiles, overriding historical records. KGRN is compromised.';
  } else if (type === 'integrity' || integrity <= 0) {
    outcomeText = 'TIMELINE COMPROMISED - LEAKS DETECTED';
    outcomeClass = 'bad';
    description = 'Timeline reliability collapsed. Critical encryption CA keys were factored and intercepted by the Clockbreakers. Historical logs were leaked and decoded, leading to severe network manipulation.';
  } else if (type === 'clock' || clock <= 0) {
    outcomeText = 'TIMELINE LOCKED - TIMEOUT';
    outcomeClass = 'bad';
    description = 'The clock ran out. The Clockbreakers slowed your responses sufficiently to copy the primary backbone archives. Decryption of the leaked logs begins automatically in 2065, rendering defense networks vulnerable.';
  } else if (integrity >= 75 && levelsWon === 8) {
    outcomeText = 'TIMELINE SECURED - EXCELLENT';
    outcomeClass = 'good';
    description = 'Superb performance! Your rapid post-quantum cryptography upgrades fully shielded the global network architecture. Shor’s algorithm searches fail to resolve VPN tunnel sessions in 2065. KGRN security is secure for decades.';
  } else if (integrity >= 40 && levelsWon === 8) {
    outcomeText = 'TIMELINE STANDING - MINIMAL LEAKS';
    outcomeClass = 'good';
    description = 'Operational victory. The network weathered the temporal wave. Some minor legacy components remain vulnerable to decryption, but KGRN research networks survived the decryption event with negligible data leakage.';
  } else {
    outcomeText = 'TIMELINE VULNERABLE - HEAVY LOSSES';
    outcomeClass = 'bad';
    description = 'Partial failure. KGRN captured significant classical network logs. Although they did not achieve absolute shutdown, they decrypted leaked satellite orbits and CA certificates by 2065, enabling permanent spy networks.';
  }

  return (
    <div className="end-screen" role="main">
      <div className="end-scanlines" aria-hidden="true" />

      <div className="container" style={{ maxWidth: '850px', zIndex: 10, position: 'relative' }}>
        <h1 className="results-title">Mission Complete</h1>
        
        <div className="results-content">
          <div className="results-section">
            <h3 style={{ borderBottom: '1px solid rgba(0, 240, 255, 0.2)', paddingBottom: '8px' }}>
              Mission Status: <span className={`value ${outcomeClass}`} style={{
                color: outcomeClass === 'good' ? 'var(--green)' : 'var(--pink)',
                fontWeight: 'bold',
                textShadow: outcomeClass === 'good' ? '0 0 10px rgba(16, 185, 129, 0.4)' : '0 0 10px rgba(236, 72, 153, 0.4)'
              }}>{outcomeText}</span>
            </h3>
            
            <div className="results-grid" style={{ marginTop: '20px' }}>
              <div className="result-item">
                <label>Final Score</label>
                <div className="value">{score}</div>
              </div>
              <div className="result-item">
                <label>Timeline Reliability</label>
                <div className={`value ${integrity >= 50 ? 'good' : 'bad'}`}>{integrity}%</div>
              </div>
              <div className="result-item">
                <label>Total Data Leaked</label>
                <div className={`value ${ledger <= 40 ? 'good' : 'bad'}`}>{Math.floor(ledger)}%</div>
              </div>
              <div className="result-item">
                <label>Time Remaining</label>
                <div className="value">{mm}:{ss}</div>
              </div>
              <div className="result-item">
                <label>CA Nodes Shielded</label>
                <div className={`value ${nodesSecuredPct >= 70 ? 'good' : 'bad'}`}>{nodesSecuredPct}%</div>
              </div>
              <div className="result-item">
                <label>VPN Tunnels Shielded</label>
                <div className={`value ${linksSecuredPct >= 70 ? 'good' : 'bad'}`}>{linksSecuredPct}%</div>
              </div>
            </div>
          </div>

          <div className="results-section" style={{ marginTop: '25px' }}>
            <h3>HNDL Historical Report</h3>
            <div className="timeline-summary">
              <p>{description}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Time elapsed: {Math.floor((600 - clock) / 60)}m {(600 - clock) % 60}s. Levels cleared: {levelsWon} of 8.
              </p>
            </div>
          </div>

          <div className="results-section" style={{ marginTop: '25px' }}>
            <h3>PQC Operational Lessons</h3>
            <div className="timeline-summary">
              <p><strong>Perimeter Priority:</strong> VPN tunnels traversing public fibers must use Hybrid key exchanges (e.g. ECDH + ML-KEM) immediately to intercept Harvest-Now-Decrypt-Later captures.</p>
              <p><strong>Identity Integrity:</strong> Root CAs utilizing signatures like RSA are highly vulnerable. Upgrading CA anchors to ML-DSA signatures guarantees future firmware verification stays authenticated.</p>
              <p><strong>Quantum Randomness:</strong> Mathematical pseudo-random generators collapse under quantum decryption models. Integrated QRNG hardware HSM interfaces safeguard high-security assets against predictive attacks.</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={onRestart} style={{ width: '220px' }}>
            Restart Mission
          </button>
          <button className="btn" onClick={onHome} style={{
            background: 'rgba(255,255,255,0.05)',
            color: 'var(--cyan)',
            border: '1px solid var(--panel-border)',
            width: '220px'
          }}>
            Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
