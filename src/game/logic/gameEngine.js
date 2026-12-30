import { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS } from '../constants';
import { createPlayer, updatePlayer, drawPlayer } from '../player/player';
import { drawObstacles } from '../obstacles/obstacles';
import {
  createOxygenSystem,
  updateOxygen,
  checkCanisterCollection,
  drawOxygenCanisters,
} from '../oxygen/oxygenSystem';
import { getLevel } from '../levels/levels';

export function createGameState(levelNumber = 1) {
  const level = getLevel(levelNumber);
  return {
    player: createPlayer(),
    level,
    oxygen: createOxygenSystem(100, level.drainRate),
    elapsedTime: 0,
    canistersCollected: 0,
  };
}

export function updateGameState(state, keys, dt) {
  state.elapsedTime += dt;

  updatePlayer(state.player, keys, dt, state.level.obstacles);
  const collected = checkCanisterCollection(
    state.player,
    state.level.canisters,
    state.oxygen
  );
  state.canistersCollected += collected;

  // Advance to next level when all canisters in the current sector are collected
  const allCollected = state.level.canisters.every((c) => c.collected);
  if (allCollected) {
    const nextLevel = getLevel(state.level.id + 1);
    state.level = nextLevel;
    state.oxygen.drainRate = nextLevel.drainRate;
  }

  const isOutOfOxygen = updateOxygen(state.oxygen, dt);
  return { isGameOver: isOutOfOxygen };
}

export function renderGameState(ctx, state) {
  // Background
  ctx.fillStyle = COLORS.BACKGROUND;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle grid
  ctx.strokeStyle = COLORS.GRID;
  ctx.lineWidth = 1;
  for (let x = 0; x <= CANVAS_WIDTH; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= CANVAS_HEIGHT; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }

  drawObstacles(ctx, state.level.obstacles);
  drawOxygenCanisters(ctx, state.level.canisters);
  drawPlayer(ctx, state.player);
}
