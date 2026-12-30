import { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS } from '../constants';

export function createPlayer(x = 80, y = CANVAS_HEIGHT / 2) {
  return {
    x,
    y,
    radius: 16,
    speed: 240, // pixels per second
  };
}

export function updatePlayer(player, keys, dt, obstacles = []) {
  let dx = 0;
  let dy = 0;

  if (keys.ArrowUp || keys.KeyW) dy -= 1;
  if (keys.ArrowDown || keys.KeyS) dy += 1;
  if (keys.ArrowLeft || keys.KeyA) dx -= 1;
  if (keys.ArrowRight || keys.KeyD) dx += 1;

  if (dx !== 0 && dy !== 0) {
    const inv = 1 / Math.SQRT2;
    dx *= inv;
    dy *= inv;
  }

  const nextX = player.x + dx * player.speed * dt;
  const nextY = player.y + dy * player.speed * dt;

  // Clamp to canvas bounds
  const clampedX = Math.max(player.radius, Math.min(CANVAS_WIDTH - player.radius, nextX));
  const clampedY = Math.max(player.radius, Math.min(CANVAS_HEIGHT - player.radius, nextY));

  // Simple axis-separated obstacle collision
  if (!collidesWithAny(clampedX, player.y, player.radius, obstacles)) {
    player.x = clampedX;
  }
  if (!collidesWithAny(player.x, clampedY, player.radius, obstacles)) {
    player.y = clampedY;
  }
}

function collidesWithAny(cx, cy, radius, obstacles) {
  for (const obs of obstacles) {
    const closestX = Math.max(obs.x, Math.min(cx, obs.x + obs.width));
    const closestY = Math.max(obs.y, Math.min(cy, obs.y + obs.height));
    const distX = cx - closestX;
    const distY = cy - closestY;
    if (distX * distX + distY * distY < radius * radius) {
      return true;
    }
  }
  return false;
}

export function drawPlayer(ctx, player) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.PLAYER;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = COLORS.PLAYER_OUTLINE;
  ctx.stroke();

  // Simple visor detail
  ctx.beginPath();
  ctx.arc(player.x + 4, player.y - 3, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.restore();
}
