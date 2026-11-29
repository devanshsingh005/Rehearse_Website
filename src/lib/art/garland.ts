/**
 * A pine branch with red berries, like the one in the corner of the app's
 * winter screens. Built once at build time and served as /art/garland.svg.
 * The branch enters from the right edge; flip it with CSS for a left corner.
 */
export function garlandSvg(seed = 3): string {
  const random = (() => {
    let a = seed * 7919 + 104729;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();

  type Pt = [number, number];
  const bezier = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
  ];
  const tangent = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => [
    2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]),
    2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]),
  ];
  const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
  const r1 = (n: number) => Math.round(n * 10) / 10;

  // Branches: start, control point, tip, needle length.
  const main: [Pt, Pt, Pt] = [[436, 14], [292, 0], [64, 64]];
  const at = (t: number) => bezier(...main, t);
  const branches: { p: [Pt, Pt, Pt]; len: number; width: number }[] = [
    { p: main, len: 27, width: 3.2 },
    { p: [at(0.1), add(at(0.1), [8, 44]), add(at(0.1), [-14, 124])], len: 23, width: 2.4 },
    { p: [at(0.42), add(at(0.42), [-28, 20]), add(at(0.42), [-84, 70])], len: 21, width: 2.2 },
    { p: [at(0.68), add(at(0.68), [-24, -10]), add(at(0.68), [-62, -8])], len: 17, width: 1.8 },
    { p: [at(0.24), add(at(0.24), [-16, 26]), add(at(0.24), [-34, 66])], len: 18, width: 1.8 },
  ];

  // Needles, grouped by color so each color is one <path>.
  const greens = ['#1d4f34', '#2b6d45', '#3f8a59', '#5aa772'];
  const needles: string[][] = greens.map(() => []);
  for (const { p, len } of branches) {
    const steps = Math.round(Math.hypot(p[2][0] - p[0][0], p[2][1] - p[0][1]) / 3.1);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const [x, y] = bezier(...p, t);
      const [dx, dy] = tangent(...p, t);
      const heading = Math.atan2(dy, dx);
      for (const side of [-1, 1]) {
        const angle = heading + side * ((38 + random() * 18) * Math.PI) / 180;
        const length = len * (1 - 0.5 * t) * (0.78 + random() * 0.4);
        const color = Math.floor(random() * random() * greens.length + (random() < 0.25 ? 1 : 0)) % greens.length;
        needles[color].push(`M${Math.round(x)} ${Math.round(y)}l${Math.round(Math.cos(angle) * length)} ${Math.round(Math.sin(angle) * length)}`);
      }
    }
  }

  const branchPaths = branches.map(({ p, width }) => ({
    d: `M${r1(p[0][0])} ${r1(p[0][1])}Q${r1(p[1][0])} ${r1(p[1][1])} ${r1(p[2][0])} ${r1(p[2][1])}`,
    width,
  }));

  // Berry clusters hang just below the branch.
  const clusterAt = (point: Pt, dy: number) => {
    const c = add(point, [0, dy]);
    return [
      { x: c[0] - 7, y: c[1] + 3, r: 6.6, stem: point },
      { x: c[0] + 6.5, y: c[1] + 5, r: 6.2, stem: point },
      { x: c[0] - 0.5, y: c[1] - 4.5, r: 6.9, stem: point },
    ];
  };
  const berries = [
    ...clusterAt(at(0.3), 16),
    ...clusterAt(bezier(...branches[2].p, 0.45), 14),
    ...clusterAt(at(0.6), 14),
    ...clusterAt(bezier(...branches[1].p, 0.55), 10),
  ];

  const uid = `g${seed}`;
  const out: string[] = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">`);
  out.push(
    `<defs><radialGradient id="${uid}b" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#f4655d"/><stop offset=".55" stop-color="#c8292f"/><stop offset="1" stop-color="#861a1f"/></radialGradient></defs>`,
  );
  out.push(`<g fill="none" stroke="#5e3e24" stroke-linecap="round">`);
  for (const b of branchPaths) out.push(`<path d="${b.d}" stroke-width="${b.width}"/>`);
  out.push(`</g><g fill="none" stroke-linecap="round">`);
  needles.forEach((list, i) => out.push(`<path d="${list.join('')}" stroke="${greens[i]}" stroke-width="${i === 3 ? 1.4 : 1.8}"/>`));
  out.push(`</g><g stroke="#5e3e24" stroke-width="1.2" fill="none">`);
  for (const b of berries) out.push(`<path d="M${r1(b.stem[0])} ${r1(b.stem[1])}L${r1(b.x)} ${r1(b.y)}"/>`);
  out.push(`</g><g>`);
  for (const b of berries) {
    out.push(`<circle cx="${r1(b.x)}" cy="${r1(b.y)}" r="${b.r}" fill="url(#${uid}b)"/>`);
    out.push(`<circle cx="${r1(b.x - 2.2)}" cy="${r1(b.y - 2.4)}" r="1.7" fill="#fff" opacity=".6"/>`);
  }
  out.push(`</g></svg>`);
  return out.join('');
}
