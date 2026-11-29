
// ── Glyphs (same icons as the website pipeline)
const GLYPH = {
  storyboard: `<rect x="4" y="8" width="18" height="13"/><rect x="26" y="8" width="18" height="13"/><rect x="4" y="27" width="18" height="13"/><rect x="26" y="27" width="18" height="13"/><circle cx="11" cy="14" r="2.5"/><path d="M30 18l4-5 4 5"/><path d="M8 37l5-5 5 5"/><path d="M30 33h10"/>`,
  layout: `<rect x="6" y="10" width="36" height="26"/><path d="M24 10v26M6 23h36" stroke-dasharray="2 3"/><path d="M14 36l-6 8M34 36l6 8"/><circle cx="24" cy="23" r="4"/>`,
  character: `<circle cx="24" cy="11" r="6"/><path d="M24 17v14M24 31l-7 11M24 31l7 11M24 21l-9 6M24 21l9 6"/><circle cx="24" cy="21" r="1.8" fill="currentColor"/><circle cx="24" cy="31" r="1.8" fill="currentColor"/>`,
  animation: `<path d="M4 42h40"/><path d="M8 40C11 14 17 14 20 40C23 22 28 22 31 40C33 30 37 30 39 40" stroke-dasharray="2 3"/><circle cx="8" cy="36" r="3"/><circle cx="14" cy="18" r="3"/><circle cx="25" cy="26" r="3"/><circle cx="35" cy="31" r="3" fill="currentColor"/>`,
  vfx: `<path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6"/><circle cx="24" cy="24" r="5" fill="currentColor"/>`,
  compositing: `<rect x="4" y="18" width="26" height="20"/><rect x="11" y="12" width="26" height="20"/><rect x="18" y="6" width="26" height="20" fill="currentColor" fill-opacity=".18"/>`,
  post: `<rect x="4" y="9" width="40" height="22"/><path d="M8 9v22M40 9v22" stroke-dasharray="2 2"/><path d="M21 15l8 5-8 5z" fill="currentColor"/><path d="M6 41h3M11 37v8M15 39v4M19 36v10M23 38v6M27 35v12M31 38v6M35 40v2M39 38v6"/>`,
  concept: `<path d="M18 34h12M19 39h10M21 44h6"/><path d="M24 4a12 12 0 0 1 7 22c-1.4 1-2 2.3-2 4h-10c0-1.7-.6-3-2-4A12 12 0 0 1 24 4z"/><path d="M19 18l5-5 5 5v7H19z" fill="currentColor" fill-opacity=".18"/>`,
  cad: `<path d="M24 6l16 9v18l-16 9-16-9V15z"/><path d="M8 15l16 9 16-9M24 24v18"/><path d="M16 10.5l16 9M32 10.5l-16 9" stroke-dasharray="2 3"/>`,
  material: `<circle cx="24" cy="24" r="16"/><path d="M14 18a12 12 0 0 1 10-6"/><circle cx="18" cy="17" r="2.5" fill="currentColor"/><path d="M8 26c6 6 26 6 32 0" stroke-dasharray="2 3"/>`,
  simulate: `<circle cx="20" cy="26" r="9"/><circle cx="20" cy="26" r="3" fill="currentColor"/><path d="M20 13v4M20 35v4M7 26h4M29 26h4M11 17l3 3M26 32l3 3M29 17l-3 3M14 32l-3 3"/><path d="M34 8a10 10 0 0 1 6 10"/><path d="M40 18l-3-2M40 18l1-3"/>`,
};
const icon = (g, size, color) => `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${GLYPH[g]}</svg>`;
const num = (i, size, color) => `<div style="font-family:GeistMono;font-size:${size * .42}px;color:${color};letter-spacing:.04em">${String(i + 1).padStart(2, "0")}</div>`;
const badge = (sec, i, size, color) => sec.glyph && GLYPH[sec.glyph] ? icon(sec.glyph, size * .57, color) : num(i, size, color);

// ── Custom animated art (920×700 canvas), driven by time
const CUSTOM = {
  bounce(t) { // squash-and-stretch ball with onion-skin arcs
    let h = `<line x1="80" y1="600" x2="840" y2="600" stroke="#0b1220" stroke-width="3"/>`;
    const pts = []; for (let i = 0; i <= 40; i++) { const x = 120 + i * 17; const ph = (i % 13) / 13; pts.push([x, 600 - 40 - Math.sin(ph * Math.PI) * (380 - i * 6)]); }
    h += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" stroke="rgba(0,59,137,.35)" stroke-width="3" stroke-dasharray="6 10" fill="none"/>`;
    pts.filter((_, i) => i % 3 === 0).forEach((p, i) => h += `<circle cx="${p[0]}" cy="${p[1]}" r="38" fill="none" stroke="rgba(11,18,32,.12)" stroke-width="2"/>`);
    const u = (t * .55) % 1; const i = Math.floor(u * 40), f = u * 40 - i; const a = pts[i], b = pts[Math.min(40, i + 1)];
    const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f); const sq = y > 540 ? 1 - (y - 540) / 90 : 1;
    h += `<ellipse cx="${x}" cy="${y + (1 - sq) * 20}" rx="${40 / Math.sqrt(sq)}" ry="${40 * sq}" fill="#003b89"/>`;
    return h;
  },
  burst(t) { // particles radiating from a centre
    let h = ""; const cx = 460, cy = 340;
    for (let i = 0; i < 90; i++) {
      const a = i * 2.39996, sp = 0.4 + (i * 37 % 100) / 100; const r = ((t * 140 * sp + i * 23) % 330);
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .8; const o = 1 - r / 330;
      h += `<circle cx="${x}" cy="${y}" r="${2 + 6 * o}" fill="${i % 7 === 0 ? "#ff7a33" : "#003b89"}" opacity="${o}"/>`;
    }
    h += `<circle cx="${cx}" cy="${cy}" r="${50 + 8 * Math.sin(t * 6)}" fill="#9cc2ff" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="26" fill="#003b89"/>`;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * .4; h += `<line x1="${cx + Math.cos(a) * 70}" y1="${cy + Math.sin(a) * 70}" x2="${cx + Math.cos(a) * 140}" y2="${cy + Math.sin(a) * 140}" stroke="#0b1220" stroke-width="3" stroke-linecap="round"/>`; }
    return h;
  },
  layers3(t) { // compositing layers separating then merging
    const s = Math.sin(clamp(t / 3) * Math.PI); let h = "";
    const names = ["BACKGROUND", "CHARACTERS", "EFFECTS"], fills = ["rgba(156,194,255,.25)", "rgba(245,243,239,.9)", "rgba(0,59,137,.15)"];
    names.forEach((n, i) => {
      const dx = (i - 1) * 120 * s, dy = (1 - i) * 70 * s;
      h += `<g transform="translate(${dx} ${dy})"><path d="M460 ${170} L760 ${300} L460 ${430} L160 ${300} Z" fill="${fills[i]}" stroke="${i === 2 ? "#003b89" : "#0b1220"}" stroke-width="3"/>
        <text x="460" y="${305}" text-anchor="middle" font-family="GeistMono" font-size="20" letter-spacing="3" fill="${i === 2 ? "#003b89" : "#667085"}" opacity="${s}">${n}</text></g>`;
    });
    h += `<text x="460" y="620" text-anchor="middle" font-family="GeistMono" font-size="22" letter-spacing="3" fill="#003b89" opacity="${1 - s}">FINAL SHOT</text>`;
    return h;
  },
  waveform(t) { // edit timeline + audio waveform + playhead
    let h = `<rect x="60" y="140" width="800" height="300" fill="none" stroke="#0b1220" stroke-width="3"/>`;
    const clips = [[60, 230], [230, 420], [420, 560], [560, 760], [760, 860]];
    clips.forEach(([a, b], i) => h += `<rect x="${a + 4}" y="${150}" width="${b - a - 8}" height="130" fill="${i % 2 ? "rgba(0,59,137,.15)" : "rgba(156,194,255,.3)"}" stroke="#003b89" stroke-width="2"/>`);
    for (let i = 0; i < 100; i++) { const x = 66 + i * 7.9; const a = 10 + 60 * Math.abs(Math.sin(i * .9) * Math.cos(i * .31)); h += `<line x1="${x}" y1="${370 - a / 2}" x2="${x}" y2="${370 + a / 2}" stroke="#0b1220" stroke-width="3"/>`; }
    const px = 60 + ((t * 120) % 800);
    h += `<line x1="${px}" y1="110" x2="${px}" y2="470" stroke="#ff7a33" stroke-width="4"/><path d="M${px - 12} 100 h24 l-12 14 z" fill="#ff7a33"/>
      <text x="60" y="530" font-family="GeistMono" font-size="22" letter-spacing="3" fill="#667085">EDIT · COLOUR · SOUND · DELIVERY</text>`;
    return h;
  },
  sphere(t) { // material ball with moving highlight
    const a = t * .8, hx = 460 + Math.cos(a) * 80, hy = 300 + Math.sin(a) * 50;
    return `<defs><radialGradient id="g1" cx="${(hx - 260) / 400}" cy="${(hy - 140) / 400}" r=".75"><stop offset="0" stop-color="#f5f3ef"/><stop offset=".35" stop-color="#9cc2ff"/><stop offset="1" stop-color="#003b89"/></radialGradient></defs>
      <ellipse cx="460" cy="560" rx="200" ry="34" fill="rgba(11,18,32,.15)"/>
      <circle cx="460" cy="340" r="200" fill="url(#g1)"/>
      <circle cx="460" cy="340" r="200" fill="none" stroke="#0b1220" stroke-width="3"/>
      ${[0, 1, 2].map(i => `<g transform="translate(${130 + i * 330} 640)"><circle r="22" fill="${["#0b1220", "#9cc2ff", "#ff7a33"][i]}"/></g>`).join("")}
      <text x="460" y="120" text-anchor="middle" font-family="GeistMono" font-size="22" letter-spacing="3" fill="#667085">MATERIALS · LIGHTING</text>`;
  },
  gear(t) { // two meshing gears + motion arcs
    const g = (cx, cy, r, teeth, rot) => { let p = ""; for (let i = 0; i < teeth * 2; i++) { const a = (i / (teeth * 2)) * Math.PI * 2 + rot; const rr = i % 2 ? r : r + 22; p += `${i ? "L" : "M"}${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`; } return `<path d="${p}Z" fill="none" stroke="#0b1220" stroke-width="4" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${r * .3}" fill="#003b89"/>`; };
    return g(360, 360, 140, 14, t * .8) + g(590, 220, 90, 9, -t * .8 * 14 / 9 + .2) +
      `<path d="M700 420 a140 140 0 0 1 -90 130" stroke="#ff7a33" stroke-width="4" fill="none" stroke-dasharray="10 8" stroke-dashoffset="${-t * 40}"/>`;
  },
};

// ── Art renderer: a site illustration (animated line drawing) or a custom animation
function art(key, t, D) {
  if (CUSTOM[key]) return `<svg class="abs" style="left:880px;top:200px" width="920" height="700" viewBox="0 0 920 700" fill="none">${CUSTOM[key](t)}</svg>`;
  const zoom = 1 + .06 * eio(L(t, 0, D));
  return `<div class="abs art" data-draw="1" style="left:880px;top:200px;width:920px;height:690px;overflow:hidden;border:2px solid rgba(11,18,32,.12)"><div style="width:100%;height:100%;transform:scale(${zoom})">${PLATES[key]}</div></div>`;
}
// Post-process after innerHTML: line-draw every stroke inside .art based on scene time.
function applyDraw(t) {
  document.querySelectorAll('.art[data-draw] svg').forEach(svg => {
    const els = svg.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect');
    const n = els.length || 1, k = eo(L(t, .2, 2.2));
    els.forEach((el, i) => {
      if (el.classList.contains('dash-flow')) { el.setAttribute('stroke-dashoffset', (-t * 30).toFixed(1)); return; }
      const ki = clamp(k * 1.6 - (i / n) * .6);
      el.setAttribute('pathLength', '1'); el.setAttribute('stroke-dasharray', '1 1'); el.setAttribute('stroke-dashoffset', (1 - ki).toFixed(4));
      const f = el.getAttribute('fill'); if (f && f !== 'none') el.style.opacity = clamp(ki * 1.4 - .3);
    });
    svg.querySelectorAll('text').forEach(tx => tx.style.opacity = clamp(k * 1.5 - .5));
  });
}

// ── Chrome
function chrome(t, D, secIdx = -1) {
  const C = window.CFG;
  let h = `<div class="grid"></div>
    <div class="abs" style="left:96px;top:72px;display:flex;align-items:center;gap:16px">${mark("#003b89", 56)}<div>${word("#003b89", 180)}<div class="label" style="font-size:13px;letter-spacing:.32em;color:#667085;margin-top:6px">Technologies</div></div></div>
    <div class="abs label" style="right:96px;top:92px;color:#667085">${C.label}</div>`;
  if (secIdx >= 0) {
    const S = C.sections, n = S.length, x0 = 96, x1 = 1824, y = 990;
    const fill = (secIdx + P(t, 0.2, 0.8)) / n;
    h += `<svg class="abs" style="left:0;top:0" width="${W}" height="${H}"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="rgba(11,18,32,.18)" stroke-width="2"/><line x1="${x0}" y1="${y}" x2="${lerp(x0, x1, fill)}" y2="${y}" stroke="#003b89" stroke-width="3"/>`;
    S.forEach((s, i) => {
      const cx = x0 + ((i + 0.5) / n) * (x1 - x0), on = i <= secIdx, cur = i === secIdx;
      h += `<circle cx="${cx}" cy="${y}" r="${cur ? 11 : 7}" fill="${on ? "#003b89" : "#f5f3ef"}" stroke="${on ? "#003b89" : "rgba(11,18,32,.35)"}" stroke-width="2"/>
        <text x="${cx}" y="${y + 44}" text-anchor="middle" font-family="GeistMono" font-size="${n > 6 ? 15 : 17}" letter-spacing="2" fill="${cur ? "#003b89" : "#667085"}">${String(i + 1).padStart(2, "0")} ${s.short.toUpperCase()}</text>`;
    });
    h += `</svg>`;
  }
  return h;
}
const outFade = (t, D, d = 0.35) => 1 - L(t, D - d, d);

// ── Scenes
const SCENES = {
  intro(t, D) {
    const C = window.CFG, ring = "MANUVANTAR · TECHNOLOGIES · CONNECTED · ";
    const m = P(t, 0.2, 1.0), w = P(t, 0.9, 0.8), ti = P(t, 1.5, 0.9), sub = P(t, 2.1, 0.8), wipe = eio(L(t, D - 0.6, 0.6));
    const fs = C.title.length > 26 ? 96 : 120;
    return `<div class="abs" style="inset:0;background:#003b89"></div>
      <svg class="abs" style="left:${W / 2 - 170}px;top:120px;transform:rotate(${t * 22}deg);opacity:${P(t, 0, .8)}" width="340" height="340" viewBox="0 0 200 200"><defs><path id="c" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs><text fill="rgba(245,243,239,.7)" font-family="GeistMono" font-size="11.5" letter-spacing="3"><textPath href="#c" textLength="505" lengthAdjust="spacing">${ring}</textPath></text></svg>
      <div class="abs" style="left:${W / 2 - 70}px;top:220px;clip-path:inset(${(1 - m) * 100}% 0 0 0)">${mark("#f5f3ef", 140)}</div>
      <div class="abs" style="left:${W / 2 - 150}px;top:500px;opacity:${w}">${word("#f5f3ef", 300)}</div>
      <div class="abs" style="left:0;right:0;top:${fs > 100 ? 600 : 610}px;text-align:center;color:#f5f3ef;font-size:${fs}px;font-weight:500;letter-spacing:-.045em;clip-path:inset(0 0 ${(1 - ti) * 100}% 0);transform:translateY(${(1 - ti) * 50}px)">${C.title}</div>
      <div class="abs" style="left:0;right:0;top:770px;text-align:center;color:#9cc2ff;font-size:48px;letter-spacing:-.01em;opacity:${sub};transform:translateY(${(1 - sub) * 20}px)">${C.subtitle}</div>
      <div class="abs" style="left:0;right:0;bottom:0;height:${wipe * H}px;background:#f5f3ef"></div>`;
  },
  what(t, D) {
    const C = window.CFG, o = outFade(t, D);
    let h = chrome(t, D);
    h += `<div class="abs" style="left:96px;top:250px;width:720px;opacity:${o}">
      <div class="label" style="color:#003b89;opacity:${P(t, .1, .8)}">${C.group}</div>
      <div style="margin-top:28px;font-size:88px;line-height:1;letter-spacing:-.045em;font-weight:500;clip-path:inset(0 0 ${(1 - P(t, .5, .8)) * 100}% 0)">${C.headline}</div>
      <div style="margin-top:44px;font-size:32px;line-height:1.4;color:#2e3646;opacity:${P(t, 1.2, .8)};transform:translateY(${(1 - P(t, 1.2, .8)) * 20}px)">${C.card}</div></div>`;
    h += `<div style="opacity:${o}">${art(C.visual, t, D)}</div>`;
    return h;
  },
  overview(t, D) {
    const C = window.CFG, o = outFade(t, D), S = C.sections, n = S.length;
    let h = chrome(t, D);
    h += `<div class="abs" style="left:96px;top:250px;opacity:${o}"><div class="label" style="color:#003b89;opacity:${P(t, .1, .8)}">${C.overviewLabel}</div>
      <div style="margin-top:24px;font-size:100px;font-weight:500;letter-spacing:-.045em;clip-path:inset(0 0 ${(1 - P(t, .2, .8)) * 100}% 0)">${C.overviewTitle}</div></div>`;
    const x0 = 220, x1 = 1700, y = 680, fill = P(t, 0.4, D - 0.9), sz = n > 6 ? 112 : 128;
    h += `<svg class="abs" style="left:0;top:0;opacity:${o}" width="${W}" height="${H}"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="rgba(11,18,32,.18)" stroke-width="3"/><line x1="${x0}" y1="${y}" x2="${lerp(x0, x1, fill)}" y2="${y}" stroke="#003b89" stroke-width="4"/></svg>`;
    S.forEach((s, i) => {
      const cx = lerp(x0, x1, i / (n - 1)), k = P(t, 0.4 + i * 0.2, 0.5), on = fill >= i / (n - 1) - .001;
      h += `<div class="abs" style="left:${cx - sz / 2}px;top:${y - sz / 2}px;width:${sz}px;height:${sz}px;border-radius:50%;background:${on ? "#003b89" : "#f5f3ef"};border:3px solid #003b89;display:grid;place-items:center;transform:scale(${k});opacity:${o}">${badge(s, i, sz, on ? "#f5f3ef" : "#003b89")}</div>
        <div class="abs" style="left:${cx - 140}px;width:280px;top:${y + sz / 2 + 26}px;text-align:center;opacity:${k * o}"><div style="font-size:${n > 6 ? 28 : 32}px;font-weight:500;letter-spacing:-.02em;line-height:1.15">${s.title}</div></div>`;
    });
    return h;
  },
  section(t, D, idx) {
    const C = window.CFG, s = C.sections[idx], n = C.sections.length, a = P(t, 0.1, 0.7), o = outFade(t, D);
    let h = chrome(t, D, idx);
    const fs = s.title.length > 22 ? 84 : 104;
    h += `<div class="abs" style="left:96px;top:220px;width:720px;opacity:${o}">
      <div style="display:flex;align-items:center;gap:28px;opacity:${a};transform:translateY(${(1 - a) * 30}px)">
        <div style="width:112px;height:112px;border-radius:50%;background:#003b89;display:grid;place-items:center">${badge(s, idx, 112, "#f5f3ef")}</div>
        <div class="label" style="color:#003b89;font-size:26px">${C.stepWord} ${String(idx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}</div></div>
      <div style="margin-top:36px;font-size:${fs}px;line-height:.98;letter-spacing:-.045em;font-weight:500;clip-path:inset(0 0 ${(1 - P(t, .25, .8)) * 100}% 0);transform:translateY(${(1 - P(t, .25, .8)) * 40}px)">${s.title}</div>
      <div style="margin-top:44px;border-top:2px solid #0b1220">`;
    s.items.slice(0, 3).forEach((it, i) => {
      const k = P(t, 0.9 + i * 0.4, 0.6);
      h += `<div style="display:flex;align-items:center;gap:20px;padding:20px 0;border-bottom:1px solid rgba(11,18,32,.15);opacity:${k};transform:translateX(${(1 - k) * -24}px)">
        <svg width="30" height="30" viewBox="0 0 30 30" style="flex:none"><circle cx="15" cy="15" r="14" fill="${k > .9 ? "#003b89" : "none"}" stroke="#003b89" stroke-width="2"/><path d="M9 15.5l4 4 8-9" fill="none" stroke="#f5f3ef" stroke-width="2.6" stroke-linecap="round" ${draw(P(t, 1.2 + i * 0.4, 0.5))}/></svg>
        <span style="font-size:32px;letter-spacing:-.01em;color:#2e3646">${it}</span></div>`;
    });
    h += `</div></div><div style="opacity:${o}">${art(s.art, t, D)}</div>`;
    return h;
  },
  benefits(t, D) {
    const C = window.CFG, o = outFade(t, D);
    let h = chrome(t, D);
    h += `<div class="abs" style="left:96px;top:230px;opacity:${o}"><div class="label" style="color:#003b89;opacity:${P(t, .1, .7)}">Benefits</div>
      <div style="margin-top:20px;font-size:100px;font-weight:500;letter-spacing:-.045em;clip-path:inset(0 0 ${(1 - P(t, .2, .8)) * 100}% 0)">${C.benefitsTitle}</div></div>`;
    C.benefits.forEach((b, i) => {
      const x = 96 + i * 588, k = P(t, 0.6 + i * 0.7, 0.9);
      h += `<div class="abs" style="left:${x}px;top:540px;width:540px;border-top:3px solid #0b1220;padding-top:30px;opacity:${k * o};transform:translateY(${(1 - k) * 40}px)">
        <div style="font-size:120px;font-weight:500;letter-spacing:-.05em;color:#003b89;line-height:1">${String(i + 1).padStart(2, "0")}</div>
        <div style="font-size:48px;font-weight:500;letter-spacing:-.03em;margin-top:24px">${b.title}</div>
        <div style="font-size:28px;line-height:1.4;color:#2e3646;margin-top:16px">${b.text}</div></div>`;
    });
    return h;
  },
  industries(t, D) {
    const C = window.CFG, o = outFade(t, D), rows = C.industries.slice(0, 7);
    let h = chrome(t, D);
    h += `<div class="abs" style="left:96px;top:230px;width:620px;opacity:${o}"><div class="label" style="color:#003b89;opacity:${P(t, .1, .7)}">Industries</div>
      <div style="margin-top:20px;font-size:96px;line-height:1;font-weight:500;letter-spacing:-.045em;clip-path:inset(0 0 ${(1 - P(t, .2, .8)) * 100}% 0)">Applied across industries.</div></div>
      <div class="abs" style="left:820px;top:230px;width:1004px;border-top:2px solid #0b1220;opacity:${o}">`;
    rows.forEach((r, i) => {
      const k = P(t, 0.5 + i * 0.28, 0.6);
      h += `<div style="display:grid;grid-template-columns:330px 1fr;align-items:center;padding:22px 0;border-bottom:1px solid rgba(11,18,32,.15);opacity:${k};transform:translateX(${(1 - k) * 30}px)">
        <span class="label" style="color:#667085;font-size:19px">${r.name}</span><span style="font-size:32px;letter-spacing:-.015em">${r.title}</span></div>`;
    });
    h += `</div>`;
    return h;
  },
  end(t, D) {
    const wipe = 1 - eio(L(t, 0, 0.6)), a = P(t, 0.4, 0.9), b = P(t, 1.0, 0.8), c = P(t, 1.5, 0.8);
    return `<div class="abs" style="inset:0;background:#003b89"></div><div class="abs" style="left:0;right:0;top:0;height:${wipe * H}px;background:#f5f3ef"></div>
      <div class="abs" style="left:${W / 2 - 160}px;top:150px;opacity:${a};transform:scale(${0.9 + 0.1 * a})">${stacked("#f5f3ef", 320)}</div>
      <div class="abs" style="left:0;right:0;top:470px;text-align:center;font-size:30px;letter-spacing:.3em;font-family:GeistMono;color:#9cc2ff;opacity:${a}">TECHNOLOGIES</div>
      <div class="abs" style="left:0;right:0;top:580px;text-align:center;color:#f5f3ef;font-size:110px;font-weight:500;letter-spacing:-.045em;clip-path:inset(0 0 ${(1 - b) * 100}% 0)">Let's discuss your project.</div>
      <div class="abs" style="left:0;right:0;top:760px;text-align:center;color:#f5f3ef;font-size:40px;opacity:${c}">manuvantar.com&nbsp;&nbsp;·&nbsp;&nbsp;info@manuvantar.com</div>`;
  },
};

window.render = (name, t, D) => {
  const m = /^sec(\d+)$/.exec(name);
  document.getElementById("stage").innerHTML = m ? SCENES.section(t, D, +m[1]) : SCENES[name](t, D);
  applyDraw(t);
};
window.ready = document.fonts.ready.then(() => true);
</script>
</body>
</html>
