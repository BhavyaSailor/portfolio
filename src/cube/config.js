// ─────────────────────────────────────────────────────────────
// Cube settings. Change these numbers to tune the hero cube.
// ─────────────────────────────────────────────────────────────
export const CUBE_CONFIG = {
  // Each solve takes a random time between these two values (seconds).
  solveSecondsMin: 4,
  solveSecondsMax: 15,

  // How many random face turns the scramble uses.
  scrambleMoves: 20,

  // Time per face turn while scrambling (milliseconds).
  scrambleMoveMs: 110,

  // On page load, how long the scrambled cube sits before solving (milliseconds).
  firstSolveDelayMs: 1200,
};
