import { useCallback, useEffect, useRef, useState } from 'react';
import { CubeView } from '../cube/CubeView.js';
import { CUBE_CONFIG } from '../cube/config.js';
import { invertMoves, randomBetween, randomScramble, splitDuration } from '../cube/engine.js';

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function CubeSolver() {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const tokenRef = useRef({ cancelled: false });
  const timers = useRef([]);
  const reduced = useRef(false);

  const [phase, setPhase] = useState('solved'); // scrambled | scrambling | solving | solved
  const [ms, setMs] = useState(0);

  const wait = (delay) =>
    new Promise((resolve) => {
      timers.current.push(setTimeout(resolve, delay));
    });

  // Undoes the scramble over a random time between the configured limits.
  const solve = useCallback(async (token) => {
    const view = viewRef.current;
    if (!view) return;
    const moves = invertMoves(view.history);
    if (!moves.length) {
      setPhase('solved');
      return;
    }

    const totalMs = reduced.current
      ? 0
      : randomBetween(CUBE_CONFIG.solveSecondsMin, CUBE_CONFIG.solveSecondsMax) * 1000;
    const durations = reduced.current ? moves.map(() => 0) : splitDuration(totalMs, moves.length);

    setPhase('solving');
    setMs(0);
    const t0 = performance.now();
    const tick = setInterval(() => setMs(performance.now() - t0), 60);
    const finished = await view.play(moves, durations, token);
    clearInterval(tick);
    if (!finished || token.cancelled) return;

    setMs(reduced.current ? 0 : performance.now() - t0);
    setPhase('solved');
  }, []);

  const scramble = useCallback(async () => {
    const view = viewRef.current;
    const token = tokenRef.current;
    if (!view) return;

    setPhase('scrambling');
    setMs(0);
    const moves = randomScramble(CUBE_CONFIG.scrambleMoves);
    const per = reduced.current ? 0 : CUBE_CONFIG.scrambleMoveMs;
    const finished = await view.play(moves, moves.map(() => per), token);
    if (!finished) return;

    await wait(reduced.current ? 300 : 500);
    if (token.cancelled) return;
    solve(token);
  }, [solve]);

  useEffect(() => {
    reduced.current = prefersReduced();
    const view = new CubeView(hostRef.current);
    viewRef.current = view;
    const token = { cancelled: false };
    tokenRef.current = token;

    if (!reduced.current) {
      view.scrambleInstant(randomScramble(CUBE_CONFIG.scrambleMoves));
      setPhase('scrambled');
      timers.current.push(setTimeout(() => solve(token), CUBE_CONFIG.firstSolveDelayMs));
    }

    return () => {
      token.cancelled = true;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      view.destroy();
      viewRef.current = null;
    };
  }, [solve]);

  const timeText = reduced.current && phase === 'solved' && ms === 0 ? '—' : (ms / 1000).toFixed(2);
  const label = { scrambled: 'Scrambled', scrambling: 'Scrambling', solving: 'Solving', solved: 'Solved' }[phase];

  return (
    <div className="cube-wrap">
      <div
        ref={hostRef}
        className="cube-stage"
        role="img"
        aria-label="A 3D Rubik's cube that scrambles itself and then solves itself. Drag to rotate it."
      />

      <div className="cube-bar">
        <div className="timer" aria-hidden="true">
          <span className="timer-num">{timeText}</span>
          <span className="timer-label">{label}</span>
        </div>
        <button type="button" className="btn btn-ghost btn-small" onClick={scramble} disabled={phase !== 'solved'}>
          Scramble
        </button>
      </div>
      <p className="cube-hint" aria-hidden="true">Drag the cube to turn it.</p>
      <p className="sr-only" aria-live="polite">
        {phase === 'solved' && ms > 0 ? `Cube solved in ${(ms / 1000).toFixed(2)} seconds.` : ''}
      </p>
    </div>
  );
}
