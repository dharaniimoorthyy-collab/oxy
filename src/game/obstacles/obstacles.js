import { COLORS } from '../constants';

export function createObstacle(x, y, width, height) {
  return { x, y, width, height };
}

export function drawObstacles(ctx, obstacles) {
  ctx.save();
  for (const obs of obstacles) {
    ctx.fillStyle = COLORS.OBSTACLE;
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLORS.OBSTACLE_BORDER;
    ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
  }
  ctx.restore();
}
