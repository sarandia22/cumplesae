const sobre = document.getElementById('sobre');
const btn = document.getElementById('btn');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let abierto = false, piezas = [], anim = null;

function ajustar() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', ajustar); ajustar();


let audio;
function tono(f, t, dur, tipo = 'triangle', vol = .18) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.value = f; o.connect(g); g.connect(audio.destination);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + .02);
  g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.start(t); o.stop(t + dur + .05);
}
function sonidoFiesta() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + .05;
    tono(180, t, .12, 'sine', .3); tono(900, t, .08, 'square', .06); // "pop"
    const n = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
    [['C',0],['C',.25],['D',.5],['C',.9],['F',1.3],['E',1.7],
     ['C',2.4],['C',2.65],['D',2.9],['C',3.3],['G',3.7],['F',4.1]]
      .forEach(([k, d]) => tono(n[k], t + .3 + d * .75, .5));
  } catch (e) { /* sin audio, no pasa nada */ }
}


const colores = ['#FFE066','#F5C242','#FF6B9D','#4ECDC4','#7B68EE','#FF8C42','#6BCB77','#4D96FF'];
function lanzar() {
  const cx = innerWidth / 2, cy = innerHeight * .4;
  for (let i = 0; i < 140; i++) {
    const a = Math.random() * Math.PI * 2, v = 6 + Math.random() * 11;
    piezas.push({
      x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 7,
      w: 6 + Math.random() * 8, h: 10 + Math.random() * 16,
      c: colores[Math.random() * colores.length | 0],
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .35,
      cinta: Math.random() < .45, fase: Math.random() * 6, vida: 0,
    });
  }
  if (!anim) loop();
}
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  piezas = piezas.filter(p => p.y < canvas.height + 40);
  for (const p of piezas) {
    p.vida++; p.vx *= .985; p.vy = p.vy * .985 + .22;
    p.x += p.vx + Math.sin(p.fase + p.vida * .08) * .8; p.y += p.vy; p.r += p.vr;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
    ctx.fillStyle = ctx.strokeStyle = p.c;
    if (p.cinta) { // serpentina ondulada
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0);
      for (let k = 1; k <= 6; k++) ctx.lineTo(Math.sin(k + p.vida * .15) * 6, k * 5);
      ctx.stroke();
    } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.vida * .1)));
    ctx.restore();
  }
  anim = piezas.length ? requestAnimationFrame(loop) : null;
  if (!anim) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* ---------- Abrir / cerrar ---------- */
function alternar() {
  abierto = !abierto;
  sobre.classList.toggle('abierto', abierto);
  btn.textContent = abierto ? 'Cerrar carta' : 'Click para abrir';
  if (abierto) {
    sonidoFiesta();
    setTimeout(lanzar, 400);
    setTimeout(lanzar, 1300);
  } else scrollTo({ top: 0, behavior: 'smooth' });
}
btn.addEventListener('click', alternar);
sobre.addEventListener('click', () => { if (!abierto) alternar(); });
