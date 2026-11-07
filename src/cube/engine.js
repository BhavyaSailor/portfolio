// Pure cube logic (no DOM). Coordinates match CSS 3D space:
// x = right, y = down, z = toward the viewer.

export const FACE_DEFS = [
  { key: 'f', dir: [0, 0, 1] },
  { key: 'b', dir: [0, 0, -1] },
  { key: 'r', dir: [1, 0, 0] },
  { key: 'l', dir: [-1, 0, 0] },
  { key: 'u', dir: [0, -1, 0] },
  { key: 'd', dir: [0, 1, 0] },
];

// Opposite faces are opposite colors, like a real cube.
export const SIDE_COLOR = { u: 'yellow', d: 'white', f: 'blue', b: 'green', r: 'red', l: 'orange' };

const IDENTITY = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export const axisOf = (dir) => dir.findIndex((v) => v !== 0);

// 26 visible pieces (the hidden core is skipped).
export function createCubies() {
  const out = [];
  let id = 0;
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        out.push({ id: id++, home: [x, y, z], pos: [x, y, z], rot: [...IDENTITY] });
      }
    }
  }
  return out;
}

// Which local faces of a piece carry a sticker, and what color.
export function stickerFaces(cubie) {
  return FACE_DEFS.filter((f) => cubie.home[axisOf(f.dir)] === f.dir[axisOf(f.dir)]).map((f) => ({
    key: f.key,
    color: SIDE_COLOR[f.key],
  }));
}

// 3x3 matrices are row-major arrays of 9. These match CSS rotateX/Y/Z at ±90°.
const mul = (A, B) => {
  const C = new Array(9).fill(0);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      for (let k = 0; k < 3; k++) C[r * 3 + c] += A[r * 3 + k] * B[k * 3 + c];
  return C;
};
const apply = (M, v) => [0, 1, 2].map((r) => M[r * 3] * v[0] + M[r * 3 + 1] * v[1] + M[r * 3 + 2] * v[2]);

export function quarterTurn(axis, dir) {
  const s = dir; // sin(±90°); cos is 0
  if (axis === 0) return [1, 0, 0, 0, 0, -s, 0, s, 0];
  if (axis === 1) return [0, 0, s, 0, 1, 0, -s, 0, 0];
  return [0, -s, 0, s, 0, 0, 0, 0, 1];
}

export const layerIndices = (cubies, move) =>
  cubies.reduce((acc, c, i) => (c.pos[move.axis] === move.layer ? [...acc, i] : acc), []);

export function applyMove(cubies, move) {
  const R = quarterTurn(move.axis, move.dir);
  for (const i of layerIndices(cubies, move)) {
    const c = cubies[i];
    c.pos = apply(R, c.pos).map((v) => Math.round(v) + 0); // + 0 turns -0 into 0
    c.rot = mul(R, c.rot).map((v) => v + 0);
  }
}

export function isSolved(cubies) {
  return cubies.every(
    (c) => c.pos.every((v, i) => v === c.home[i]) && c.rot.every((v, i) => v === IDENTITY[i])
  );
}

// ── Moves ──────────────────────────────────────────────────
export const invertMoves = (moves) => [...moves].reverse().map((m) => ({ ...m, dir: -m.dir }));

export function randomScramble(count, rng = Math.random) {
  const moves = [];
  while (moves.length < count) {
    const move = {
      axis: Math.floor(rng() * 3),
      layer: rng() < 0.5 ? -1 : 1,
      dir: rng() < 0.5 ? -1 : 1,
    };
    const last = moves[moves.length - 1];
    if (last && last.axis === move.axis && last.layer === move.layer) continue; // no repeated face
    moves.push(move);
  }
  return moves;
}

export const randomBetween = (min, max, rng = Math.random) => min + (max - min) * rng();

// Splits `total` into `count` uneven pieces that add up to exactly `total`,
// so the solve speeds up and slows down like a person would.
export function splitDuration(total, count, rng = Math.random) {
  const weights = Array.from({ length: count }, () => 0.55 + rng());
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => (total * w) / sum);
}

// ── CSS helpers ────────────────────────────────────────────
export const rotationCss = (axis, deg) => `rotate${'XYZ'[axis]}(${deg}deg)`;

export function cubieTransform(c, rotation = '') {
  const [x, y, z] = c.pos;
  const r = c.rot;
  const m = `matrix3d(${r[0]},${r[3]},${r[6]},0,${r[1]},${r[4]},${r[7]},0,${r[2]},${r[5]},${r[8]},0,0,0,0,1)`;
  return `${rotation} translate3d(calc(var(--s) * ${x}), calc(var(--s) * ${y}), calc(var(--s) * ${z})) ${m}`;
}

// For tests: the stickers currently on the outside of the big cube.
export function outerStickers(cubies) {
  const out = [];
  for (const c of cubies) {
    for (const f of stickerFaces(c)) {
      const n = apply(c.rot, FACE_DEFS.find((d) => d.key === f.key).dir);
      const axis = axisOf(n);
      if (c.pos[axis] === n[axis]) out.push({ normal: n.join(','), color: f.color });
    }
  }
  return out;
}
