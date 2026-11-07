import { FACE_DEFS, applyMove, createCubies, cubieTransform, isSolved, layerIndices, rotationCss, stickerFaces } from './engine.js';

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const el = (cls) => Object.assign(document.createElement('div'), { className: cls });

// Builds the 3D cube in the DOM and plays face turns on it.
// React never touches this subtree, so animation frames do not trigger renders.
export class CubeView {
  constructor(host) {
    this.host = host;
    this.cubies = createCubies();
    this.history = []; // turns made since the cube was last solved
    this.angles = { rx: -26, ry: -38 };
    this.destroyed = false;
    this.build();
    this.paintAll();
    this.bindDrag();
  }

  build() {
    this.host.textContent = '';
    this.float = el('cube-float');
    this.root = el('cube-view');
    this.els = this.cubies.map((c) => {
      const piece = el('cubie');
      const stickers = Object.fromEntries(stickerFaces(c).map((s) => [s.key, s.color]));
      for (const f of FACE_DEFS) {
        const face = el(`cface cf-${f.key}`);
        if (stickers[f.key]) face.dataset.c = stickers[f.key];
        piece.appendChild(face);
      }
      this.root.appendChild(piece);
      return piece;
    });
    this.float.appendChild(this.root);
    this.host.appendChild(this.float);
    this.applyAngles();
  }

  applyAngles() {
    this.root.style.transform = `rotateX(${this.angles.rx}deg) rotateY(${this.angles.ry}deg)`;
  }

  paint(i, rotation = '') {
    this.els[i].style.transform = cubieTransform(this.cubies[i], rotation);
  }

  paintAll() {
    this.cubies.forEach((_, i) => this.paint(i));
  }

  commit(move) {
    applyMove(this.cubies, move);
    const last = this.history[this.history.length - 1];
    // A turn followed by its opposite cancels out.
    if (last && last.axis === move.axis && last.layer === move.layer && last.dir === -move.dir) this.history.pop();
    else this.history.push({ ...move });
  }

  isSolved() {
    return isSolved(this.cubies);
  }

  reset() {
    this.cubies = createCubies();
    this.history = [];
  }

  // Puts the cube into a scrambled state with no animation.
  scrambleInstant(moves) {
    this.reset();
    moves.forEach((m) => this.commit(m));
    this.paintAll();
  }

  animate(move, ms, token) {
    return new Promise((resolve) => {
      if (token?.cancelled || this.destroyed) return resolve(false);
      const indices = layerIndices(this.cubies, move);
      if (ms <= 0) {
        this.commit(move);
        indices.forEach((i) => this.paint(i));
        return resolve(true);
      }
      const t0 = performance.now();
      const step = (now) => {
        if (token?.cancelled || this.destroyed) return resolve(false);
        const t = Math.min(1, Math.max(0, (now - t0) / ms));
        const rot = rotationCss(move.axis, move.dir * 90 * easeInOut(t));
        indices.forEach((i) => this.paint(i, rot));
        if (t < 1) return requestAnimationFrame(step);
        this.commit(move);
        indices.forEach((i) => this.paint(i));
        return resolve(true);
      };
      return requestAnimationFrame(step);
    });
  }

  // Plays moves one after another. Resolves true when finished, false if cancelled.
  async play(moves, durations, token) {
    for (let i = 0; i < moves.length; i++) {
      const ms = Array.isArray(durations) ? durations[i] : durations;
      if (!(await this.animate(moves[i], ms, token))) return false;
    }
    return true;
  }

  // Drag to rotate the whole cube. Touch drags only turn it sideways so the
  // page can still scroll vertically.
  bindDrag() {
    let last = null;
    this.onDown = (e) => {
      last = { x: e.clientX, y: e.clientY };
      this.host.setPointerCapture?.(e.pointerId);
    };
    this.onMove = (e) => {
      if (!last) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      this.angles.ry += dx * 0.6;
      if (e.pointerType !== 'touch') {
        this.angles.rx = Math.max(-80, Math.min(80, this.angles.rx - dy * 0.5));
      }
      this.applyAngles();
    };
    this.onUp = () => {
      last = null;
    };
    this.host.addEventListener('pointerdown', this.onDown);
    this.host.addEventListener('pointermove', this.onMove);
    this.host.addEventListener('pointerup', this.onUp);
    this.host.addEventListener('pointercancel', this.onUp);
  }

  destroy() {
    this.destroyed = true;
    this.host.removeEventListener('pointerdown', this.onDown);
    this.host.removeEventListener('pointermove', this.onMove);
    this.host.removeEventListener('pointerup', this.onUp);
    this.host.removeEventListener('pointercancel', this.onUp);
    this.host.textContent = '';
  }
}
