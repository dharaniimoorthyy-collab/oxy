import { createObstacle } from '../obstacles/obstacles';
import { createOxygenCanister } from '../oxygen/oxygenSystem';

const LEVELS = [
  {
    id: 1,
    name: 'Sector 1: Airlock',
    drainRate: 5,
    obstacles: [
      createObstacle(240, 100, 40, 180),
      createObstacle(480, 220, 40, 180),
    ],
    canisters: [
      createOxygenCanister(360, 120, 25),
      createOxygenCanister(620, 360, 25),
      createOxygenCanister(700, 100, 25),
    ],
  },
  {
    id: 2,
    name: 'Sector 2: Cargo Bay',
    drainRate: 7,
    obstacles: [
      createObstacle(200, 80, 120, 35),
      createObstacle(200, 360, 120, 35),
      createObstacle(450, 170, 45, 160),
      createObstacle(600, 90, 45, 140),
    ],
    canisters: [
      createOxygenCanister(260, 240, 25),
      createOxygenCanister(530, 100, 25),
      createOxygenCanister(700, 380, 30),
    ],
  },
];

export function getLevel(levelNumber) {
  const index = (levelNumber - 1) % LEVELS.length;
  const template = LEVELS[index];
  return {
    id: levelNumber,
    name: template.name,
    drainRate: template.drainRate,
    obstacles: template.obstacles.map((o) => ({ ...o })),
    canisters: template.canisters.map((c) => ({ ...c, collected: false })),
  };
}
