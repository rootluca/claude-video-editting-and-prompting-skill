const H = 7.3;            // hook length; voiceover starts here (hook trimmed: starts 2.3s into the reaction)
const HOFF = 2.3;
// voiceover v3: "First, open domoai dot app, then head to InkoAI Agent" replaced old 22.25-24.0 (now 22.25-26.30)
const M = t => t <= 22.25 ? t : (t >= 24.0 ? t + 2.30 : 22.25 + (t - 22.25) * (4.05 / 1.75));
// voiceover v4: cut "It turns it into timed shots, camera moves and sounds" (old 29.40-32.90)
const M1 = M;
const M2 = t => t <= 29.40 ? M1(t) : (t >= 32.90 ? M1(t) - 3.50 : M1(29.40));
// voiceover v5: pauses added after "InkoAI Agent" (+0.8 at 26.20) and after "skill" (+0.6 at 27.67)
const W = n => n + (n >= 26.20 ? 0.8 : 0) + (n >= 27.67 ? 0.6 : 0) + (n >= 33.60 ? 1.0 : 0);  // +1.0 after "here you go"
const MF = t => W(M2(t));
const NV = n => n + H;      // final voiceover time -> global time
const V = t => MF(t) + H;  // old voiceover time -> global time
const FPS = 30;
const $ = id => document.getElementById(id);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const eo = x => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const eback = x => { x = clamp(x, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;

// visibility with fade in/out
function vis(t, a, b, fi = 0.25, fo = 0.2) {
  if (t < a || t > b) return 0;
  return Math.min(clamp((t - a) / fi, 0, 1), clamp((b - t) / fo, 0, 1));
}
// pop-in element: opacity + scale overshoot
function pop(el, t, a, b, fo = 0.2, from = 0.85) {
  const o = vis(t, a, b, 0.18, fo);
  const s = t < a ? from : lerp(from, 1, eback((t - a) / 0.38));
  el.style.opacity = o;
  el.style.transform = `scale(${s})`;
  return o;
}
function show(el, o) { el.style.opacity = o; }

const pending = [];
function setFrame(img, dir, idx, n) {
  idx = clamp(Math.floor(idx), 0, n - 1) + 1;
  const src = `frames/${dir}/${String(idx).padStart(4, '0')}.jpg`;
  if (img.dataset.src !== src) { img.dataset.src = src; img.src = src; pending.push(img.decode().catch(() => {})); }
}
const N = { react: 288, vhook: 288, vcont: 90, nl: 451, c1_home_to_agent: 127, c1b_skill: 119, c3p: 170, c4p: 119, c5p: 137 };
// play clip: from global time g0, starting at clip second off, at speed sp
const play = (img, dir, t, g0, off = 0, sp = 1) => setFrame(img, dir, ((t - g0) * sp + off) * FPS, N[dir]);

// ---------- headline chunks: [voTime, [[word, voTime, highlight]...], where] ----------
const C = [
 [0.00, [['Animations',0],['like',0.42],['this',0.66]], 'mid'],
 [0.84, [['are',0.84],['going',0.96],['viral',1.14,1],['right',1.5],['now,',1.74]], 'mid'],
 [2.10, [['and',2.1],['you',2.26],['can',2.34],['make',2.44],['one',2.58]], 'mid'],
 [2.74, [['with',2.74],['three',2.9,1],['images',3.14,1]], 'mid'],
 [3.56, [['and',3.56],['one',3.84,1],['prompt.',3.98,1]], 'mid'],
 [4.94, [['You',4.94],['need',5.02],['three',5.22,1],['things.',5.48,1]], 'mid'],
 [6.48, [['One,',6.48],['a',7.16],['style',7.3,1],['frame.',7.56,1]], 'top'],
 [8.44, [['One',8.44],['still',9.08],['in',9.2],['the',9.36],['exact',9.46]], 'top'],
 [9.84, [['hand-drawn',9.84,1],['look',10.52],['you',10.72],['want.',10.92]], 'top'],
 [11.58,[['the',11.58],['lines,',11.68,1],['the',12.4],['paper,',12.48,1]], 'top'],
 [13.0, [['the',13.06],['light.',13.16,1]], 'top'],
 [13.84,[['Two,',13.84],['a',14.56],['character',14.66,1],['sheet',15.0,1]], 'top'],
 [15.30,[['for',15.3],['every',15.5],['character,',15.7]], 'top'],
 [16.40,[['so',16.4],['they',16.6],['look',16.72],['the',16.86],['same',17.0,1]], 'top'],
 [17.26,[['in',17.26],['every',17.42],['shot.',17.58]], 'top'],
 [18.34,[['I',18.34],['make',18.48],['both',18.62],['in',19.16],['DomoAI.',19.3,1]], 'top'],
 [20.44,[['Three,',20.44],['your',21.32,1],['story.',21.46,1]], 'top'],
 [22.25,[['First,',22.25],['open',22.336],['domoai.app,',22.457,1]], 'top'],
 [23.183,[['then',23.183],['head',23.226],['to',23.296],['InkoAI',23.373,1],['Agent,',23.667,1]], 'top'],
 [24.08,[['pick',24.08],['the',24.2],['anime',24.38,1],['video',24.54,1],['skill,',24.8]], 'top'],
 [25.46,[['add',25.46],['your',25.68],['style',25.82,1],['frame',26.1,1]], 'top'],
 [26.40,[['and',26.4],['character',26.58,1],['sheets,',26.86,1]], 'top'],
 [27.60,[['and',27.6],['just',27.96],['describe',28.16,1],['your',28.48],['story.',28.62]], 'top'],
 [33.00,[['Hit',33.0],['generate,',33.16,1]], 'top'],
 [33.50,[['Hit',33.0],['generate,',33.16,1]], 'mid'],
 [33.96,[['and',33.96],['here',34.06],['you',34.18],['go.',34.34]], 'mid'],
];
const CHUNK_END = 35.0;
const built = C.map(([t0, words, where]) => {
  let html = '', inBox = false;
  words.forEach(([w, wt, h], i) => {
    if (h && !inBox) { html += '<span class="box">'; inBox = true; }
    if (!h && inBox) { html += '</span>'; inBox = false; }
    html += `<span class="w" data-t="${MF(wt)}">${w}</span>`;
  });
  if (inBox) html += '</span>';
  return { t0: MF(t0), where, html };
});
let curChunk = -1;
function headline(t) {
  const vt = t - H;
  let k = -1;
  for (let i = 0; i < built.length; i++) if (vt >= built[i].t0 - 0.02) k = i;
  if (vt >= MF(CHUNK_END) || t < H) k = -1;
  const mid = $('hlMid'), top = $('hlTop');
  if (k !== curChunk) {
    mid.innerHTML = ''; top.innerHTML = '';
    if (k >= 0) (built[k].where === 'mid' ? mid : top).innerHTML = built[k].html;
    curChunk = k;
  }
  if (k < 0) return;
  const el = built[k].where === 'mid' ? mid : top;
  el.querySelectorAll('.w').forEach(w => {
    const x = (vt - parseFloat(w.dataset.t)) / 0.16;
    w.style.opacity = clamp(x, 0, 1);
    w.style.transform = `translateY(${lerp(28, 0, eo(x))}px)`;
  });
  el.querySelectorAll('.box').forEach(b => {
    const ws = [...b.querySelectorAll('.w')];
    const first = parseFloat(ws[0].dataset.t);
    b.style.opacity = clamp((vt - first) / 0.12, 0, 1);
    const total = b.offsetWidth; let vis = 12;
    ws.forEach(w => { const x = clamp((vt - parseFloat(w.dataset.t)) / 0.16, 0, 1); vis += (w.offsetWidth + 12) * x; });
    const last = parseFloat(ws[ws.length - 1].dataset.t);
    if (vt > last + 0.16) vis = total + 20;
    b.style.clipPath = `inset(-14px ${Math.max(0, total - vis)}px -14px -14px)`;
  });
}

// ---------- cursor ----------
const K = [ // [time, x, y, click]
 [0, 820, 1480], [V(5.7), 860, 1420], [V(6.25), 204, 300], [V(6.48), 204, 300, 1], [V(7.6), 930, 1460],
 [V(13.4), 940, 1470], [V(13.7), 540, 300], [V(13.84), 540, 300, 1], [V(15.0), 960, 1530],
 [V(20.05), 940, 1500], [V(20.3), 876, 300], [V(20.44), 876, 300, 1], [V(21.6), 960, 1480],
 [V(26.95) - 0.5, 960, 1480], [V(26.95), 540, 1475], [V(27.15), 540, 1475], [V(27.6), 300, 670], [V(28.4), 960, 1480],
 [V(32.7) - 0.45, 960, 1480], [V(33.05), 752, 736], [V(33.2), 752, 736, 1], [V(34.2), 930, 1500],
 [V(35.9), 920, 1480], [V(36.35), 905, 1268], [V(36.55), 905, 1268, 1], [99, 905, 1268],
];
function cursor(t) {
  let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const x = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 1;
  const e = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let px = lerp(a[1], b[1], e), py = lerp(a[2], b[2], e);
  // gentle idle drift
  px += Math.sin(t * 1.3) * 6; py += Math.cos(t * 1.1) * 5;
  let s = 1;
  for (const k of K) if (k[3] && t >= k[0] && t < k[0] + 0.18) s = 0.82;
  const c = $('cursor');
  c.style.transform = `translate(${px}px,${py}px) scale(${s})`;
  c.style.opacity = t < H ? 0 : vis(t, H + 0.3, 99, 0.3);
}

// ---------- shots strip in timeline card ----------
const SHOTS = [[0.9,'0:00'],[2.6,'0:02'],[5.5,'0:03'],[8.6,'0:08'],[11.0,'0:09'],[14.0,'0:13']];
(function buildShots() {
  const box = $('shots'); let h = '';
  SHOTS.forEach(([s, tc], i) => {
    const x = 34 + i * 151;
    h += `<div class="thumb" id="sh${i}" style="left:${x}px;top:64px;width:141px;height:96px"><img src="frames/nl/${String(Math.round(s*30)+1).padStart(4,'0')}.jpg"></div><div class="tc" id="tc${i}" style="left:${x+4}px;top:166px">${tc}</div>`;
  });
  box.innerHTML = h;
  let w = '';
  for (let i = 0; i < 64; i++) { const hh = 14 + Math.abs(Math.sin(i * 1.7) * 30 + Math.sin(i * .45) * 18); w += `<div style="position:absolute;left:${i*14}px;top:${35-hh/2}px;width:7px;height:${hh}px;border-radius:4px;background:var(--or)"></div>`; }
  $('snd').innerHTML = w;
  // CTA thumbs
  let c = '';
  [2.2, 9.9, 14.3].forEach((s, i) => c += `<div class="thumb" id="ct${i}" style="left:${i*334}px;top:0;width:304px;height:150px"><img src="frames/nl/${String(Math.round(s*30)+1).padStart(4,'0')}.jpg"></div>`);
  $('ctaT').innerHTML = c;
})();

// refs row geometry
const RROW = i => ({ x: 54 + i * 353, y: 1400, w: 266, h: 150 });
const RBOX = i => ({ x: 182 + i * 34, y: 640, w: 30, h: 30 });         // inside the upload box strip
const RCHAT = i => ({ x: 680 + i * 28, y: 392, w: 26, h: 26 });        // chat page, top right
const REF_T = [25.82, 26.58, 26.86];

function render(t) {
  pending.length = 0;
  // ---- hook ----
  const hook = $('hook');
  if (t < H) {
    hook.style.display = 'block';
    play($('imgReact'), 'react', t, 0, HOFF);
    play($('imgVhook'), 'vhook', t, 0, HOFF);
    // title C: "HOW TO" drops in, "DO THIS?" slams, then "this one" + arrow draw down to the clip
    // handwritten "how to / do this" writes on, then the arrow draws down to the clip
    const hn = $('htNote');
    const l1 = clamp((t - 0.1) / 0.35, 0, 1), l2 = clamp((t - 0.45) / 0.35, 0, 1);
    hn.style.clipPath = l2 > 0 ? `polygon(-5% -10%, 110% -10%, 110% 48%, ${-5 + 115 * l2}% 48%, ${-5 + 115 * l2}% 115%, -5% 115%, -5% 48%)`
                               : `polygon(-5% -10%, ${-5 + 115 * l1}% -10%, ${-5 + 115 * l1}% 48%, -5% 48%)`;
    const pa = $('htPath'), L = 420; pa.style.strokeDasharray = L; pa.style.strokeDashoffset = L * (1 - eo(clamp((t - 0.8) / 0.4, 0, 1)));
    $('htHead').style.opacity = t > 1.18 ? 1 : 0;
    // view counter: climbs 100K -> 2.4M (log scale, eased), then lands with a bump
    const vc = $('vc'), p = clamp((t - 0.35) / 4.2, 0, 1);
    const pe = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const v = 1e5 * Math.pow(24, pe);
    $('vcN').textContent = v >= 1e6 ? (Math.floor(v / 1e5) / 10).toFixed(1) + 'M' : Math.floor(v / 1e3) + 'K';
    const land = t - 4.55;
    $('vcN').style.color = land >= 0 ? '#F07A2B' : '#fff';
    const bump = land >= 0 && land < 0.45 ? 1 + 0.16 * Math.sin(Math.PI * land / 0.45) : 1;
    vc.style.opacity = clamp((t - 0.05) / 0.2, 0, 1);
    vc.style.transform = `scale(${(t < 0.4 ? lerp(0.8, 1, eback((t - 0.05) / 0.35)) : 1) * bump})`;
  } else hook.style.display = 'none';

  show($('header'), vis(t, H, 99, 0.3));
  headline(t);

  // ---- S1: top card ----
  const top = $('cardTop');
  const oTop = pop(top, t, H, V(6.3), 0.3, 0.92);
  if (oTop > 0) {
    if (t < V(2.1)) { play($('imgTop'), 'vcont', t, H); $('pillTop').textContent = 'going viral'; }
    else { play($('imgTop'), 'nl', t, V(2.1), 5.5); $('pillTop').textContent = 'made with DomoAI'; }
  }
  pop($('prm'), t, V(0.3), V(6.3), 0.3, 0.94);
  const STORY = "A puppy sleeps at the foot of a little boy's bed. At night a shadow monster crawls out of the wardrobe and reaches for the boy. The puppy jumps in front of the night light, and its shadow grows into a giant wolf…";
  const nc = clamp(Math.floor((t - V(0.6)) / (3.9 / STORY.length)), 0, STORY.length);
  $('prmTx').textContent = t < V(0.6) ? '' : STORY.slice(0, nc) + (nc < STORY.length ? '|' : '');
  pop($('chip1'), t, V(2.9), V(4.9));
  pop($('chip2'), t, V(3.84), V(4.9));

  // ---- tabs ----
  const tabs = $('tabs');
  const ty = lerp(1000, 255, eo((t - V(6.3)) / 0.5));
  tabs.style.top = ty + 'px';
  tabs.style.opacity = vis(t, V(5.1), V(33.0), 0.2, 0.25);
  ['tab1', 'tab2', 'tab3'].forEach((id, i) => {
    const el = $(id); const a = V(5.22 + i * 0.13);
    const x = clamp((t - a) / 0.3, 0, 1);
    el.style.opacity = x; el.style.transform = `translateY(${lerp(30, 0, eback(x))}px)`;
  });
  const act = t >= V(20.44) ? 3 : t >= V(13.84) ? 2 : t >= V(6.48) ? 1 : 0;
  ['tab1', 'tab2', 'tab3'].forEach((id, i) => $(id).classList.toggle('on', act === i + 1));

  // ---- step 1 ----
  pop($('stA'), t, V(6.6), V(13.7));
  pop($('stB'), t, V(9.84), V(13.7));
  [['co1', 11.68], ['co2', 12.48], ['co3', 13.16]].forEach(([id, a]) => pop($(id), t, V(a), V(13.7), 0.2, 0.7));

  // ---- step 2 ----
  pop($('shP'), t, V(13.95), V(20.3));
  pop($('shB'), t, V(14.66), V(20.3));
  pop($('badge'), t, V(18.34), V(20.3));

  // ---- step 3: recording ----
  const oRec = pop($('rec'), t, V(20.44), V(33.55), 0.25, 0.92);
  const img = $('imgRec');
  const g1 = V(20.44), g2 = V(23.568), g3 = NV(29.14), g4 = V(27.6), g5 = V(28.95), g6 = g5 + 28 / 30;
  if (oRec > 0) {
    if (t < g2) play(img, 'c1_home_to_agent', t, g1, 0, (127 / 30) / (g2 - g1));
    else if (t < g3) play(img, 'c1b_skill', t, g2, 0, (119 / 30) / (g3 - g2));
    else if (t < g4) setFrame(img, 'c3p', 0, N.c3p);
    else if (t < g5) play(img, 'c3p', t, g4, 0, (170 / 30) / (g5 - g4));
    else if (t < g6) setFrame(img, 'c4p', Math.min(113, Math.floor((3.03 + (t - g5)) * 30)), N.c4p);
    else setFrame(img, 'c4p', 113, N.c4p);
  }
  // zoom + highlight inside the recording (frame coords 972x547)
  // CAM: [time, scale, originX, originY]; HL: [from, to, x0, y0, x1, y1]
  const CAM = [[g1, 1, 0, 0], [V(22.40), 1, 0, 0], [V(22.48), 2.6, 0, 0], [V(23.05), 2.6, 0, 0], [V(23.23), 1.6, 0, 547], [g2 - 0.01, 1.6, 0, 547],
               [g2, 1.4, 0, 547], [g3 - 0.3, 1.4, 0, 547], [g3, 1, 0, 0], [g5 + 0.1, 1, 972, 547], [g5 + 0.5, 1.8, 972, 547], [99, 1.8, 972, 547]];
  const HL = [[V(22.44), V(23.08), 30, 30, 170, 56], [V(23.25), g2, 25, 390, 484, 469],
              [NV(26.15), NV(26.75), 178, 211, 266, 241], [NV(27.3), NV(28.12), 118, 494, 900, 552], [NV(28.22), g3 - 0.05, 174, 211, 306, 241],
              [g5 + 0.45, V(33.2), 794, 422, 838, 466]];
  let ci = 0; while (ci < CAM.length - 2 && t >= CAM[ci + 1][0]) ci++;
  const c0 = CAM[ci], c1 = CAM[ci + 1]; const cx = c1[0] > c0[0] ? eo(clamp((t - c0[0]) / (c1[0] - c0[0]), 0, 1)) : 1;
  const cs = lerp(c0[1], c1[1], cx), cox = lerp(c0[2], c1[2], cx), coy = lerp(c0[3], c1[3], cx);
  img.style.transformOrigin = `${cox}px ${coy}px`; img.style.transform = `scale(${cs})`;
  const hb = $('recHL'); let ho = 0;
  for (const [a0, a1, x0, y0, x1, y1] of HL) if (t >= a0 - 0.1 && t < a1 + 0.15) {
    ho = Math.min(clamp((t - a0) / 0.12, 0, 1), clamp((a1 + 0.15 - t) / 0.15, 0, 1));
    const pulse = 1 + 0.04 * Math.sin((t - a0) * 9) * Math.exp(-(t - a0) * 2);
    const X0 = cox + (x0 - cox) * cs, Y0 = coy + (y0 - coy) * cs, X1 = cox + (x1 - cox) * cs, Y1 = coy + (y1 - coy) * cs;
    const w = (X1 - X0) * pulse, h = (Y1 - Y0) * pulse;
    Object.assign(hb.style, { left: ((X0 + X1) / 2 - w / 2 - 8) + 'px', top: ((Y0 + Y1) / 2 - h / 2 - 8) + 'px', width: (w + 6) + 'px', height: (h + 6) + 'px' });
  }
  hb.style.opacity = ho;
  // refs: pop in row, fly into the upload box, then to the chat thumbnails
  show($('refsLab'), vis(t, V(25.7), V(27.2), 0.2, 0.2));
  // checklist of the steps
  pop($('steps'), t, V(20.44) + 0.15, V(33.55), 0.25, 0.94);
  const ST = [22.457, 23.373, 24.38, 25.82, 28.16, 33.16];
  for (let i = 0; i < 6; i++) { const r = $('sr' + i); const on = t >= V(ST[i]) && (i === 5 || t < V(ST[i + 1])); r.className = 'srow' + (on ? ' on' : (t >= V(ST[i]) ? ' done' : '')); r.querySelector('.sn').textContent = (t >= V(ST[i]) && !on) ? '✓' : String(i + 1); }
  for (let i = 0; i < 3; i++) {
    const el = $('r' + i); const a = V(REF_T[i]);
    let g = RROW(i);
    if (t >= V(27.15)) { const x = eo((t - V(27.15)) / 0.45); const b = RBOX(i); g = { x: lerp(g.x, b.x, x), y: lerp(g.y, b.y, x), w: lerp(g.w, b.w, x), h: lerp(g.h, b.h, x) }; }
    if (t >= g6) { const x = eo((t - g6) / 0.3); const b = RBOX(i), c = RCHAT(i); g = { x: lerp(b.x, c.x, x), y: lerp(b.y, c.y, x), w: lerp(b.w, c.w, x), h: lerp(b.h, c.h, x) }; }
    Object.assign(el.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderWidth: (g.w > 60 ? 2.5 : 1.5) + 'px' });
    const s = t < a ? 0.8 : lerp(0.8, 1, eback((t - a) / 0.35));
    el.style.opacity = vis(t, a, g5 + 0.1, 0.15, 0.2);
    el.style.transform = t < V(27.15) ? `scale(${s})` : 'none';
  }
  // timeline card
  const oTl = 0; $('tl').style.opacity = 0; // timeline card removed with the cut line
  if (oTl > 0) {
    for (let i = 0; i < SHOTS.length; i++) {
      const a = V(30.16) + i * 0.08; const x = clamp((t - a) / 0.2, 0, 1);
      $('sh' + i).style.opacity = x; $('tc' + i).style.opacity = x;
    }
    const ph = $('playhead'); const px = clamp((t - V(30.5)) / (V(33.0) - V(30.5)), 0, 1);
    ph.style.left = (34 + px * 896) + 'px'; ph.style.opacity = t > V(30.5) ? 1 : 0;
    const oc = clamp((t - V(31.16)) / 0.25, 0, 1); $('cam').style.opacity = oc; $('camLab').style.opacity = 0.35 + 0.65 * oc;
    const os = clamp((t - V(32.04)) / 0.25, 0, 1); $('snd').style.opacity = os; $('sndLab').style.opacity = 0.35 + 0.65 * os;
    $('snd').style.clipPath = `inset(0 ${100 - 100 * eo((t - V(32.04)) / 0.6)}% 0 0)`;
  }

  // ---- generate + result ----
  const oGen = 0; // the real send button in the recording replaces the Generate card
  const gen = $('gen'); gen.style.opacity = oGen;
  const press = (t > V(33.3) && t < V(33.48)) ? 0.93 : 1;
  gen.style.transform = `scale(${press * (t < V(33.0) ? .9 : lerp(.9, 1, eback((t - V(33.0)) / .35)))})`;
  const oRes = pop($('cardRes'), t, V(33.5), 99, 0.2, 0.92);
  if (oRes > 0) play($('imgRes'), 'nl', t, V(33.96), 8.0);
  const gr = $('genr'); gr.style.opacity = t < V(33.96) ? 1 : clamp(1 - (t - V(33.96)) / 0.15, 0, 1);
  gr.style.backgroundPosition = `${100 - ((t * 120) % 300)}% 0`;

  // ---- CTA ----
  pop($('cta1'), t, V(35.0), 99, .2, .9);
  pop($('cta2'), t, V(35.5), 99, .2, .7);
  pop($('cta3'), t, V(36.16), 99, .2, .95);
  pop($('input'), t, V(35.8), 99, .2, .9);
  const word = 'ANIME'; const nch = clamp(Math.floor((t - V(36.0)) / 0.08) + 1, 0, 5);
  $('intx').textContent = t < V(36.0) ? '' : word.slice(0, nch);
  const send = $('input').querySelector('.send');
  send.style.transform = (t > V(36.55) && t < V(36.75)) ? 'scale(.85)' : 'scale(1)';
  for (let i = 0; i < 3; i++) pop($('ct' + i), t, V(36.4) + i * 0.1, 99, .2, .85);

  cursor(t);
  return Promise.all(pending);
}
window.render = render;
window.TOTAL = V(37.57) + 1.4;
