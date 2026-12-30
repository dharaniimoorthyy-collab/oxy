import React from 'react';

export function StartScreen({ onStart }) {
  return (
    <div className="overlay-screen">
      <h1 className="game-title">OXYGEN ZERO</h1>
      <p className="game-subtitle">
        Survive in deep space. Collect oxygen canisters before your supply runs out.
      </p>
      <div className="controls-hint">
        <span>Move: WASD or Arrow Keys</span>
      </div>
      <button className="primary-btn" onClick={onStart}>
        Start Mission
      </button>
    </div>
  );
}
