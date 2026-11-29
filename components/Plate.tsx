import type { Visual } from "@/content/types";
import type { ReactNode } from "react";
import { DrawOnView } from "./DrawOnView";
import { MARK_PATH, MARK_VIEWBOX } from "./logoPaths";

/**
 * Original, generated line-drawings used as visual plates until real project
 * imagery is available. Each visual is deterministic, lightweight SVG.
 * To use a photo or video instead, pass `src` (and optionally `video`).
 */

const W = 400;
const H = 300;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const L = "var(--plate-line)";
const LS = "var(--plate-line-soft)";
const A = "var(--plate-accent)";

function GridBg({ step = 20 }: { step?: number }) {
  const lines: ReactNode[] = [];
  for (let x = step; x < W; x += step) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  for (let y = step; y < H; y += step) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  return (
    <g stroke={LS} strokeWidth={0.5}>
      {lines}
    </g>
  );
}

function Letterforms() {
  // Construction drawing of the Manuvantar mark: grid, guides, corner radius, the mark itself.
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={25} />
      <g stroke={L} strokeDasharray="2 4">
        <circle cx={185} cy={150} r={100} />
        <line x1={20} y1={75} x2={380} y2={75} />
        <line x1={20} y1={225} x2={380} y2={225} />
        <line x1={110} y1={20} x2={110} y2={280} />
        <line x1={260} y1={20} x2={260} y2={280} />
        <line x1={80} y1={255} x2={300} y2={35} />
      </g>
      <g stroke={A}>
        <circle cx={155} cy={120} r={37.5} />
        <line x1={155} y1={120} x2={128.5} y2={93.5} />
        <circle cx={155} cy={120} r={2.5} fill={A} />
      </g>
      <svg x={110} y={75} width={150} height={150} viewBox={MARK_VIEWBOX}>
        <path d={MARK_PATH} fill="var(--plate-ink)" fillRule="evenodd" />
      </svg>
      <g stroke={A}>
        <line x1={292} y1={75} x2={292} y2={225} />
        <line x1={286} y1={75} x2={298} y2={75} />
        <line x1={286} y1={225} x2={298} y2={225} />
      </g>
      <text x={302} y={154} fill={A} style={{ font: "9px var(--font-mono)" }}>1 : 1</text>
    </g>
  );
}

function Frames() {
  const r = rng(7);
  const bars: ReactNode[] = [];
  for (let i = 0; i < 64; i++) {
    const h = 4 + r() * 26;
    bars.push(<rect key={i} x={30 + i * 5.4} y={250 - h / 2} width={2} height={h} fill={LS} />);
  }
  return (
    <g fill="none" strokeWidth={1}>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {[0, 1, 2, 3, 4].map((c) => (
            <rect
              key={c}
              x={30 + c * 70}
              y={40 + row * 58}
              width={62}
              height={46}
              stroke={row === 1 && c === 2 ? A : L}
              fill={row === 1 && c === 2 ? "var(--plate-accent-soft)" : "none"}
            />
          ))}
        </g>
      ))}
      <path d="M190 104 l14 9 -14 9z" fill={A} />
      {bars}
      <line x1={205} y1={24} x2={205} y2={276} stroke={A} strokeWidth={1.2} />
      <rect x={199} y={18} width={12} height={8} fill={A} />
    </g>
  );
}

function Wireframe() {
  // Isometric stacked cylinders — a machined part.
  const cx = 200;
  const ell = (y: number, rx: number, k: string, stroke = L, dash?: string) => (
    <ellipse key={k} cx={cx} cy={y} rx={rx} ry={rx * 0.32} stroke={stroke} strokeDasharray={dash} />
  );
  const levels = [
    { y: 70, r: 60 },
    { y: 110, r: 60 },
    { y: 110, r: 120 },
    { y: 150, r: 120 },
    { y: 150, r: 85 },
    { y: 225, r: 85 },
  ];
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      {levels.map((l, i) => ell(l.y, l.r, `e${i}`))}
      {ell(70, 28, "bore", A)}
      {ell(225, 85, "base", L, "3 4")}
      {[-1, 1].map((s) => (
        <g key={s} stroke={L}>
          <line x1={cx + s * 60} y1={70} x2={cx + s * 60} y2={110} />
          <line x1={cx + s * 120} y1={110} x2={cx + s * 120} y2={150} />
          <line x1={cx + s * 85} y1={150} x2={cx + s * 85} y2={225} />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x = cx + Math.cos(a) * 102;
        const y = 110 + Math.sin(a) * 102 * 0.32;
        return <circle key={i} cx={x} cy={y} r={3} stroke={L} />;
      })}
      <line x1={cx} y1={20} x2={cx} y2={280} stroke={A} strokeDasharray="8 4 2 4" />
    </g>
  );
}

function Stereo() {
  const lines: ReactNode[] = [];
  const vx = 200;
  const vy = 120;
  for (let i = -10; i <= 10; i++) lines.push(<line key={`r${i}`} x1={vx} y1={vy} x2={vx + i * 40} y2={H} />);
  for (let j = 1; j <= 8; j++) {
    const y = vy + Math.pow(j / 8, 2) * (H - vy);
    lines.push(<line key={`h${j}`} x1={0} y1={y} x2={W} y2={y} />);
  }
  return (
    <g fill="none" strokeWidth={1}>
      <g stroke={LS}>{lines}</g>
      <line x1={0} y1={vy} x2={W} y2={vy} stroke={L} />
      <circle cx={160} cy={120} r={62} stroke={L} />
      <circle cx={240} cy={120} r={62} stroke={L} />
      <path d="M200 70 A62 62 0 0 1 200 170 A62 62 0 0 1 200 70" fill="var(--plate-accent-soft)" stroke={A} />
      <g stroke={A}>
        <path d="M188 128 l12 -22 12 22 z" />
        <circle cx={200} cy={120} r={2.5} fill={A} />
      </g>
    </g>
  );
}

function Blueprint() {
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={10} />
      <path d="M70 90 H260 V130 H320 V210 H70 Z" stroke="var(--plate-ink)" strokeWidth={1.6} />
      <circle cx={130} cy={150} r={28} stroke="var(--plate-ink)" strokeWidth={1.4} />
      <circle cx={130} cy={150} r={12} stroke={L} />
      <circle cx={260} cy={170} r={14} stroke={L} />
      <g stroke={L} strokeDasharray="10 3 2 3">
        <line x1={130} y1={70} x2={130} y2={230} />
        <line x1={50} y1={150} x2={340} y2={150} />
      </g>
      <g stroke={A}>
        <line x1={70} y1={245} x2={320} y2={245} />
        <line x1={70} y1={238} x2={70} y2={252} />
        <line x1={320} y1={238} x2={320} y2={252} />
        <line x1={345} y1={90} x2={345} y2={210} />
        <line x1={338} y1={90} x2={352} y2={90} />
        <line x1={338} y1={210} x2={352} y2={210} />
        <line x1={158} y1={122} x2={200} y2={60} />
        <line x1={200} y1={60} x2={240} y2={60} />
      </g>
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={262 + i * 6} y1={208} x2={262 + i * 6 + 20} y2={132} stroke={LS} />
      ))}
    </g>
  );
}

function Layers() {
  const layer = (y: number, k: number, accent = false) => (
    <path
      key={k}
      d={`M200 ${y} L320 ${y + 40} L200 ${y + 80} L80 ${y + 40} Z`}
      stroke={accent ? A : L}
      fill={accent ? "var(--plate-accent-soft)" : "var(--plate-bg)"}
    />
  );
  return (
    <g fill="none" strokeWidth={1}>
      <g stroke={LS} strokeDasharray="2 4">
        <line x1={80} y1={70} x2={80} y2={220} />
        <line x1={320} y1={70} x2={320} y2={220} />
        <line x1={200} y1={110} x2={200} y2={260} />
      </g>
      {[180, 130, 80, 30].map((y, i) => layer(y, i, i === 2))}
      <g stroke={L}>
        <circle cx={200} cy={70} r={14} />
        <rect x={150} y={157} width={26} height={14} transform="skewY(18)" />
      </g>
    </g>
  );
}

function Contour() {
  const r = rng(42);
  const rings: ReactNode[] = [];
  for (let k = 1; k <= 11; k++) {
    const pts: string[] = [];
    const base = k * 15;
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const n = 1 + 0.14 * Math.sin(a * 3 + k * 0.6) + 0.07 * Math.cos(a * 5 - k);
      pts.push(`${(185 + Math.cos(a) * base * 1.35 * n).toFixed(1)},${(150 + Math.sin(a) * base * n).toFixed(1)}`);
    }
    rings.push(<polyline key={k} points={pts.join(" ")} stroke={k === 6 ? A : k % 3 === 0 ? L : LS} />);
  }
  const tags = [
    [110, 100, 60, 46],
    [262, 120, 330, 70],
    [222, 205, 320, 240],
  ];
  return (
    <g fill="none" strokeWidth={1}>
      {rings}
      {tags.map(([x, y, tx, ty], i) => (
        <g key={i}>
          <rect x={x - 4} y={y - 4} width={8} height={8} fill={A} />
          <polyline points={`${x},${y} ${tx},${y} ${tx},${ty}`} stroke={L} />
          <rect x={tx - 22} y={ty - 9} width={44} height={18} stroke={L} fill="var(--plate-bg)" />
          <line x1={tx - 14} y1={ty} x2={tx + 4 + r() * 10} y2={ty} stroke={L} />
        </g>
      ))}
    </g>
  );
}

function Grid() {
  const blocks = (x: number, y: number, w: number, h: number, cols: number, k: string) => {
    const out: ReactNode[] = [];
    const pad = w * 0.07;
    out.push(<rect key={`${k}f`} x={x} y={y} width={w} height={h} stroke="var(--plate-ink)" />);
    out.push(<line key={`${k}b`} x1={x} y1={y + h * 0.1} x2={x + w} y2={y + h * 0.1} stroke={L} />);
    out.push(<rect key={`${k}h`} x={x + pad} y={y + h * 0.18} width={w - pad * 2} height={h * 0.26} fill="var(--plate-accent-soft)" stroke={A} />);
    const cw = (w - pad * 2 - (cols - 1) * 4) / cols;
    for (let c = 0; c < cols; c++)
      out.push(<rect key={`${k}c${c}`} x={x + pad + c * (cw + 4)} y={y + h * 0.5} width={cw} height={h * 0.38} stroke={L} />);
    return out;
  };
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      {blocks(30, 50, 220, 160, 3, "d")}
      {blocks(270, 80, 90, 130, 2, "t")}
      {blocks(300, 150, 52, 110, 1, "m")}
    </g>
  );
}

function Modules() {
  const box = (x: number, y: number, w: number, h: number, k: string, accent = false) => (
    <g key={k}>
      <rect x={x} y={y} width={w} height={h} rx={6} stroke={accent ? A : "var(--plate-ink)"} fill={accent ? "var(--plate-accent-soft)" : "var(--plate-bg)"} />
      <line x1={x + 10} y1={y + 14} x2={x + w * 0.55} y2={y + 14} stroke={L} />
      <line x1={x + 10} y1={y + 24} x2={x + w * 0.4} y2={y + 24} stroke={LS} />
    </g>
  );
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      <g stroke={L}>
        <polyline points="110,80 200,80 200,140" />
        <polyline points="290,80 200,80" />
        <polyline points="200,180 200,230 100,230" />
        <polyline points="200,230 300,230" />
      </g>
      <polyline points="110,80 200,80 200,140" stroke={A} className="dash-flow" />
      {box(40, 60, 80, 40, "a")}
      {box(280, 60, 80, 40, "b")}
      {box(150, 135, 100, 50, "core", true)}
      {box(40, 210, 80, 40, "c")}
      {box(280, 210, 80, 40, "d")}
    </g>
  );
}

function Nodes() {
  const r = rng(11);
  const pts = Array.from({ length: 22 }, () => [30 + r() * 340, 30 + r() * 240] as const);
  const edges: ReactNode[] = [];
  pts.forEach((p, i) => {
    pts.forEach((q, j) => {
      if (j <= i) return;
      const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (d < 95) edges.push(<line key={`${i}-${j}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={LS} />);
    });
  });
  const path = [3, 8, 14, 5, 19].map((i) => pts[i]);
  return (
    <g fill="none" strokeWidth={1}>
      {edges}
      <polyline points={path.map((p) => p.join(",")).join(" ")} stroke={A} strokeWidth={1.4} className="dash-flow" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={path.includes(p) ? 5 : 3} fill={path.includes(p) ? A : "var(--plate-bg)"} stroke={path.includes(p) ? A : L} />
      ))}
    </g>
  );
}

function Molecule() {
  // Fused hexagonal rings with substituents: a stylised molecular structure.
  const hex = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
    });
  const r = 34;
  const dx = r * Math.sqrt(3);
  const rings = [hex(150, 150, r), hex(150 + dx, 150, r), hex(150 + dx * 1.5, 150 - r * 1.5, r)];
  const atoms = new Map<string, readonly [number, number]>();
  rings.flat().forEach((p) => atoms.set(`${Math.round(p[0])},${Math.round(p[1])}`, p));
  const subs: [number, number, number, number][] = [
    [rings[0][3][0], rings[0][3][1], rings[0][3][0] - 40, rings[0][3][1]],
    [rings[0][1][0], rings[0][1][1], rings[0][1][0] - 18, rings[0][1][1] + 34],
    [rings[1][0][0], rings[1][0][1], rings[1][0][0] + 30, rings[1][0][1] + 24],
    [rings[2][5][0], rings[2][5][1], rings[2][5][0] + 22, rings[2][5][1] - 32],
  ];
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      <g transform="translate(22 32) scale(0.88)">
      {rings.map((ring, k) => (
        <polygon key={k} points={ring.map((p) => p.join(",")).join(" ")} stroke={k === 1 ? A : "var(--plate-ink)"} strokeWidth={1.4} fill={k === 1 ? "var(--plate-accent-soft)" : "none"} />
      ))}
      <circle cx={150} cy={150} r={r * 0.55} stroke={L} />
      {subs.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--plate-ink)" strokeWidth={1.4} />
          <circle cx={x2} cy={y2} r={7} fill="var(--plate-bg)" stroke={i === 2 ? A : L} />
        </g>
      ))}
      {[...atoms.values()].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="var(--plate-bg)" stroke="var(--plate-ink)" />
      ))}
      <ellipse cx={205} cy={140} rx={150} ry={95} stroke={LS} strokeDasharray="3 5" />
      </g>
    </g>
  );
}

function Architecture() {
  // Isometric wireframe of two building volumes on a site grid.
  const iso = (x: number, y: number, z: number) => [200 + (x - y) * 0.87, 205 + (x + y) * 0.5 - z] as const;
  const box = (x: number, y: number, w: number, d: number, h: number, k: string, accent = false) => {
    const p = [iso(x, y, 0), iso(x + w, y, 0), iso(x + w, y + d, 0), iso(x, y + d, 0), iso(x, y, h), iso(x + w, y, h), iso(x + w, y + d, h), iso(x, y + d, h)];
    const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    const floors: ReactNode[] = [];
    for (let z = 18; z < h; z += 18) {
      const f = [iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)];
      floors.push(<polyline key={`${k}f${z}`} points={f.map((q) => q.join(",")).join(" ")} stroke={LS} />);
    }
    return (
      <g key={k}>
        <polygon points={[p[4], p[5], p[6], p[7]].map((q) => q.join(",")).join(" ")} fill={accent ? "var(--plate-accent-soft)" : "var(--plate-bg)"} stroke="none" />
        {floors}
        {e.map(([a, b], i) => (
          <line key={i} x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} stroke={accent && i >= 4 && i < 8 ? A : "var(--plate-ink)"} />
        ))}
      </g>
    );
  };
  const grid: ReactNode[] = [];
  for (let i = -100; i <= 100; i += 20) {
    const a = iso(i, -100, 0), b = iso(i, 100, 0), c = iso(-100, i, 0), d = iso(100, i, 0);
    grid.push(<line key={`a${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={LS} />);
    grid.push(<line key={`b${i}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={LS} />);
  }
  const path = [iso(-90, 60, 0), iso(-10, 60, 0), iso(-10, -60, 0)];
  return (
    <g fill="none" strokeWidth={1}>
      {grid}
      {box(-60, -60, 50, 50, 140, "t", true)}
      {box(10, -40, 70, 40, 60, "l")}
      <polyline points={path.map((q) => q.join(",")).join(" ")} stroke={A} className="dash-flow" />
      <circle cx={path[0][0]} cy={path[0][1]} r={4} fill={A} />
    </g>
  );
}

function Printing() {
  // Side elevation of a house being 3D printed: gantry printer, nozzle laying the top bead.
  const ground = 250;
  const layers: ReactNode[] = [];
  const left = 85, right = 315, top = 140, step = 7;
  const openings = [
    { x0: 135, x1: 180, y0: 172, y1: 212 }, // window
    { x0: 228, x1: 262, y0: 186, y1: ground }, // door
  ];
  let i = 0;
  for (let y = ground - step / 2; y > top; y -= step, i++) {
    const segs: [number, number][] = [[left, right]];
    for (const o of openings) {
      if (y > o.y0 && y < o.y1) {
        const next: [number, number][] = [];
        for (const [a, b] of segs) {
          if (o.x0 > a) next.push([a, Math.min(b, o.x0)]);
          if (o.x1 < b) next.push([Math.max(a, o.x1), b]);
        }
        segs.splice(0, segs.length, ...next);
      }
    }
    segs.forEach(([a, b], k) =>
      layers.push(<line key={`${i}-${k}`} x1={a} y1={y} x2={b} y2={y} stroke="var(--plate-ink)" strokeWidth={4.2} strokeLinecap="round" />),
    );
  }
  const yTop = top - step / 2 + 1;
  const nozzleX = 236;
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      <g transform="translate(50 50) scale(0.75)">
      <line x1={20} y1={ground + 4} x2={380} y2={ground + 4} stroke={L} strokeWidth={1.5} />
      <path d={`M${left - 6} ${top - 4} L200 82 L${right + 6} ${top - 4}`} stroke={L} strokeDasharray="4 5" />
      {layers}
      <line x1={left} y1={yTop} x2={nozzleX} y2={yTop} stroke={A} strokeWidth={4.2} strokeLinecap="round" />
      {/* gantry */}
      <g stroke="var(--plate-ink)" strokeWidth={2}>
        <line x1={55} y1={ground + 4} x2={55} y2={52} />
        <line x1={345} y1={ground + 4} x2={345} y2={52} />
        <line x1={45} y1={52} x2={355} y2={52} />
        <rect x={nozzleX - 14} y={46} width={28} height={14} fill="var(--plate-bg)" />
        <line x1={nozzleX} y1={60} x2={nozzleX} y2={yTop - 12} />
      </g>
      <path d={`M${nozzleX - 7} ${yTop - 12} h14 l-5 8 h-4 z`} fill={A} stroke={A} />
      <line x1={nozzleX + 20} y1={53} x2={330} y2={53} stroke={A} className="dash-flow" />
      <g stroke={A}>
        <line x1={364} y1={yTop} x2={364} y2={ground} />
        <line x1={358} y1={yTop} x2={370} y2={yTop} />
        <line x1={358} y1={ground} x2={370} y2={ground} />
      </g>
      </g>
    </g>
  );
}

function Turnaround() {
  // Character model sheet: an original character shown front, three-quarter and side, on height guides.
  const guides = [62, 112, 172, 236];
  const Char = ({ x, view }: { x: number; view: "front" | "three" | "side" }) => {
    const eyeDx = view === "front" ? [-8, 8] : view === "three" ? [0, 13] : [12];
    const bodyW = view === "side" ? 26 : 36;
    return (
      <g stroke="var(--plate-ink)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
        <circle cx={x} cy={88} r={26} fill="var(--plate-bg)" />
        {view !== "front" && <path d={`M${x - 6} 63 q8 -14 20 -4`} />}
        {view === "front" && <path d={`M${x - 10} 64 q10 -14 20 0`} />}
        {eyeDx.map((d) => (
          <circle key={d} cx={x + d} cy={86} r={3.4} fill="var(--plate-ink)" stroke="none" />
        ))}
        <path d={view === "side" ? `M${x + 12} 98 q8 2 12 -2` : `M${x - 6 + (view === "three" ? 6 : 0)} 99 q6 5 12 0`} />
        <path d={`M${x - bodyW / 2} 120 q${bodyW / 2} -10 ${bodyW} 0 l4 50 h${-bodyW - 8} z`} fill="var(--plate-bg)" />
        {view !== "side" && <path d={`M${x - bodyW / 2} 126 l-14 30 M${x + bodyW / 2} 126 l14 30`} />}
        {view === "side" && <path d={`M${x} 126 l10 32`} />}
        <path d={view === "side" ? `M${x - 6} 170 v62 h12 M${x + 6} 170 v62 h12` : `M${x - 10} 170 v62 h-8 M${x + 10} 170 v62 h8`} />
      </g>
    );
  };
  return (
    <g fill="none" strokeWidth={1}>
      <GridBg step={20} />
      <g transform="translate(56 43) scale(0.72)">
      <g stroke={L} strokeDasharray="3 5">
        {guides.map((y) => <line key={y} x1={20} y1={y} x2={380} y2={y} />)}
      </g>
      <g stroke={A} strokeWidth={1}>
        <line x1={30} y1={guides[0]} x2={30} y2={guides[3]} />
        <line x1={24} y1={guides[0]} x2={36} y2={guides[0]} />
        <line x1={24} y1={guides[3]} x2={36} y2={guides[3]} />
      </g>
      <Char x={110} view="front" />
      <Char x={210} view="three" />
      <Char x={310} view="side" />
      {[["front", 110], ["3/4", 210], ["side", 310]].map(([t, x]) => (
        <text key={t} x={x} y={262} textAnchor="middle" fill={A} style={{ font: "10px var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{t}</text>
      ))}
      </g>
    </g>
  );
}

const MAP: Record<Visual, () => ReactNode> = {
  turnaround: Turnaround,
  printing: Printing,
  molecule: Molecule,
  architecture: Architecture,
  letterforms: Letterforms,
  frames: Frames,
  wireframe: Wireframe,
  stereo: Stereo,
  blueprint: Blueprint,
  layers: Layers,
  contour: Contour,
  grid: Grid,
  modules: Modules,
  nodes: Nodes,
};

export function Plate({
  visual,
  tone = "light",
  className = "",
  label,
  src,
  alt = "",
  video,
}: {
  visual: Visual;
  tone?: "light" | "dark" | "paper";
  className?: string;
  label?: string;
  src?: string;
  alt?: string;
  video?: string;
}) {
  const vars =
    tone === "dark"
      ? { "--plate-bg": "#072452", "--plate-line": "rgb(220 232 255 / .45)", "--plate-line-soft": "rgb(220 232 255 / .12)", "--plate-ink": "#f5f3ef", "--plate-accent": "#9cc2ff", "--plate-accent-soft": "rgb(156 194 255 / .2)" }
      : tone === "paper"
        ? { "--plate-bg": "var(--color-paper)", "--plate-line": "rgb(11 18 32 / .38)", "--plate-line-soft": "rgb(11 18 32 / .09)", "--plate-ink": "#0b1220", "--plate-accent": "#003b89", "--plate-accent-soft": "#dbe6f6" }
        : { "--plate-bg": "var(--color-paper-2)", "--plate-line": "rgb(11 18 32 / .38)", "--plate-line-soft": "rgb(11 18 32 / .09)", "--plate-ink": "#0b1220", "--plate-accent": "#003b89", "--plate-accent-soft": "#cddcf3" };
  const Visual = MAP[visual];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ ...(vars as React.CSSProperties), background: "var(--plate-bg)" }}
    >
      {video ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={video} poster={src} muted loop playsInline autoPlay aria-hidden />
      ) : src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="absolute inset-0 h-full w-full object-cover" src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <DrawOnView className="absolute inset-0">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={alt || "Abstract technical line drawing"}
        >
          <Visual />
        </svg>
        </DrawOnView>
      )}
      {label && (
        <span
          className="t-label absolute left-3 top-3"
          style={{ color: tone === "dark" ? "rgb(220 232 255 / .75)" : "var(--color-muted)" }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
