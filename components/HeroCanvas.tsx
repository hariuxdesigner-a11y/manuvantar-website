"use client";

import { useEffect, useRef } from "react";

/**
 * A slowly rotating wireframe torus drawn on a 2D canvas:
 * an engineered form, a 3D model and a connected network at once.
 * No WebGL dependency. Pauses offscreen. Static under reduced motion.
 */
export function HeroCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones: lighter canvas and ~30fps so the page stays responsive.
    const small = window.matchMedia("(max-width: 767px)").matches;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-signal").trim() || "#ff7a33";

    let w = 0,
      h = 0,
      dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(t);
    };

    // Torus geometry
    const U = 46,
      V = 18,
      R = 1,
      r = 0.42;
    const verts: [number, number, number][][] = [];
    for (let i = 0; i < U; i++) {
      const row: [number, number, number][] = [];
      const u = (i / U) * Math.PI * 2;
      for (let j = 0; j < V; j++) {
        const v = (j / V) * Math.PI * 2;
        row.push([(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]);
      }
      verts.push(row);
    }
    const hot = new Set(["4-3", "15-9", "27-14", "38-6"]);

    let mx = 0,
      my = 0,
      tx = 0,
      ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    let t = 0;
    function project(p: [number, number, number], a: number, b: number) {
      // rotate around Z by a, then X by b
      let [x, y, z] = p;
      const ca = Math.cos(a),
        sa = Math.sin(a);
      [x, y] = [x * ca - y * sa, x * sa + y * ca];
      const cb = Math.cos(b),
        sb = Math.sin(b);
      [y, z] = [y * cb - z * sb, y * sb + z * cb];
      const s = Math.min(w, h) * 0.36;
      const persp = 3.2 / (3.2 + y);
      return { x: w / 2 + x * s * persp, y: h / 2 - z * s * persp, d: y };
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      const a = time * 0.00012 + mx;
      const b = 1.05 + my;
      const P = verts.map((row) => row.map((p) => project(p, a, b)));
      ctx.lineWidth = 1;
      for (let i = 0; i < U; i++) {
        for (let j = 0; j < V; j++) {
          const p = P[i][j];
          const q1 = P[(i + 1) % U][j];
          const q2 = P[i][(j + 1) % V];
          const depth = (p.d + 1.5) / 3; // 0 near → 1 far
          const alpha = 0.08 + (1 - depth) * 0.32;
          ctx.strokeStyle = `rgba(0,59,137,${(alpha * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q1.x, q1.y);
          if (j % 2 === 0) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q2.x, q2.y);
          }
          ctx.stroke();
        }
      }
      // Highlighted nodes + connecting path
      const hp = [...hot].map((k) => {
        const [i, j] = k.split("-").map(Number);
        return P[i][j];
      });
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      hp.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;
      hp.forEach((p) => {
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    let raf = 0;
    let visible = true;
    let last = 0;
    const loop = (time: number) => {
      if (!small || time - last > 32) {
        t = time;
        last = time;
        draw(time);
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (reduce) return;
      if (visible && !raf) raf = requestAnimationFrame(loop);
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (!reduce) {
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    } else {
      draw(9000);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
