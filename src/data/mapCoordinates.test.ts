import test from 'node:test';
import assert from 'node:assert/strict';
import { SR_COORDS_S26 } from './mapCoordinates.ts';
import { SR_MAP_URL } from '../constants/mapAssets.ts';

function collectPoints(node: unknown, path = 'root', out: Array<{ path: string; x: number; y: number }> = []) {
  if (!node || typeof node !== 'object') return out;
  if ('x' in node && 'y' in node) {
    const pt = node as { x: unknown; y: unknown };
    assert.equal(typeof pt.x, 'number', `${path}.x must be a number`);
    assert.equal(typeof pt.y, 'number', `${path}.y must be a number`);
    out.push({ path, x: pt.x as number, y: pt.y as number });
    return out;
  }
  if (Array.isArray(node)) {
    node.forEach((item, idx) => collectPoints(item, `${path}[${idx}]`, out));
    return out;
  }
  for (const [k, v] of Object.entries(node)) {
    collectPoints(v, `${path}.${k}`, out);
  }
  return out;
}

test('SR_MAP_URL uses the centralized local map asset path', () => {
  assert.equal(SR_MAP_URL, '/assets/lol/map11.png');
});

test('all SR_COORDS_S26 normalized points stay within [0, 100]', () => {
  const pts = collectPoints(SR_COORDS_S26);
  assert.ok(pts.length >= 60, `Expected full Season 2026 coordinate coverage, found ${pts.length}`);
  for (const pt of pts) {
    assert.ok(Number.isFinite(pt.x) && pt.x >= 0 && pt.x <= 100, `${pt.path}.x out of bounds: ${pt.x}`);
    assert.ok(Number.isFinite(pt.y) && pt.y >= 0 && pt.y <= 100, `${pt.path}.y out of bounds: ${pt.y}`);
  }
});

test('SR_COORDS_S26 covers all 22 turrets, 12 jungle camps, and asymmetric Tri-bushes', () => {
  assert.equal(Object.keys(SR_COORDS_S26.turrets.blue).length, 11);
  assert.equal(Object.keys(SR_COORDS_S26.turrets.red).length, 11);
  assert.equal(Object.keys(SR_COORDS_S26.jungleCamps).length, 12);
  // Top Tri-bush lies closer to Red Top turret (top-left quadrant), Bot Tri-bush closer to Blue Bot (bottom-right)
  assert.ok(SR_COORDS_S26.triBushes.topRed.x < 30 && SR_COORDS_S26.triBushes.topRed.y < 25);
  assert.ok(SR_COORDS_S26.triBushes.botBlue.x > 70 && SR_COORDS_S26.triBushes.botBlue.y > 75);
});
