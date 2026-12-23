/**
 * The drawing behind "If it looks simple, it was hard": V.1 is a tangle on a 6 by 6 grid, V.674 is one square.
 * Lines are [position, from, to].
 */
const horizontal = [[0, 0, 1], [0, 2, 4], [1, 0, 6], [2, 1, 6], [3, 2, 5], [4, 0, 3], [4, 4, 6], [5, 0, 6], [6, 2, 5]];
const vertical = [[0, 0, 1], [0, 4, 5], [1, 0, 2], [1, 4, 5], [2, 0, 6], [3, 0, 1], [3, 2, 4], [3, 5, 6], [4, 0, 6], [5, 1, 2], [5, 3, 6], [6, 1, 2], [6, 4, 5]];

export const VERSIONS = 674;
const V1 = horizontal.map(([y, a, b]) => `M${a} ${y}H${b}`).join('') + vertical.map(([x, a, b]) => `M${x} ${a}V${b}`).join('');
const V674 = 'M0 0H6V6H0Z';

// In between, V.1 loses its strokes one by one while the square gains its own. Always in the same order.
const first: string[] = [];
const last: string[] = [];
for (const [y, a, b] of horizontal) for (let x = a; x < b; x++) first.push(`M${x} ${y}h1`);
for (const [x, a, b] of vertical) for (let y = a; y < b; y++) first.push(`M${x} ${y}v1`);
for (let i = 0; i < 6; i++) last.push(`M${i} 0h1`, `M${i} 6h1`, `M0 ${i}v1`, `M6 ${i}v1`);
let seed = VERSIONS;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = (strokes: string[]) => strokes.map((s) => [random(), s] as const).sort((a, b) => a[0] - b[0]).map(([, s]) => s);
const leaving = shuffle(first.filter((s) => !last.includes(s)));
const arriving = shuffle(last.filter((s) => !first.includes(s)));

/** SVG path for any moment between V.1 (t = 0) and V.674 (t = 1). */
export function markPath(t: number): string {
  if (t <= 0) return V1;
  if (t >= 1) return V674;
  const gone = new Set(leaving.slice(0, Math.round(leaving.length * t)));
  return [...first.filter((s) => !gone.has(s)), ...arriving.slice(0, Math.round(arriving.length * t))].join('');
}
