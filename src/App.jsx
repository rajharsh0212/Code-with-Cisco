// src/App.jsx
import { useState, useCallback } from 'react';
import LEVELS, { GLOBAL_NODES, GLOBAL_LINKS } from './data/levels.js';
import HomePage from './pages/HomePage.jsx';
import IntroPage from './pages/IntroPage.jsx';
import LevelPage from './pages/LevelPage.jsx';
import EndScreen from './components/EndScreen.jsx';
import OnboardingTutorial from './components/OnboardingTutorial.jsx';
import { loadProgress, saveProgress, clearProgress } from './utils/storage.js';

const INITIAL_INTEGRITY = 100;
const INITIAL_CLOCK = 600;

function initState() {
  const saved = loadProgress();
  return {
    view: 'intro',                       // 'intro' | 'home' | 'level' | 'end'
    currentLevelId: 1,
    integrity: INITIAL_INTEGRITY,
    clock: INITIAL_CLOCK,
    score: 0,
    securedEdges: new Set(),
    securedNodes: new Set(),
    completedLevels: saved ? new Set(saved.completedLevels) : new Set(),
    gameOverReason: null,               // null | 'victory' | 'integrity' | 'clock' | 'ledger'
    levelsWonThisRun: 0,
    tutorialCompleted: saved ? !!saved.tutorialCompleted : false,
    tutorialActive: false,
    ledger: 0 // final data harvested percentage
  };
}

export default function App() {
  const [state, setState] = useState(initState);

  const goHome = useCallback(() => {
    setState(s => ({ ...s, view: 'home', tutorialActive: false }));
  }, []);

  const startLevel = useCallback((levelId) => {
    setState(s => {
      const needTutorial = !s.tutorialCompleted && levelId === 1;
      return {
        ...s,
        view: 'level',
        currentLevelId: levelId,
        tutorialActive: needTutorial
      };
    });
  }, []);

  const handleLevelComplete = useCallback(({ integrity, clock, ledger, securedEdges, securedNodes }) => {
    setState(s => {
      const newCompleted = new Set(s.completedLevels);
      newCompleted.add(s.currentLevelId);
      const levelsWon = s.levelsWonThisRun + 1;

      // Update storage
      saveProgress({
        completedLevels: [...newCompleted],
        tutorialCompleted: s.tutorialCompleted || s.tutorialActive
      });

      const currentIdx = LEVELS.findIndex(l => l.id === s.currentLevelId);
      const nextLevel = LEVELS[currentIdx + 1];

      if (!nextLevel) {
        // Victory! Completed final level 8
        return {
          ...s,
          view: 'end',
          gameOverReason: 'victory',
          integrity,
          clock,
          score: s.score + 500,
          securedEdges,
          securedNodes,
          completedLevels: newCompleted,
          levelsWonThisRun: levelsWon,
          tutorialCompleted: true,
          tutorialActive: false,
          ledger: ledger ?? s.ledger
        };
      }

      // Automatically advance to the next level's planning stage
      return {
        ...s,
        view: 'level',
        currentLevelId: nextLevel.id,
        integrity,
        clock,
        securedEdges,
        securedNodes,
        completedLevels: newCompleted,
        levelsWonThisRun: levelsWon,
        tutorialCompleted: true,
        tutorialActive: false,
        ledger: ledger ?? s.ledger
      };
    });
  }, []);

  const handleGameOver = useCallback((reason, finalLedger = 100) => {
    setState(s => ({
      ...s,
      view: 'end',
      gameOverReason: reason,
      ledger: finalLedger
    }));
  }, []);

  const handleRetryLevel = useCallback(() => {
    // Re-mount the LevelPage for the current level by toggling a retry key
    setState(s => ({
      ...s,
      retryCounter: (s.retryCounter || 0) + 1
    }));
  }, []);

  const handleRestart = useCallback(() => {
    clearProgress();
    setState({
      view: 'intro',
      currentLevelId: 1,
      integrity: INITIAL_INTEGRITY,
      clock: INITIAL_CLOCK,
      score: 0,
      securedEdges: new Set(),
      securedNodes: new Set(),
      completedLevels: new Set(),
      gameOverReason: null,
      levelsWonThisRun: 0,
      tutorialCompleted: false,
      tutorialActive: false,
      ledger: 0
    });
  }, []);

  const handleCompleteTutorial = useCallback(() => {
    setState(s => {
      saveProgress({
        completedLevels: [...s.completedLevels],
        tutorialCompleted: true
      });
      return {
        ...s,
        tutorialActive: false,
        tutorialCompleted: true
      };
    });
  }, []);

  // Calculate percentages for the final results dashboard
  const nodesShieldedCount = Array.from(state.securedNodes).filter(id => GLOBAL_NODES[id]).length;
  const totalNodesCount = Object.keys(GLOBAL_NODES).length;
  const nodesSecuredPct = Math.round((nodesShieldedCount / totalNodesCount) * 100);

  const linksShieldedCount = Array.from(state.securedEdges).filter(id => GLOBAL_LINKS.find(l => l.id === id)).length;
  const totalLinksCount = GLOBAL_LINKS.length;
  const linksSecuredPct = Math.round((linksShieldedCount / totalLinksCount) * 100);

  const currentLevel = LEVELS.find(l => l.id === state.currentLevelId);
  const currentIdx = LEVELS.findIndex(l => l.id === state.currentLevelId);

  if (state.view === 'intro') {
    return (
      <IntroPage
        onStartGame={() => setState(s => ({ ...s, view: 'home' }))}
      />
    );
  }

  if (state.view === 'home') {
    return (
      <HomePage
        completedLevels={state.completedLevels}
        onStartLevel={startLevel}
      />
    );
  }

  if (state.view === 'level' && currentLevel) {
    return (
      <>
        <LevelPage
          key={`${state.currentLevelId}-${state.retryCounter || 0}`}
          level={currentLevel}
          levelIndex={currentIdx}
          totalLevels={LEVELS.length}
          integrity={state.integrity}
          clock={state.clock}
          ledgerCarry={state.ledger}
          securedEdges={state.securedEdges}
          securedNodes={state.securedNodes}
          completedLevels={state.completedLevels}
          onLevelComplete={handleLevelComplete}
          onRetryLevel={handleRetryLevel}
          onGameOver={(reason, liveLedger) => handleGameOver(reason, liveLedger ?? state.ledger)}
          onHome={goHome}
        />
        {state.tutorialActive && (
          <OnboardingTutorial onComplete={handleCompleteTutorial} />
        )}
      </>
    );
  }

  if (state.view === 'end') {
    return (
      <EndScreen
        type={state.gameOverReason ?? 'victory'}
        integrity={state.integrity}
        clock={state.clock}
        ledger={state.ledger}
        score={state.score}
        levelsWon={state.levelsWonThisRun}
        nodesSecuredPct={nodesSecuredPct}
        linksSecuredPct={linksSecuredPct}
        onRestart={handleRestart}
        onHome={goHome}
      />
    );
  }

  return null;
}
