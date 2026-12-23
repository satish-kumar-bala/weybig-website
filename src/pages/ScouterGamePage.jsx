import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { WAITLIST_URL } from '@/config/scouter.js';
const SHOTS = 10;
const R = 0.03;
const POCKETS = [{
  x: 0,
  y: 0,
  r: 0.075
}, {
  x: 1,
  y: 0,
  r: 0.075
}, {
  x: 0,
  y: 1,
  r: 0.065
}, {
  x: 1,
  y: 1,
  r: 0.065
}, {
  x: 0,
  y: 2,
  r: 0.075
}, {
  x: 1,
  y: 2,
  r: 0.075
}];
const MAX_SPEED = 4.6;
const DECEL = 1.15;
const CUSHION = 0.78;
const COLOURS = ['#F2C230', '#8A5530', '#2C6BD6', '#E46FA8', '#1B1B1B'];
const RED = '#D7262E';
async function api(body) {
  const r = await fetch(WAITLIST_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.message || 'Something went wrong. Please try again.');
  return d;
}
function weekKey(d = new Date()) {
  const ist = new Date(d.getTime() + 330 * 60000);
  const day = (ist.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() - day)).toISOString().slice(0, 10);
}
function scoreOf(results) {
  let s = 0,
    streak = 0;
  for (const r of results) {
    if (r === 'P') {
      s += 100 + 20 * streak;
      streak++;
    } else if (r === 'F') {
      s = Math.max(0, s - 50);
      streak = 0;
    } else streak = 0;
  }
  return s;
}
function streakOf(results) {
  let n = 0;
  for (let i = results.length - 1; i >= 0 && results[i] === 'P'; i--) n++;
  return n;
}
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  let a = h >>> 0;
  return () => {
    a = a + 0x6d2b79f5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function layout(week, i) {
  const rnd = seeded(`scouter-pot-${week}-${i}`);
  const free = (p, others, gap) => others.every(o => Math.hypot(o.x - p.x, o.y - p.y) > gap) && POCKETS.every(k => Math.hypot(k.x - p.x, k.y - p.y) > 0.17);
  const pick = (others, gap, box) => {
    for (let n = 0; n < 400; n++) {
      const p = {
        x: box[0] + rnd() * (box[1] - box[0]),
        y: box[2] + rnd() * (box[3] - box[2])
      };
      if (free(p, others, gap)) return p;
    }
    return {
      x: 0.5,
      y: 1.4
    };
  };
  const target = pick([], 0, [0.14, 0.86, 0.22, 1.78]);
  let cue;
  for (let n = 0; n < 400; n++) {
    const d = 0.3 + rnd() * (0.25 + i * 0.05);
    const a = rnd() * Math.PI * 2;
    const p = {
      x: target.x + Math.cos(a) * d,
      y: target.y + Math.sin(a) * d
    };
    if (p.x > 0.08 && p.x < 0.92 && p.y > 0.08 && p.y < 1.92 && free(p, [target], 0.2)) {
      cue = p;
      break;
    }
  }
  cue = cue || pick([target], 0.25, [0.1, 0.9, 0.1, 1.9]);
  const balls = [{
    id: 'cue',
    x: cue.x,
    y: cue.y,
    vx: 0,
    vy: 0,
    colour: '#F7F5EE',
    in: false
  }, {
    id: 'target',
    x: target.x,
    y: target.y,
    vx: 0,
    vy: 0,
    colour: COLOURS[(i + 1) % COLOURS.length],
    in: false
  }];
  if (i >= 6) {
    const b = pick([cue, target], 0.12, [0.1, 0.9, 0.1, 1.9]);
    balls.push({
      id: 'red',
      x: b.x,
      y: b.y,
      vx: 0,
      vy: 0,
      colour: RED,
      in: false
    });
  }
  return balls;
}
function step(balls, dt, events) {
  let moving = false;
  for (const b of balls) {
    if (b.in) continue;
    const sp = Math.hypot(b.vx, b.vy);
    if (sp > 0) {
      const ns = Math.max(0, sp - DECEL * dt);
      if (ns < 0.004) {
        b.vx = 0;
        b.vy = 0;
      } else {
        b.vx *= ns / sp;
        b.vy *= ns / sp;
        moving = true;
      }
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    for (const k of POCKETS) {
      if (Math.hypot(b.x - k.x, b.y - k.y) < k.r) {
        b.in = true;
        b.vx = 0;
        b.vy = 0;
        events.push(b.id);
        break;
      }
    }
    if (b.in) continue;
    rebound(b);
  }
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i],
        c = balls[j];
      if (a.in || c.in) continue;
      const dx = c.x - a.x,
        dy = c.y - a.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 2 * R) {
        const nx = dx / d,
          ny = dy / d;
        const overlap = 2 * R - d;
        a.x -= nx * overlap / 2;
        a.y -= ny * overlap / 2;
        c.x += nx * overlap / 2;
        c.y += ny * overlap / 2;
        const rel = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny;
        if (rel > 0) {
          const imp = rel * 0.97;
          a.vx -= imp * nx;
          a.vy -= imp * ny;
          c.vx += imp * nx;
          c.vy += imp * ny;
          moving = true;
        }
      }
    }
  }
  return moving;
}
function firstContact(balls, angle) {
  const cue = balls[0];
  const dx = Math.cos(angle),
    dy = Math.sin(angle);
  let best = null;
  for (const b of balls.slice(1)) {
    if (b.in) continue;
    const fx = b.x - cue.x,
      fy = b.y - cue.y;
    const t = fx * dx + fy * dy;
    if (t <= 0) continue;
    const perp2 = fx * fx + fy * fy - t * t;
    const rr = (2 * R) ** 2;
    if (perp2 > rr) continue;
    const back = Math.sqrt(rr - perp2);
    const hit = t - back;
    if (!best || hit < best.t) best = {
      t: hit,
      ball: b,
      gx: cue.x + dx * hit,
      gy: cue.y + dy * hit
    };
  }
  return best;
}
function toCushion(x, y, dx, dy) {
  const ts = [];
  if (dx > 0) ts.push((1 - R - x) / dx);
  if (dx < 0) ts.push((R - x) / dx);
  if (dy > 0) ts.push((2 - R - y) / dy);
  if (dy < 0) ts.push((R - y) / dy);
  return Math.max(0, Math.min(...ts));
}
const RAIL = 0.082;
const NOSE = 0.012;
const CUSHIONS = [];
function cushion(x, y, tx, ty, length, nx, ny) {
  const at = (along, depth) => [x + tx * along + nx * depth, y + ty * along + ny * depth];
  CUSHIONS.push([at(-0.026, -0.035), at(0, -NOSE), at(length, -NOSE), at(length + 0.026, -0.035)]);
}
for (const x of [0, 1]) {
  for (const [a, b] of [[0.084, 0.923], [1.077, 1.916]]) cushion(x, a, 0, 1, b - a, 1 - 2 * x, 0);
}
for (const y of [0, 2]) cushion(0.084, y, 1, 0, 0.832, 0, 1 - y);
function rebound(b) {
  for (const path of CUSHIONS) {
    for (let i = 1; i < path.length; i++) {
      const [x, y] = path[i - 1],
        [ex, ey] = path[i];
      const dx = ex - x,
        dy = ey - y;
      const u = Math.min(1, Math.max(0, ((b.x - x) * dx + (b.y - y) * dy) / (dx * dx + dy * dy)));
      const sx = b.x - x - u * dx,
        sy = b.y - y - u * dy;
      const d = Math.hypot(sx, sy);
      if (d >= R + NOSE || d === 0) continue;
      const nx = sx / d,
        ny = sy / d;
      b.x += nx * (R + NOSE - d);
      b.y += ny * (R + NOSE - d);
      const speed = b.vx * nx + b.vy * ny;
      if (speed < 0) {
        b.vx -= (1 + CUSHION) * speed * nx;
        b.vy -= (1 + CUSHION) * speed * ny;
      }
    }
  }
}
function tableView(width, height, wide) {
  const scale = (wide ? height : width) / (1 + 2 * RAIL);
  return {
    width,
    height,
    wide,
    scale
  };
}
function tablePoint(view, px, py) {
  const {
    height,
    wide,
    scale
  } = view;
  return wide ? {
    x: (height - py) / scale - RAIL,
    y: px / scale - RAIL
  } : {
    x: px / scale - RAIL,
    y: py / scale - RAIL
  };
}
function disc(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = fill;
  ctx.fill();
}
function draw(ctx, view, balls, aim, showAim, lensOn, power, stroke) {
  const {
    width,
    height,
    wide,
    scale
  } = view;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  if (wide) {
    ctx.translate(0, height);
    ctx.rotate(-Math.PI / 2);
  }
  ctx.scale(scale, scale);
  ctx.translate(RAIL, RAIL);
  const wood = ctx.createLinearGradient(0, 0, 1, 2);
  for (const [stop, color] of [[0, '#795338'], [.18, '#39261f'], [.48, '#68432d'], [.78, '#35241e'], [1, '#754e34']]) wood.addColorStop(stop, color);
  ctx.fillStyle = wood;
  ctx.fillRect(-RAIL, -RAIL, 1 + 2 * RAIL, 2 + 2 * RAIL);
  ctx.lineWidth = .002;
  ctx.strokeStyle = '#bd9062';
  ctx.strokeRect(-.072, -.072, 1.144, 2.144);
  const felt = ctx.createRadialGradient(.38, .84, .04, .5, 1, 1.24);
  felt.addColorStop(0, '#237e62');
  felt.addColorStop(.72, '#14634d');
  felt.addColorStop(1, '#104a3a');
  ctx.fillStyle = felt;
  ctx.fillRect(-.042, -.042, 1.084, 2.084);
  ctx.strokeStyle = '#a4cfb98a';
  ctx.lineWidth = .002;
  ctx.beginPath();
  ctx.moveTo(0, 1.6);
  ctx.lineTo(1, 1.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(.5, 1.6, .16, 0, Math.PI);
  ctx.stroke();
  for (const [x, y] of [[.5, .18], [.5, .54], [.5, 1], [.34, 1.6], [.5, 1.6], [.66, 1.6]]) disc(ctx, x, y, .004, '#c3ddd0aa');
  for (const k of POCKETS) {
    ctx.save();
    ctx.translate(k.x, k.y);
    disc(ctx, 0, 0, k.r + .012, '#a98652');
    const well = ctx.createRadialGradient(0, -.013, .006, 0, 0, k.r);
    well.addColorStop(0, '#030908');
    well.addColorStop(.8, '#07120e');
    well.addColorStop(1, '#322b20');
    disc(ctx, 0, 0, k.r, well);
    ctx.restore();
  }
  for (const path of CUSHIONS) {
    ctx.beginPath();
    path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = '#277f5f';
    ctx.fill();
    ctx.beginPath();
    path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = NOSE * 2;
    ctx.strokeStyle = '#124b38';
    ctx.stroke();
    ctx.lineWidth = .003;
    ctx.strokeStyle = '#68aa81';
    ctx.stroke();
  }
  for (const x of [-.058, 1.058]) for (const y of [.25, .5, .75, 1.25, 1.5, 1.75]) disc(ctx, x, y, .004, '#dbc59b');
  const cue = balls[0],
    dx = Math.cos(aim),
    dy = Math.sin(aim);
  if (showAim && !cue.in) {
    const rail = toCushion(cue.x, cue.y, dx, dy);
    const hit = firstContact(balls, aim);
    const length = Math.min(rail, hit?.t ?? Infinity, lensOn ? Infinity : .34);
    ctx.strokeStyle = lensOn ? '#68ffe8' : '#d6f3d9b0';
    ctx.lineWidth = .003;
    ctx.setLineDash([.012, .012]);
    ctx.beginPath();
    ctx.moveTo(cue.x, cue.y);
    ctx.lineTo(cue.x + dx * length, cue.y + dy * length);
    ctx.stroke();
    ctx.setLineDash([]);
    if (hit && hit.t <= length) {
      ctx.beginPath();
      ctx.arc(hit.gx, hit.gy, R, 0, Math.PI * 2);
      ctx.stroke();
      const ux = (hit.ball.x - hit.gx) / (2 * R),
        uy = (hit.ball.y - hit.gy) / (2 * R);
      const len = Math.min(toCushion(hit.ball.x, hit.ball.y, ux, uy), lensOn ? Infinity : .09);
      ctx.beginPath();
      ctx.moveTo(hit.ball.x, hit.ball.y);
      ctx.lineTo(hit.ball.x + ux * len, hit.ball.y + uy * len);
      ctx.stroke();
    }
  }
  if ((showAim || stroke > 0) && !cue.in) {
    ctx.save();
    ctx.translate(cue.x, cue.y);
    ctx.rotate(aim);
    ctx.translate(-R - (.009 + .095 * power / 100) * stroke, 0);
    const shaft = ctx.createLinearGradient(-.79, 0, 0, 0);
    for (const [stop, color] of [[0, '#31212a'], [.25, '#633b2b'], [.27, '#c09259'], [.72, '#e9c88d'], [.96, '#f5dfb8'], [.965, '#fef5da'], [.99, '#fef5da'], [1, '#68a4ae']]) shaft.addColorStop(stop, color);
    ctx.beginPath();
    ctx.moveTo(-.79, -.012);
    ctx.lineTo(0, -.0055);
    ctx.lineTo(0, .0055);
    ctx.lineTo(-.79, .012);
    ctx.closePath();
    ctx.fillStyle = shaft;
    ctx.shadowColor = '#07140dbb';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    ctx.fill();
    ctx.restore();
  }
  for (const b of balls) {
    if (b.in) continue;
    disc(ctx, b.x + .005, b.y + .009, R * 1.06, '#092b2366');
    const g = ctx.createRadialGradient(b.x - R * .33, b.y - R * .42, 0, b.x, b.y, R);
    g.addColorStop(0, b.colour);
    g.addColorStop(.48, b.colour);
    g.addColorStop(1, shade(b.colour));
    disc(ctx, b.x, b.y, R, g);
    disc(ctx, b.x - R * .34, b.y - R * .43, R * .14, '#fff9');
    if (b.id === 'target' && showAim) {
      ctx.lineWidth = .0025;
      ctx.strokeStyle = '#b1efce';
      ctx.beginPath();
      ctx.arc(b.x, b.y, R + .009, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.round(v * 0.45);
  return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
}
export default function ScouterGamePage() {
  if (new URLSearchParams(window.location.search).get('weekly') === '1') return <WeeklyChallenge />;
  return <>
    <Helmet><title>Pot Rush · 3D snooker and pool | Scouter</title></Helmet>
    <iframe title="Pot Rush 3D snooker and pool" src="/pot-rush/index.html" allow="autoplay; clipboard-write; fullscreen" style={{
      position: 'fixed',
      inset: 0,
      width: '100%',
      height: '100%',
      border: 0,
      background: '#100e18'
    }} />
    {}
    <style>{`.pr-quit{position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:10;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:rgba(5,11,13,.78);color:#E6F4F2;border:1px solid rgba(61,245,224,.45);font:600 14px 'DM Sans',system-ui,sans-serif;text-decoration:none;backdrop-filter:blur(6px)}
@media (max-width:767px){.pr-quit{bottom:auto;top:62px;padding:6px 12px;font-size:13px}}`}</style>
    <a className="pr-quit" href="/scouter/game/?weekly=1" aria-label="Quit Pot Rush 3D and go back to the games">✕ Quit game</a>
  </>;
}
function WeeklyChallenge() {
  const [phase, setPhase] = useState('intro');
  const [week, setWeek] = useState(() => weekKey());
  const [board, setBoard] = useState(null);
  const [shot, setShot] = useState(0);
  const [results, setResults] = useState('');
  const [lenses, setLenses] = useState(1);
  const [lensOn, setLensOn] = useState(false);
  const [power, setPower] = useState(55);
  const [rolling, setRolling] = useState(false);
  const [flash, setFlash] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    email: '',
    newsOptIn: true,
    website: ''
  });
  const [sent, setSent] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const ballsRef = useRef([]);
  const aimRef = useRef(-Math.PI / 2);
  const sizeRef = useRef(tableView(300, 558, false));
  const rafRef = useRef(0);
  const advanceRef = useRef(0);
  const strokeRef = useRef(0);
  const roundWeek = useRef(week);
  const st = useRef({});
  st.current = {
    phase,
    rolling,
    lensOn,
    shot,
    results,
    lenses,
    week,
    power
  };
  useEffect(() => {
    api({
      action: 'game_top'
    }).then(d => {
      if (d.week) setWeek(d.week);
      setBoard(d.top || []);
    }).catch(() => setBoard([]));
  }, []);
  const repaint = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    if (!ballsRef.current.length) return;
    const view = sizeRef.current;
    const ctx = c.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, view, ballsRef.current, aimRef.current, !st.current.rolling, st.current.lensOn, st.current.power, st.current.rolling ? strokeRef.current : 1);
  }, []);
  const fit = useCallback(() => {
    const c = canvasRef.current,
      w = wrapRef.current;
    if (!c || !w) return;
    const viewport = document.documentElement;
    const wide = viewport.clientWidth >= 700 || viewport.clientWidth > viewport.clientHeight && viewport.clientHeight < 550;
    const ratio = (2 + 2 * RAIL) / (1 + 2 * RAIL);
    const aspect = wide ? ratio : 1 / ratio;
    const budget = Math.max(wide ? 200 : 305, viewport.clientHeight - 298);
    const W = Math.floor(Math.min(w.clientWidth, budget * aspect, wide ? 1040 : 440));
    const H = W / aspect;
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    c.style.width = W + 'px';
    c.style.height = H + 'px';
    sizeRef.current = tableView(W, H, wide);
    repaint();
  }, [repaint]);
  useEffect(() => {
    if (phase !== 'play') return undefined;
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [phase, fit]);
  useEffect(() => {
    repaint();
  }, [lensOn, rolling, shot, power, repaint]);
  const setUpShot = i => {
    ballsRef.current = layout(roundWeek.current, i);
    const [cue, t] = ballsRef.current;
    aimRef.current = Math.atan2(t.y - cue.y, t.x - cue.x) + 0.35;
    setLensOn(false);
    setShot(i);
    requestAnimationFrame(repaint);
  };
  const start = () => {
    setResults('');
    setLenses(1);
    setSent(null);
    setErr('');
    setFlash('');
    roundWeek.current = week;
    setRolling(false);
    setPower(55);
    setUpShot(0);
    setPhase('play');
  };
  const pointerAim = e => {
    if (st.current.rolling) return;
    const c = canvasRef.current;
    const rect = c.getBoundingClientRect();
    const view = sizeRef.current;
    const point = tablePoint(view, (e.clientX - rect.left) * view.width / rect.width, (e.clientY - rect.top) * view.height / rect.height);
    const cue = ballsRef.current[0];
    if (!cue || Math.hypot(point.y - cue.y, point.x - cue.x) < R * .5) return;
    aimRef.current = Math.atan2(point.y - cue.y, point.x - cue.x);
    repaint();
  };
  const nudge = deg => {
    if (st.current.rolling) return;
    aimRef.current += deg * Math.PI / 180;
    repaint();
  };
  const finishShot = events => {
    const {
      shot: i,
      results: res,
      lenses: l
    } = st.current;
    const fouled = events.includes('cue');
    const potted = events.includes('target');
    const r = fouled ? 'F' : potted ? 'P' : 'M';
    const next = res + r;
    const streak = streakOf(next);
    let nl = l;
    if (r === 'P' && streak > 0 && streak % 3 === 0) {
      nl = l + 1;
      setLenses(nl);
    }
    setResults(next);
    setFlash(r === 'P' ? streak > 1 ? `Pot! ${streak} in a row` : 'Pot!' : r === 'F' ? 'Foul: cue ball potted (−50)' : 'Missed');
    if (nl > l) setFlash(`Pot! ${streak} in a row · Lens earned`);
    advanceRef.current = window.setTimeout(() => {
      setRolling(false);
      setFlash('');
      if (i + 1 >= SHOTS) setPhase('end');else setUpShot(i + 1);
    }, 1300);
  };
  const shoot = () => {
    if (st.current.rolling || st.current.phase !== 'play') return;
    const cue = ballsRef.current[0];
    const sp = Math.max(5, power) / 100 * MAX_SPEED;
    if (!cue || cue.in) return;
    cue.vx = Math.cos(aimRef.current) * sp;
    cue.vy = Math.sin(aimRef.current) * sp;
    if (st.current.lensOn) {
      setLenses(n => n - 1);
      setLensOn(false);
    }
    setRolling(true);
    st.current.rolling = true;
    const events = [];
    const strikeAt = performance.now() + 120;
    let last = strikeAt,
      accumulator = 0;
    const interval = 1 / 240;
    const tick = now => {
      strokeRef.current = Math.max(0, Math.min(1, (strikeAt - now) / 120));
      if (now >= strikeAt) {
        accumulator += Math.min(.075, (now - last) / 1000);
        last = now;
        while (accumulator >= interval) {
          step(ballsRef.current, interval, events);
          accumulator -= interval;
        }
      }
      repaint();
      if (now >= strikeAt && ballsRef.current.every(b => b.in || !b.vx && !b.vy)) finishShot(events);else rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(advanceRef.current);
  }, []);
  const quit = () => {
    if (!window.confirm('Quit this round? Your score so far will not be saved.')) return;
    cancelAnimationFrame(rafRef.current);
    clearTimeout(advanceRef.current);
    st.current.rolling = false;
    setRolling(false);
    setFlash('');
    setLensOn(false);
    setPhase('intro');
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    if (phase !== 'play') return undefined;
    const onKey = e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') {
        nudge(e.shiftKey ? -0.2 : -1);
        e.preventDefault();
      }
      if (e.key === 'ArrowRight') {
        nudge(e.shiftKey ? 0.2 : 1);
        e.preventDefault();
      }
      if (e.key === ' ' && !e.repeat && e.target.tagName !== 'BUTTON') {
        shoot();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const d = await api({
        action: 'game_submit',
        week: roundWeek.current,
        results,
        ...form
      });
      setSent(d);
      if (d.top) setBoard(d.top);
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  };
  const score = scoreOf(results);
  const streak = streakOf(results);
  return <div className="sg">
      <Helmet>
        <title>Scouter games — free snooker & pool games, weekly prizes | Weybig</title>
        <meta name="description" content="Free snooker and pool games from Scouter: Pot Rush 3D (snooker and pool, race the ghosts or a friend) and the weekly Pot Challenge, where the top 3 win Scouter goodies. No purchase needed." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" rel="stylesheet" />
      </Helmet>
      <style>{CSS}</style>
      <header className="sg-top">
        <a className="sg-brand" href="/scouter">SCOUTER</a>
        {phase !== 'play' && <a className="sg-exit" href="/scouter">← Back to Scouter</a>}
        <span className="sg-tag">
          Pot Challenge · week of {phase === 'intro' ? week : roundWeek.current}
          {phase !== 'intro' && <>
              {' '}·{' '}
              <a href="/scouter/game" style={{
            color: 'var(--neon)'
          }}>
                Play Pot Rush 3D
              </a>
            </>}
        </span>
      </header>

      {phase === 'intro' && <main className="sg-intro">
          {}
          <section className="sg-pick">
            <p className="sg-eyebrow">Scouter games · snooker &amp; pool · free · no purchase needed</p>
            <h1>Pick your game</h1>
            <div className="sg-games">
              <a className="sg-game sg-game-3d" href="/scouter/game">
                <img src="/images/scouter/pot-rush-3d.webp" alt="Pot Rush 3D: a snooker table in 3D, ready for the break." />
                <div className="sg-game-body">
                  <span className="sg-badge">3D · just for fun</span>
                  <h2>Pot Rush 3D · snooker &amp; pool</h2>
                  <p>Real 3D snooker and pool. Race the ghosts, or play a friend.</p>
                  <span className="sg-cta">Play Pot Rush 3D</span>
                </div>
              </a>
              <div className="sg-game">
                <img src="/images/scouter/scouter-character-aiming.webp" alt="The Scouter character in a purple cap lining up a snooker shot, with a green aim line to the pocket." />
                <div className="sg-game-body">
                  <span className="sg-badge sg-badge-gold">Weekly · win goodies</span>
                  <h2>Pot Challenge · snooker</h2>
                  <p>Ten tables, the same for everyone this week. Pot the ringed ball. Top 3 win Scouter goodies.</p>
                  <button type="button" className="sg-cta" onClick={start}>Play Pot Challenge</button>
                </div>
              </div>
            </div>
          </section>
          <section className="sg-cols">
            <div className="sg-card">
              <h2>How to play</h2>
              <ul>
                <li>Touch or drag on the table to aim. Use ◀ ▶ for fine aim. On a keyboard, hold Shift with an arrow key for the smallest adjustment.</li>
                <li>Set the power, then press <strong>Shoot</strong> (or Space).</li>
                <li>Pot = 100. Each pot in a row adds +20 more. Potting the white = −50.</li>
                <li>From table 7, a red sits in the way.</li>
              </ul>
            </div>
            <div className="sg-card sg-lens">
              <h2>Gadget: Scouter Lens</h2>
              <p>Switch it on and see the full line for one shot: where the white meets the ball and where that ball goes. This is what Scouter does on a real table.</p>
              <p className="sg-fine">You start with 1. Earn 1 more for every 3 pots in a row. Lenses are earned only by playing; they are never sold.</p>
            </div>
            <div className="sg-card">
              <h2>This week's top 10</h2>
              <Board board={board} />
            </div>
          </section>
          <Rules />
        </main>}

      {phase === 'play' && <main className="sg-play">
          <div className="sg-hud" aria-live="polite">
            <button type="button" className="sg-quit" onClick={quit}>✕ Quit</button>
            <span>Table <strong>{Math.min(shot + 1, SHOTS)}</strong>/{SHOTS}</span>
            <span>Score <strong>{score}</strong></span>
            <span>Streak <strong>{streak}</strong></span>
          </div>
          <div className="sg-dots" aria-hidden="true">
            {Array.from({
          length: SHOTS
        }, (_, i) => <i key={i} className={results[i] === 'P' ? 'p' : results[i] === 'F' ? 'f' : results[i] === 'M' ? 'm' : i === shot ? 'now' : ''} />)}
          </div>
          <div className="sg-table" ref={wrapRef}>
            <canvas ref={canvasRef} tabIndex={0} aria-label="Snooker table. Tap or drag to aim. Arrow keys adjust aim. Hold Shift for finer aim. Space shoots." onPointerDown={e => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pointerAim(e);
        }} onPointerMove={e => {
          if (e.buttons) pointerAim(e);
        }} />
            {flash && <div className="sg-flash" role="status">{flash}</div>}
          </div>
          <div className="sg-controls">
            <div className="sg-row">
              <button type="button" className="sg-nudge" onClick={() => nudge(-0.5)} disabled={rolling} aria-label="Aim left a little">◀</button>
              <label className="sg-power">
                <span>Power <strong>{power}%</strong></span>
                <input type="range" min="5" max="100" value={power} onChange={e => setPower(Number(e.target.value))} disabled={rolling} />
              </label>
              <button type="button" className="sg-nudge" onClick={() => nudge(0.5)} disabled={rolling} aria-label="Aim right a little">▶</button>
            </div>
            <div className="sg-row">
              <button type="button" className={`sg-lensbtn${lensOn ? ' on' : ''}`} onClick={() => setLensOn(v => !v)} aria-pressed={lensOn} disabled={rolling || lenses < 1 && !lensOn}>
                Scouter Lens × {lenses}{lensOn ? ' · ON' : ''}
              </button>
              <button type="button" className="sg-cta" onClick={shoot} disabled={rolling}>{rolling ? flash ? 'Shot complete' : 'In play' : 'Shoot'}</button>
            </div>
          </div>
        </main>}

      {phase === 'end' && <main className="sg-end">
          <p className="sg-eyebrow">Your score</p>
          <div className="sg-big">{score}</div>
          <p className="sg-lede">{results.split('').filter(r => r === 'P').length} of {SHOTS} potted.</p>
          {!sent ? <form className="sg-card sg-form" onSubmit={submit}>
              <h2>Enter this week's challenge</h2>
              <p className="sg-fine">Free. Your best score this week counts. Only your first name is shown on the board.</p>
              <input placeholder="First name" value={form.firstName} onChange={e => setForm({
          ...form,
          firstName: e.target.value
        })} required maxLength={60} autoComplete="given-name" />
              <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({
          ...form,
          email: e.target.value
        })} required maxLength={120} autoComplete="email" />
              <input className="sg-hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => setForm({
          ...form,
          website: e.target.value
        })} aria-hidden="true" />
              <label className="sg-check">
                <input type="checkbox" checked={form.newsOptIn} onChange={e => setForm({
            ...form,
            newsOptIn: e.target.checked
          })} />
                Also send me Scouter launch news and invitations to future challenges and events
              </label>
              {err && <p className="sg-err">{err}</p>}
              <button type="submit" className="sg-cta" disabled={busy}>{busy ? 'Sending…' : 'Enter my score'}</button>
            </form> : <div className="sg-card">
              <h2>{sent.rank ? `You are #${sent.rank} this week` : 'Score entered'}</h2>
              <p>Your best this week: <strong>{sent.best}</strong>. Play again to beat it.</p>
              <Board board={board} />
            </div>}
          <div className="sg-row sg-endbtns">
            <button type="button" className="sg-cta" onClick={start}>Play again</button>
            <a className="sg-ghost" href="/scouter">See Scouter</a>
          </div>
          <Rules />
        </main>}
    </div>;
}
function Board({
  board
}) {
  if (board === null) return <p className="sg-fine">Loading…</p>;
  if (!board.length) return <p className="sg-fine">No scores yet this week. Be the first.</p>;
  return <ol className="sg-board">
      {board.map((b, i) => <li key={i}><span>{b.name}</span><strong>{b.score}</strong></li>)}
    </ol>;
}
function Rules() {
  return <details className="sg-rules">
      <summary>Challenge rules</summary>
      <ul>
        <li>Free to enter. No purchase or pre-order is needed, and buying anything gives no extra tries or advantage.</li>
        <li>Each week runs Monday to Sunday (India time). Everyone plays the same ten tables that week.</li>
        <li>Your best score of the week counts. Ties go to whoever reached the score first.</li>
        <li>The top 3 each week win Scouter goodies (non-cash). Winners are contacted by email and confirm their skill by playing a short live round with us before anything is sent.</li>
        <li>Scores that look automated or tampered with are removed.</li>
        <li>Questions: contact@weybig.com.</li>
      </ul>
    </details>;
}
const CSS = `
.sg{--bg:#050B0D;--surface:#0B1719;--text:#E6F4F2;--muted:#8FAAA6;--neon:#3DF5E0;--ink:#022A26;--cap:#7B5CF0;--err:#FF8A80;
  min-height:100vh;background:radial-gradient(900px 500px at 80% -10%,rgba(123,92,240,.16),transparent 60%),radial-gradient(900px 500px at 10% 0%,rgba(61,245,224,.08),transparent 60%),var(--bg);
  color:var(--text);font-family:'DM Sans',system-ui,sans-serif;padding-bottom:40px}
.sg h1,.sg h2,.sg-brand,.sg-cta,.sg-big{font-family:'Barlow Condensed','DM Sans',sans-serif;text-transform:uppercase;letter-spacing:.01em}
.sg-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px clamp(16px,4vw,48px);border-bottom:1px solid rgba(61,245,224,.08)}
.sg-brand{font-weight:800;font-size:22px;letter-spacing:.08em;color:var(--text);text-decoration:none}
.sg-tag{color:var(--muted);font-size:13px}
.sg-intro,.sg-end{max-width:1100px;margin:0 auto;padding:clamp(20px,4vw,48px) clamp(16px,4vw,48px);display:flex;flex-direction:column;gap:24px}
.sg-pick h1{margin-bottom:18px}
.sg-quit{background:transparent;color:var(--text);border:1px solid rgba(255,138,128,.5);border-radius:999px;padding:6px 14px;font:600 14px 'DM Sans',system-ui,sans-serif;cursor:pointer}
.sg-quit:hover,.sg-quit:focus-visible{border-color:var(--err);color:var(--err);outline:none}
.sg-exit{color:var(--muted);font-size:14px;text-decoration:none;border:1px solid rgba(143,170,166,.35);border-radius:999px;padding:6px 14px}
.sg-exit:hover{color:var(--text)}
@media (max-width:520px){.sg-top .sg-tag{display:none}}
.sg-games{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.sg-game{display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(17,35,38,.92),rgba(9,20,22,.92));border:1px solid rgba(61,245,224,.18);border-radius:20px;overflow:hidden;color:var(--text);text-decoration:none}
.sg-game-3d{border-color:rgba(61,245,224,.55);box-shadow:0 0 36px rgba(61,245,224,.14)}
.sg-game img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;border-bottom:1px solid rgba(61,245,224,.12)}
.sg-game-body{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:18px 20px 20px;flex:1}
.sg-game-body h2{font-size:clamp(30px,3.6vw,42px);line-height:1;margin:0;font-weight:800}
.sg-game-body p{color:var(--muted);margin:0 0 6px;line-height:1.5;flex:1}
.sg-badge{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--neon);border:1px solid rgba(61,245,224,.4);border-radius:999px;padding:4px 10px}
.sg-badge-gold{color:#FFD36B;border-color:rgba(255,211,107,.45)}
.sg-game-3d:hover,.sg-game-3d:focus-visible{border-color:var(--neon)}
.sg-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:center}
.sg-hero img{width:100%;border-radius:20px;border:1px solid rgba(123,92,240,.35);box-shadow:0 20px 60px rgba(123,92,240,.18)}
.sg-eyebrow{color:var(--neon);font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin:0 0 8px}
.sg h1{font-size:clamp(48px,7vw,88px);line-height:.92;margin:0 0 14px;font-weight:800;text-wrap:balance}
.sg-lede{color:var(--muted);font-size:17px;line-height:1.55;margin:0 0 18px;max-width:34em}
.sg-cta{background:var(--neon);color:var(--ink);border:0;border-radius:999px;padding:12px 28px;font-weight:800;font-size:20px;cursor:pointer;box-shadow:0 0 24px rgba(61,245,224,.25)}
.sg-cta:disabled{opacity:.45;cursor:default}
.sg-cta:focus-visible,.sg-ghost:focus-visible,.sg-nudge:focus-visible,.sg-lensbtn:focus-visible{outline:2px solid #fff;outline-offset:3px}
.sg-ghost{color:var(--neon);border:1px solid rgba(61,245,224,.45);border-radius:999px;padding:11px 22px;text-decoration:none;font-weight:600}
.sg-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.sg-card{background:linear-gradient(180deg,rgba(17,35,38,.92),rgba(9,20,22,.92));border:1px solid rgba(61,245,224,.16);border-radius:18px;padding:18px 20px}
.sg-card h2{font-size:24px;margin:0 0 10px;font-weight:700}
.sg-card ul{margin:0;padding-left:18px;color:var(--muted);line-height:1.6;font-size:15px}
.sg-lens{border-color:rgba(123,92,240,.45);background:linear-gradient(180deg,rgba(40,28,80,.6),rgba(12,14,30,.9))}
.sg-lens p{color:var(--text);line-height:1.55;font-size:15px;margin:0 0 10px}
.sg-fine{color:var(--muted);font-size:13px;line-height:1.5;margin:0 0 10px}
.sg-board{list-style:none;margin:0;padding:0;counter-reset:r}
.sg-board li{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);font-variant-numeric:tabular-nums;counter-increment:r}
.sg-board li span::before{content:counter(r) ". ";color:var(--muted)}
.sg-board li:nth-child(-n+3) strong{color:var(--neon)}
.sg-rules{color:var(--muted);font-size:14px}
.sg-rules summary{cursor:pointer;color:var(--text);font-weight:600}
.sg-rules ul{line-height:1.6}
.sg-play{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 12px 0}
.sg-hud{display:flex;justify-content:space-between;width:min(100%,480px);padding:6px 12px;gap:18px;font-size:15px;color:var(--muted);font-variant-numeric:tabular-nums}
.sg-hud strong{color:var(--text);font-size:18px}
.sg-dots{display:flex;gap:6px}
.sg-dots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.12)}
.sg-dots i.p{background:var(--neon)} .sg-dots i.f{background:var(--err)} .sg-dots i.m{background:#5A6B69} .sg-dots i.now{outline:2px solid var(--neon)}
.sg-table{position:relative;width:100%;max-width:1064px;display:flex;justify-content:center}
.sg-table canvas{border-radius:10px;border:0;display:block;box-shadow:0 0 0 1px #1d1209,0 20px 50px rgba(0,0,0,.5);touch-action:none;cursor:crosshair}
.sg-flash{position:absolute;top:40%;left:50%;transform:translate(-50%,-50%);background:rgba(5,11,13,.85);border:1px solid var(--neon);color:var(--neon);
  padding:10px 18px;border-radius:999px;font-weight:700;white-space:nowrap;animation:sgPop .25s ease-out}
@keyframes sgPop{from{transform:translate(-50%,-50%) scale(.8);opacity:0}}
.sg-controls{width:100%;max-width:480px;padding:12px;border:1px solid #25443d;border-radius:16px;background:#101f1e;display:flex;flex-direction:column;gap:10px}
.sg-row{display:flex;gap:10px;align-items:center;justify-content:center}
.sg-nudge{width:48px;height:48px;border-radius:12px;background:var(--surface);border:1px solid rgba(61,245,224,.25);color:var(--text);font-size:18px;cursor:pointer}
.sg-power{flex:1;display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted)}
.sg-power input{width:100%;accent-color:var(--neon)}
.sg-lensbtn{flex:1;height:48px;border-radius:999px;border:1px solid rgba(123,92,240,.6);background:rgba(123,92,240,.12);color:#CFC3FF;font-weight:700;cursor:pointer}
.sg-lensbtn.on{background:var(--cap);color:#fff;box-shadow:0 0 18px rgba(123,92,240,.6)}
.sg-lensbtn:disabled{opacity:.4;cursor:default}
.sg-play .sg-cta{flex:1}
.sg-end{align-items:center;text-align:center}
.sg-big{font-size:clamp(80px,14vw,140px);font-weight:800;line-height:.9;color:var(--neon);text-shadow:0 0 30px rgba(61,245,224,.35);font-variant-numeric:tabular-nums}
.sg-end .sg-card{width:100%;max-width:460px;text-align:left}
.sg-form{display:flex;flex-direction:column;gap:10px}
.sg-form input:not([type=checkbox]){background:#071012;border:1px solid rgba(61,245,224,.25);border-radius:10px;color:var(--text);padding:12px;font-size:16px}
.sg-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.sg-check{display:flex;gap:8px;align-items:flex-start;font-size:14px;color:var(--muted)}
.sg-err{color:var(--err);margin:0;font-size:14px}
.sg-endbtns{flex-wrap:wrap}
.sg-end .sg-rules{max-width:460px;text-align:left}
@media (max-width:820px){.sg-hero{grid-template-columns:1fr}.sg-games{grid-template-columns:1fr}.sg-cols{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.sg-flash{animation:none}}
`;
