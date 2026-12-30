import React from 'react';

export function HUD({ oxygen, maxOxygen, levelName, elapsedTime, canistersCollected }) {
  const oxygenPercent = Math.max(0, Math.min(100, (oxygen / maxOxygen) * 100));
  const isLow = oxygenPercent <= 25;

  return (
    <div className="hud">
      <div className="hud-section">
        <span className="hud-label">OXYGEN</span>
        <div className="oxygen-bar-track">
          <div
            className={`oxygen-bar-fill ${isLow ? 'low' : ''}`}
            style={{ width: `${oxygenPercent}%` }}
          />
        </div>
        <span className="hud-value">{Math.ceil(oxygen)}%</span>
      </div>

      <div className="hud-section hud-meta">
        <span>{levelName}</span>
        <span>Time: {elapsedTime.toFixed(1)}s</span>
        <span>Canisters: {canistersCollected}</span>
      </div>
    </div>
  );
}
