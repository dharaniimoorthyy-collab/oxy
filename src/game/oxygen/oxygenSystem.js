import { COLORS } from '../constants';

export function createOxygenSystem(maxOxygen = 100, drainRate = 6) {
  return {
    current: maxOxygen,
    max: maxOxygen,
    drainRate, // per second
  };
}

export function updateOxygen(oxygenSystem, dt) {
  oxygenSystem.current = Math.max(0, oxygenSystem.current - oxygenSystem.drainRate * dt);
  return oxygenSystem.current <= 0;
}

export function addOxygen(oxygenSystem, amount) {
  oxygenSystem.current = Math.min(oxygenSystem.max, oxygenSystem.current + amount);
}

export function createOxygenCanister(x, y, amount = 25) {
  return {
    x,
    y,
    radius: 10,
    amount,
    collected: false,
  };
}

export function checkCanisterCollection(player, canisters, oxygenSystem) {
  let collectedCount = 0;
  for (const canister of canisters) {
    if (canister.collected) continue;
    const dx = player.x - canister.x;
    const dy = player.y - canister.y;
    const minDist = player.radius + canister.radius;
    if (dx * dx + dy * dy <= minDist * minDist) {
      canister.collected = true;
      addOxygen(oxygenSystem, canister.amount);
      collectedCount += 1;
    }
  }
  return collectedCount;
}

export function drawOxygenCanisters(ctx, canisters) {
  ctx.save();
  for (const canister of canisters) {
    if (canister.collected) continue;

    ctx.beginPath();
    ctx.arc(canister.x, canister.y, canister.radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.OXYGEN_GLOW;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(canister.x, canister.y, canister.radius, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.OXYGEN;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#dcfce7';
    ctx.stroke();
  }
  ctx.restore();
}
