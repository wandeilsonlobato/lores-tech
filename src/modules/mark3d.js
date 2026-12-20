const NS = 'http://www.w3.org/2000/svg';

/**
 * Monta o símbolo LORES extrudado em CSS 3D: cada peça vira uma pilha de
 * camadas SVG em profundidades diferentes (as de trás com a cor de "borda").
 * Retorna { pieces: [outer...], inners: [inner...] } para animar
 * separadamente a entrada (outer) e a rolagem (inner).
 */
export function buildMark3D(root, { layers = 10, step = 1.5 } = {}) {
  const pieces = [];
  const inners = [];

  ['a', 'b', 'c'].forEach((id) => {
    const piece = document.createElement('div');
    piece.className = `m3d__piece m3d__piece--${id}`;
    const inner = document.createElement('div');
    inner.className = 'm3d__in';

    for (let i = layers; i >= 0; i--) {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 290 256');
      svg.setAttribute('class', i === 0 ? 'm3d__layer' : 'm3d__layer is-edge');
      svg.style.transform = `translateZ(${-i * step}px)`;
      const use = document.createElementNS(NS, 'use');
      use.setAttribute('href', `#piece-${id}`);
      svg.appendChild(use);
      inner.appendChild(svg);
    }

    piece.appendChild(inner);
    root.appendChild(piece);
    pieces.push(piece);
    inners.push(inner);
  });

  return { pieces, inners };
}

/** Posições "desmontadas" de cada peça (usadas na entrada e no CTA). */
export const EXPLODED = [
  { x: -150, y: -90, z: 260, rotationZ: -28, rotationY: 34 },
  { x: 60, y: 150, z: -220, rotationZ: 16, rotationX: -40 },
  { x: 190, y: -150, z: 340, rotationZ: 46, rotationY: -30 },
];
