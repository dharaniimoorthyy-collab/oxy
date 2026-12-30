import React from 'react';

export function GameOverScreen({ elapsedTime, canistersCollected, onRestart }) {
  return (
    <div className="overlay-screen">
      <h1 className="game-title danger">OXYGEN DEPLETED</h1>
      <p className="game-subtitle">Your suit ran out of oxygen.</p>
      <div className="stats-box">
        <div>Time Survived: {elapsedTime.toFixed(1)}s</div>
        <div>Canisters Collected: {canistersCollected}</div>
      </div>
      <button className="primary-btn" onClick={onRestart}>
        Try Again
      </button>
    </div>
  );
}
