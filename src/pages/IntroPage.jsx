// src/pages/IntroPage.jsx
import { useState } from 'react';
import { playClick } from '../utils/audio.js';

export default function IntroPage({ onStartGame }) {
  const [activeTab, setActiveTab] = useState('briefing');

  const handleTabChange = (tab) => {
    try { playClick(); } catch(e){}
    setActiveTab(tab);
  };

  const handleStart = () => {
    try { playClick(); } catch(e){}
    onStartGame();
  };

  return (
    <div id="start-screen" className="intro-page">
      <div className="home-scanlines" aria-hidden="true" />
      <div className="grid-background" aria-hidden="true" />

      <div className="intro-container">
        {/* Animated Cyber Title */}
        <div className="intro-header">
          <div className="home-hero__eyebrow" style={{ letterSpacing: '4px' }}>
            DECRYPT-NOW-HARVEST-LATER WARNING SYSTEM
          </div>
          <h1 className="game-title">
            TIMELOCK-Q<br />
            <span className="subtitle" style={{ fontSize: '1rem', letterSpacing: '6px', color: 'var(--cyan)' }}>
              POST-QUANTUM CRYPTOGRAPHY OPERATIONS
            </span>
          </h1>
        </div>

        {/* Accustoming / Guided Tabs Panel */}
        <div className="intro-brief-box">
          <div className="intro-tabs">
            <button
              className={`intro-tab-btn ${activeTab === 'briefing' ? 'active' : ''}`}
              onClick={() => handleTabChange('briefing')}
            >
              📡 LORE BRIEFING
            </button>
            <button
              className={`intro-tab-btn ${activeTab === 'pqc' ? 'active' : ''}`}
              onClick={() => handleTabChange('pqc')}
            >
              🔐 QUANTUM CRYPTO 101
            </button>
            <button
              className={`intro-tab-btn ${activeTab === 'gameplay' ? 'active' : ''}`}
              onClick={() => handleTabChange('gameplay')}
            >
              🕹️ MISSION MANUAL
            </button>
          </div>

          <div className="intro-tab-content">
            {activeTab === 'briefing' && (
              <div className="intro-lore-tab text-left">
                <h3>Temporal Security Briefing: HNDL Vector</h3>
                <p>
                  <strong>Year: 2065.</strong> The rogue faction <em>The Clockbreakers</em> holds large-scale
                  quantum computers capable of instantly breaking RSA-4096 and ECC-384 public-key encryption using Shor's algorithm.
                </p>
                <p>
                  Since they cannot breach our modern 2065 defenses, they have traveled back to <strong>2026</strong>.
                  Their strategy is <strong>Harvest-Now-Decrypt-Later (HNDL)</strong>: they tap our 2026 inter-site links,
                  record the encrypted traffic, and bring it back to 2065 to decrypt.
                </p>
                <p>
                  If they decrypt our historical research, genetics data, and defense telemetry, they will alter the future timeline
                  and trigger a global quantum cyber meltdown.
                </p>
                <p style={{ color: 'var(--pink)', fontWeight: 'bold' }}>
                  YOUR MISSION: Port KGRN to Post-Quantum Cryptography (PQC) and QKD across the years 2026-2035 before the timeline collapses.
                </p>
              </div>
            )}

            {activeTab === 'pqc' && (
              <div className="intro-lore-tab text-left">
                <h3>Post-Quantum Cryptography (PQC) 101</h3>
                <p>
                  Our legacy 2015-era WAN relies on classical public-key cryptography. Quantum computers break this because Shor's
                  algorithm efficiently solves integer factoring and discrete logarithms.
                </p>
                <div className="pqc-card-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                  <div className="pqc-concept-card" style={{ background: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '8px', borderLeft: '2px solid var(--purple)' }}>
                    <h4 style={{ color: 'var(--purple)', margin: '0 0 5px 0', fontSize: '0.8rem' }}>ML-KEM (Kyber)</h4>
                    <p style={{ fontSize: '0.7rem', margin: 0, lineHeight: '1.3' }}>
                      NIST-standardized lattice KEM. Secures <strong>key exchanges</strong>. Ephemeral keys derived under ML-KEM cannot
                      be solved by quantum engines, blocking the HNDL taping threat.
                    </p>
                  </div>
                  <div className="pqc-concept-card" style={{ background: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '8px', borderLeft: '2px solid var(--pink)' }}>
                    <h4 style={{ color: 'var(--pink)', margin: '0 0 5px 0', fontSize: '0.8rem' }}>ML-DSA (Dilithium)</h4>
                    <p style={{ fontSize: '0.7rem', margin: 0, lineHeight: '1.3' }}>
                      Lattice-based <strong>digital signatures</strong>. Protects our PKI. Replaces RSA CA certificates, blocking adversaries from forging identities.
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: '0.75rem', marginTop: '10px' }}>
                  <strong>Compensation Controls:</strong> Legacy hardware that cannot execute PQC will be secured using
                  symmetric pre-shared key mixing (RFC 8784) and TrustSec segmentation.
                </p>
              </div>
            )}

            {activeTab === 'gameplay' && (
              <div className="intro-lore-tab text-left">
                <h3>KGRN Mission Control Manual</h3>
                <ul>
                  <li>
                    <strong>Phase 1: Planning Stage.</strong> Click the highlighted element under attack on the map.
                    The <em>Config Console</em> will open. Access the <strong>Concept Dossier</strong> to analyze the threat and select the correct cryptographic countermeasure.
                  </li>
                  <li>
                    <strong>Budget Upgrades.</strong> You have a starting capital of $2000K. Click on other nodes/links
                    to deploy general upgrades (e.g. Hybrid VPN, QRNG HSMs, device certificates) to shield them from collateral leakage.
                  </li>
                  <li>
                    <strong>Phase 2: Active Simulation.</strong> Click <strong>LAUNCH THREAT WAVE</strong>. Packets will stream from KGRN sites to Citadel HQ.
                    A clockbreaker UFO will fire intercept lasers. Securing the links shields packets from harvest.
                  </li>
                  <li>
                    <strong>Quick-Time Events (QTE).</strong> During waves, watch out for active timed exploit popups. Respond within 4 seconds!
                  </li>
                  <li>
                    <strong>Meters.</strong> Maintain <strong>Reliability &gt; 0%</strong> and keep <strong>Data Leaked &lt; 100%</strong> to survive.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Start Button */}
        <div style={{ marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={handleStart} style={{ padding: '14px 45px', fontSize: '1rem', letterSpacing: '2px' }}>
            ACCESS COMMAND TERMINAL
          </button>
        </div>
      </div>
    </div>
  );
}
