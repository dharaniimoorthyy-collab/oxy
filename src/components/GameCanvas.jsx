import React, { useEffect, useRef } from 'react';
import { CANVAS_WIDTH, CANVAS_HEIGHT, GAME_STATES } from '../game/constants';
import {
  createGameState,
  updateGameState,
  renderGameState,
} from '../game/logic/gameEngine';

export function GameCanvas({ gameState, onHudUpdate, onGameOver }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(createGameState(1));
  const keysRef = useRef({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysRef.current[e.code] = true;
    };
    const handleKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING) {
      stateRef.current = createGameState(1);
    }
  }, [gameState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (gameState === GAME_STATES.PLAYING) {
        const { isGameOver } = updateGameState(stateRef.current, keysRef.current, dt);
        onHudUpdate({
          oxygen: stateRef.current.oxygen.current,
          maxOxygen: stateRef.current.oxygen.max,
          levelName: stateRef.current.level.name,
          elapsedTime: stateRef.current.elapsedTime,
          canistersCollected: stateRef.current.canistersCollected,
        });

        if (isGameOver) {
          onGameOver({
            elapsedTime: stateRef.current.elapsedTime,
            canistersCollected: stateRef.current.canistersCollected,
          });
        }
      }

      renderGameState(ctx, stateRef.current);
      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationId);
  }, [gameState, onHudUpdate, onGameOver]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      className="game-canvas"
    />
  );
}
