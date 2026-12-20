// Eenvoudige lijngrafiek in SVG. punten: [{x: Date, y: number}], gesorteerd op datum.
export function lijnGrafiek(punten, { label = '', eenheid = '', min = null, max = null } = {}) {
  if (!punten.length) return '<p class="leeg">Nog geen gegevens.</p>';
  const W = 640, H = 240, L = 44, R = 12, T = 16, B = 32;
  const ys = punten.map((p) => p.y);
  let lo = min ?? Math.min(...ys), hi = max ?? Math.max(...ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const xs = punten.map((p) => +p.x);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const sx = (x) => (x1 === x0 ? L + (W - L - R) / 2 : L + ((x - x0) / (x1 - x0)) * (W - L - R));
  const sy = (y) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  const pad = punten.map((p, i) => `${i ? 'L' : 'M'}${sx(+p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
  const ticks = [lo, (lo + hi) / 2, hi];
  const datum = (d) => new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
  return `
  <svg class="grafiek" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${ticks.map((t) => `<line x1="${L}" x2="${W - R}" y1="${sy(t)}" y2="${sy(t)}" class="raster"/>
      <text x="${L - 8}" y="${sy(t) + 4}" text-anchor="end" class="as">${fmt(t)}</text>`).join('')}
    <path d="${pad}" class="lijn"/>
    ${punten.map((p) => `<circle cx="${sx(+p.x)}" cy="${sy(p.y)}" r="4" class="punt"><title>${datum(p.x)}: ${fmt(p.y)} ${eenheid}</title></circle>`).join('')}
    <text x="${L}" y="${H - 8}" class="as">${datum(x0)}</text>
    <text x="${W - R}" y="${H - 8}" text-anchor="end" class="as">${datum(x1)}</text>
  </svg>`;
}

const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString('nl-NL');
