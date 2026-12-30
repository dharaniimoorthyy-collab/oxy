import React, { useState, useCallback } from 'react';
import { GAME_STATES } from './game/constants';
import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/ui/HUD';
import { StartScreen } from './components/screens/StartScreen';
import { GameOverScreen } from './components/screens/GameOverScreen';

export default function App() {
  const [gameState, setGameState] = useState(GAME_STATES.START);
  const [hudData, setHudData] = useState({
    oxygen: 100,
    maxOxygen: 100,
    levelName: 'Sector 1: Airlock',
    elapsedTime: 0,
    canistersCollected: 0,
  });
  const [finalStats, setFinalStats] = useState({
    elapsedTime: 0,
    canistersCollected: 0,
  });

  const handleStart = useCallback(() => {
    setGameState(GAME_STATES.PLAYING);
  }, []);

  const handleGameOver = useCallback((stats) => {
    setFinalStats(stats);
    setGameState(GAME_STATES.GAME_OVER);
  }, []);

  return (
    <div className="app-container">
      <div className="game-wrapper">
        {gameState === GAME_STATES.PLAYING && (
          <HUD
            oxygen={hudData.oxygen}
            maxOxygen={hudData.maxOxygen}
            levelName={hudData.levelName}
            elapsedTime={hudData.elapsedTime}
            canistersCollected={hudData.canistersCollected}
          />
        )}

        <GameCanvas
          gameState={gameState}
          onHudUpdate={setHudData}
          onGameOver={handleGameOver}
        />

        {gameState === GAME_STATES.START && (
          <StartScreen onStart={handleStart} />
        )}

        {gameState === GAME_STATES.GAME_OVER && (
          <GameOverScreen
            elapsedTime={finalStats.elapsedTime}
            canistersCollected={finalStats.canistersCollected}
            onRestart={handleStart}
          />
        )}
      </div>
    </div>
  );
}
