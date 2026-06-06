// ─── Monaco GPS Live Traffic · Grand Prix Weekend 2026 ───────────────────

// ── Map ──────────────────────────────────────────────────────────────────
const map = L.map('map', {
  center: [43.7384, 7.4246],
  zoom: 14,
  zoomControl: false,
  attributionControl: true,
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
  subdomains: 'abcd',
  maxZoom: 19,
}).addTo(map);

// ── Canvas overlay ────────────────────────────────────────────────────────
const canvas = document.getElementById('overlay');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
map.on('resize', resizeCanvas);

function toXY(lat, lng) {
  const p = map.latLngToContainerPoint(L.latLng(lat, lng));
  return [p.x, p.y];
}

// ── Colour helpers ────────────────────────────────────────────────────────
const _rgbCache = {};
function hexToRgb(hex) {
  if (_rgbCache[hex]) return _rgbCache[hex];
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return (_rgbCache[hex] = [r, g, b]);
}
function rgba(hex, a) {
  const [r,g,b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

// ── Route helpers ─────────────────────────────────────────────────────────
function lerp(a, b, t) { return a + (b - a) * t; }

function posOnRoute(wps, progress) {
  const n = wps.length - 1;
  const s = Math.max(0, Math.min(1, progress)) * n;
  const i = Math.min(Math.floor(s), n - 1);
  const t = s - i;
  return [lerp(wps[i][0], wps[i+1][0], t), lerp(wps[i][1], wps[i+1][1], t)];
}

// ── F1 Circuit waypoints ──────────────────────────────────────────────────
// Clockwise from Start/Finish on Boulevard Albert 1er
const F1_CIRCUIT = [
  [43.7348,7.4206], // Start / Finish
  [43.7355,7.4199],
  [43.7362,7.4207],
  [43.7369,7.4217], // Sainte Devote
  [43.7382,7.4225],
  [43.7400,7.4233], // Beau Rivage
  [43.7420,7.4240],
  [43.7437,7.4237],
  [43.7453,7.4226], // Massenet
  [43.7462,7.4233],
  [43.7477,7.4253],
  [43.7491,7.4269], // Casino Square
  [43.7493,7.4279],
  [43.7490,7.4290],
  [43.7477,7.4299], // Mirabeau Haut
  [43.7463,7.4303],
  [43.7449,7.4297], // Mirabeau Bas
  [43.7421,7.4280],
  [43.7403,7.4274],
  [43.7393,7.4271], // Grand Hotel Hairpin
  [43.7384,7.4268],
  [43.7374,7.4271],
  [43.7361,7.4278],
  [43.7355,7.4284], // Portier
  [43.7347,7.4284],
  [43.7339,7.4279],
  [43.7334,7.4268], // Tunnel entrance ──
  [43.7331,7.4257], //   (underground)
  [43.7329,7.4248], //   (underground)
  [43.7330,7.4239], //   (underground)
  [43.7333,7.4231], // Tunnel exit ──────
  [43.7336,7.4224], // Nouvelle Chicane
  [43.7337,7.4215],
  [43.7338,7.4207], // Tabac
  [43.7340,7.4200],
  [43.7343,7.4193], // Swimming Pool
  [43.7347,7.4186],
  [43.7347,7.4179],
  [43.7345,7.4172],
  [43.7344,7.4164], // Rascasse
  [43.7346,7.4156],
  [43.7348,7.4149], // Anthony Noghes
  [43.7350,7.4162],
  [43.7350,7.4178],
  [43.7349,7.4194],
  [43.7348,7.4206], // Back to S/F
];
const TUNNEL = [26, 30]; // indices of underground segment

// ── Marine routes ─────────────────────────────────────────────────────────
const MARINE_ROUTES = [
  { color:'#00d4ff', count:4, speed:0.000095, waypoints:[
    [43.688,7.180],[43.702,7.250],[43.716,7.330],[43.724,7.380],[43.729,7.410],[43.733,7.424]
  ]},
  { color:'#ffd700', count:3, speed:0.000115, waypoints:[
    [43.710,7.620],[43.718,7.560],[43.724,7.510],[43.729,7.470],[43.731,7.448],[43.733,7.430]
  ]},
  { color:'#7fff00', count:2, speed:0.000140, waypoints:[
    [43.694,7.265],[43.705,7.310],[43.715,7.355],[43.722,7.390],[43.728,7.418],[43.733,7.438],[43.736,7.450]
  ]},
  // Superyacht anchorage loop (offshore south of Monaco)
  { color:'#00d4ff', count:6, speed:0.000055, waypoints:[
    [43.700,7.350],[43.710,7.380],[43.718,7.410],[43.722,7.430],
    [43.720,7.452],[43.715,7.460],[43.710,7.445],[43.706,7.420],
    [43.705,7.390],[43.700,7.350]
  ]},
  // Harbor patrol (Port Hercule)
  { color:'#7fff00', count:2, speed:0.000220, waypoints:[
    [43.7330,7.4250],[43.7335,7.4265],[43.7338,7.4272],[43.7343,7.4275],
    [43.7348,7.4271],[43.7350,7.4262],[43.7348,7.4251],[43.7340,7.4245],
    [43.7333,7.4248],[43.7330,7.4250]
  ]},
  { color:'#ff00ff', count:2, speed:0.000075, waypoints:[
    [43.704,7.269],[43.712,7.310],[43.720,7.355],[43.726,7.390],[43.730,7.410],[43.733,7.425]
  ]},
];

// ── Road routes ───────────────────────────────────────────────────────────
const ROAD_ROUTES = [
  { waypoints:[[43.7352,7.4385],[43.7349,7.4359],[43.7347,7.4335],[43.7345,7.4311],[43.7342,7.4285]] },
  { waypoints:[[43.7350,7.4262],[43.7348,7.4241],[43.7347,7.4220],[43.7348,7.4198],[43.7349,7.4175],[43.7348,7.4153]] },
  { waypoints:[[43.7490,7.4230],[43.7488,7.4248],[43.7486,7.4265],[43.7485,7.4280],[43.7488,7.4295],[43.7492,7.4308]] },
  { waypoints:[[43.7400,7.4155],[43.7410,7.4180],[43.7420,7.4210],[43.7430,7.4240],[43.7440,7.4265],[43.7450,7.4285]] },
  { waypoints:[[43.7362,7.4157],[43.7367,7.4172],[43.7374,7.4187],[43.7382,7.4200],[43.7390,7.4212],[43.7400,7.4220]] },
];

// ── Particle class ────────────────────────────────────────────────────────
class Particle {
  constructor({ waypoints, color, speed, size, trailLen, dir, loop, glow }) {
    this.wps      = waypoints;
    this.color    = color    || '#ffffff';
    this.speed    = speed    || 0.0002;
    this.size     = (size    || 2) * (0.8 + Math.random() * 0.4);
    this.trailLen = trailLen || 15;
    this.glow     = glow     || 4;
    this.loop     = loop  !== undefined ? loop  : true;
    this.dir      = dir   !== undefined ? dir   : (Math.random() < 0.5 ? 1 : -1);
    this.progress = Math.random();
    this.alpha    = 0.5 + Math.random() * 0.5;
    this.trail    = []; // [[lat, lng]]
  }

  update(dt) {
    this.progress += this.speed * dt * this.dir;
    if (this.loop) {
      if (this.progress > 1) this.progress -= 1;
      if (this.progress < 0) this.progress += 1;
    } else {
      if (this.progress >= 1) { this.progress = 0.999; this.dir = -1; }
      if (this.progress <= 0) { this.progress = 0.001; this.dir =  1; }
    }
    const pos = posOnRoute(this.wps, this.progress);
    this.trail.push(pos);
    if (this.trail.length > this.trailLen) this.trail.shift();
  }

  draw() {
    if (!this.trail.length) return;
    const pts  = this.trail.map(([la,lo]) => toXY(la, lo));
    const last = pts[pts.length - 1];

    // Trail
    if (pts.length > 1) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.strokeStyle = rgba(this.color, this.alpha * 0.35);
      ctx.lineWidth   = this.size * 0.55;
      ctx.lineCap     = 'round';
      ctx.stroke();
    }

    // Glow
    const gr = this.size * this.glow;
    const grd = ctx.createRadialGradient(last[0], last[1], 0, last[0], last[1], gr);
    grd.addColorStop(0, rgba(this.color, this.alpha * 0.85));
    grd.addColorStop(1, rgba(this.color, 0));
    ctx.beginPath();
    ctx.arc(last[0], last[1], gr, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    // Core
    ctx.beginPath();
    ctx.arc(last[0], last[1], this.size * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
    ctx.fill();
  }
}

// ── Build particle pools ──────────────────────────────────────────────────

// F1 cars — fast, red/orange, single direction, evenly spaced
const f1Cars = Array.from({ length: 7 }, (_, i) => {
  const p = new Particle({
    waypoints: F1_CIRCUIT, color: '#ff4020',
    speed: 0.00100 + i * 0.00015,
    size: 2.5, trailLen: 30, dir: 1, loop: true, glow: 6,
  });
  p.progress = i / 7;
  return p;
});

// Safety car / marshals
const safetyVehicles = Array.from({ length: 3 }, (_, i) => {
  const p = new Particle({
    waypoints: F1_CIRCUIT, color: '#ffcc00',
    speed: 0.00060 + i * 0.00010,
    size: 2, trailLen: 18, dir: 1, loop: true, glow: 4,
  });
  p.progress = 0.25 + i * 0.20;
  return p;
});

// Road traffic
const roadParticles = [];
ROAD_ROUTES.forEach(route => {
  for (let i = 0; i < 4; i++) {
    roadParticles.push(new Particle({
      waypoints: route.waypoints, color: '#d0e8ff',
      speed: 0.00025 + Math.random() * 0.00030,
      size: 1.5, trailLen: 10, loop: false, glow: 2.5,
    }));
  }
});

// Marine vessels
const vesselParticles = [];
MARINE_ROUTES.forEach(route => {
  for (let i = 0; i < route.count; i++) {
    vesselParticles.push(new Particle({
      waypoints: route.waypoints, color: route.color,
      speed: route.speed * (0.7 + Math.random() * 0.6),
      size: 2.5, trailLen: 22, loop: true, glow: 5,
    }));
  }
});

// ── AIS live data ─────────────────────────────────────────────────────────
let liveVessels  = [];
let lastAisFetch = -Infinity;

async function fetchAIS() {
  try {
    const url = 'https://www.vesselfinder.com/api/pub/vesselsonmap?bbox=7.36,43.70,7.48,43.77&zoom=13&mmsi=&show_names=0';
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    const raw = await res.json();
    liveVessels = raw.slice(0, 200).map(v => ({
      lat:   parseFloat(v[2]),
      lon:   parseFloat(v[1]),
      speed: parseFloat(v[4]) || 0,
      color: aisColor(parseInt(v[5]) || 0),
    })).filter(v => isFinite(v.lat) && isFinite(v.lon));
    const t = new Date().toLocaleTimeString('en-GB', { timeZone:'Europe/Monaco' });
    document.getElementById('hud-vessels').textContent = liveVessels.length + ' live AIS';
    document.getElementById('hud-time').textContent    = t + ' ✓';
  } catch {
    const t = new Date().toLocaleTimeString('en-GB', { timeZone:'Europe/Monaco' });
    document.getElementById('hud-vessels').textContent = vesselParticles.length + ' simulated';
    document.getElementById('hud-time').textContent    = 'Simulated · ' + t;
  }
}

function aisColor(code) {
  if (code === 37 || (code >= 36 && code <= 39)) return '#00d4ff';
  if (code === 30) return '#7fff00';
  if (code >= 60 && code <= 69) return '#7fff00';
  if (code >= 70 && code <= 79) return '#ffd700';
  if (code >= 80 && code <= 89) return '#ff00ff';
  return '#00d4ff';
}

// ── Draw F1 circuit ───────────────────────────────────────────────────────
function drawCircuit(t) {
  const pts   = F1_CIRCUIT.map(([la,lo]) => toXY(la, lo));
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.001);

  const passes = [
    { w:12, a:0.04+0.02*pulse, blur:18 },
    { w:6,  a:0.10+0.04*pulse, blur:10 },
    { w:2,  a:0.42+0.10*pulse, blur:4  },
  ];

  passes.forEach(({ w, a, blur }) => {
    ctx.shadowColor = '#ff4020';
    ctx.shadowBlur  = blur;
    ctx.lineWidth   = w;
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';

    // Pre-tunnel
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= TUNNEL[0]; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = `rgba(255,64,32,${a})`;
    ctx.stroke();

    // Post-tunnel
    ctx.beginPath();
    ctx.moveTo(pts[TUNNEL[1]][0], pts[TUNNEL[1]][1]);
    for (let i = TUNNEL[1]+1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();

    // Tunnel (dashed)
    ctx.setLineDash([5, 10]);
    ctx.beginPath();
    ctx.moveTo(pts[TUNNEL[0]][0], pts[TUNNEL[0]][1]);
    for (let i = TUNNEL[0]+1; i <= TUNNEL[1]; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = `rgba(255,64,32,${(a*0.4).toFixed(3)})`;
    ctx.lineWidth   = w * 0.6;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
  });

  // S/F label
  const [sfx, sfy] = pts[0];
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font      = 'bold 9px Courier New';
  ctx.fillText('S/F', sfx + 7, sfy - 5);

  // Casino label
  const [cx, cy] = pts[11];
  ctx.fillStyle = 'rgba(255,210,0,0.55)';
  ctx.font      = '8px Courier New';
  ctx.fillText('CASINO', cx + 6, cy - 5);
}

// ── Draw marine lane guides ───────────────────────────────────────────────
function drawMarineLanes() {
  MARINE_ROUTES.forEach(route => {
    const pts = route.waypoints.map(([la,lo]) => toXY(la, lo));
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = rgba(route.color, 0.06);
    ctx.lineWidth   = 1.5;
    ctx.setLineDash([3, 9]);
    ctx.stroke();
    ctx.setLineDash([]);
  });
}

// ── Draw live AIS dots ────────────────────────────────────────────────────
function drawLiveVessels() {
  liveVessels.forEach(v => {
    const [x, y] = toXY(v.lat, v.lon);
    const grd = ctx.createRadialGradient(x, y, 0, x, y, 10);
    grd.addColorStop(0, rgba(v.color, 0.75));
    grd.addColorStop(1, rgba(v.color, 0));
    ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI*2);
    ctx.fillStyle = grd; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI*2);
    ctx.fillStyle = v.color; ctx.fill();
  });
}

// ── HUD clock + circuit status ────────────────────────────────────────────
function updateHUD() {
  const now  = new Date();
  const time = now.toLocaleTimeString('en-GB', { timeZone:'Europe/Monaco', hour:'2-digit', minute:'2-digit', second:'2-digit' });
  document.getElementById('hud-clock').textContent    = time + ' CEST';
  document.getElementById('hud-vehicles').textContent = roadParticles.length + ' road · ' + f1Cars.length + ' circuit';

  const day = now.toLocaleDateString('en-GB', { timeZone:'Europe/Monaco', weekday:'long' });
  const status = day === 'Friday'   ? 'Practice' :
                 day === 'Saturday' ? 'Qualifying' :
                 day === 'Sunday'   ? 'Race Day' : 'Race Weekend';
  document.getElementById('hud-circuit').textContent = status;
}
setInterval(updateHUD, 1000);

// ── Main animation loop ───────────────────────────────────────────────────
let lastT = performance.now();

function loop(now) {
  const dt = Math.min((now - lastT) / 16.67, 3);
  lastT = now;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawMarineLanes();
  drawCircuit(now);

  const all = [...f1Cars, ...safetyVehicles, ...vesselParticles, ...roadParticles];
  all.forEach(p => { p.update(dt); p.draw(); });

  drawLiveVessels();

  if (now - lastAisFetch > 30000) {
    lastAisFetch = now;
    fetchAIS();
  }

  requestAnimationFrame(loop);
}

// Boot
updateHUD();
requestAnimationFrame(loop);
