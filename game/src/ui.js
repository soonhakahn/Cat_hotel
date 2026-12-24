// 화면과 입력. 규칙은 engine.js, 그림은 art.js에 있습니다.
{
const $ = id => document.getElementById(id), P = window.PHOTO || {}, KEY = 'darae-hotel-game-1';
const HN = Object.fromEntries(HOTELS.map(h => [h.id, h.name]));
let mem = null;
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 ? s : null; } catch { return mem; } };
const store = () => { mem = save; try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} window.claude?.hot?.snapshot?.(() => ({ save })); };
let save = null, day = null, sel = null, paused = false, last = 0, coach = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const say = t => { $('live').textContent = t; };

/* 소리: 켜기 전에는 만들지도 않습니다 */
let ac, out, sound = false, purrGain, silent, beat = 0, nextBeat = 0;
// 아이폰 무음 스위치가 켜져 있어도 들리게 합니다. 구형 iOS는 소리 없는 오디오를 함께 틀어야 합니다.
function playback(on) {
  try { if (navigator.audioSession) { navigator.audioSession.type = on ? 'playback' : 'auto'; return; } } catch {}
  if (!/iP(hone|ad|od)/.test(navigator.userAgent)) return;
  if (!silent) { const n = 8000, v = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); silent = new Audio('data:audio/wav;base64,' + btoa(String.fromCharCode(...new Uint8Array(v.buffer)))); silent.loop = true; }
  on ? silent.play().catch(() => {}) : silent.pause();
}
function audio() {
  ac = new (window.AudioContext || webkitAudioContext)();
  out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 6; out.connect(ac.destination);
  const n = ac.sampleRate * 3, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let l = 0;
  // 25Hz로 떨리는 잡음. 숨 쉬듯 1.5초마다 커졌다 작아집니다.
  for (let i = 0; i < n; i++) { const s = i / ac.sampleRate, r = Math.random() * 2 - 1; l = (l + 0.04 * r) / 1.02; d[i] = (l * 2.2 + r * 0.5) * Math.pow(0.5 + 0.5 * Math.sin(s * 157.08), 2) * (0.65 + 0.35 * Math.sin(s * 4.18879)); }
  const s = ac.createBufferSource(); s.buffer = b; s.loop = true; purrGain = ac.createGain(); purrGain.gain.value = 0;
  // 낮은 울림에 휴대폰 스피커가 낼 수 있는 중간 음을 더합니다.
  for (const [type, fr, v] of [['lowpass', 300, 0.8], ['bandpass', 750, 1.5]]) { const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = type; f.frequency.value = fr; g.gain.value = v; s.connect(f).connect(g).connect(purrGain); }
  purrGain.connect(out); s.start();
}
function tone(fr, at = 0, len = 0.14, vol = 0.32, type = 'triangle') {
  if (!sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(fr[0], t); o.frequency.exponentialRampToValueAtTime(fr[1] || fr[0], t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
// 배경음: 느긋한 8마디 반복
const SONG = [[523, 0, 784, 659, 0, 784, 880, 0], [440, 0, 659, 523, 0, 659, 784, 0], [349, 0, 523, 440, 0, 523, 659, 587], [392, 0, 587, 494, 0, 587, 784, 0]], BASS = [262, 220, 175, 196];
setInterval(() => {
  if (!sound || !ac || ac.state !== 'running' || document.hidden) return;
  if (nextBeat < ac.currentTime) nextBeat = ac.currentTime + 0.05;
  while (nextBeat < ac.currentTime + 0.35) {
    const bar = (beat >> 3) % 4, i = beat % 8, at = nextBeat - ac.currentTime, soft = day && day.purrOn > 0 ? 0.4 : 1;
    if (SONG[bar][i]) tone([SONG[bar][i]], at, 0.42, 0.12 * soft);
    if (i % 4 === 0) tone([BASS[bar]], at, 0.7, 0.15 * soft, 'sine');
    beat++; nextBeat += 0.27;
  }
}, 120);
const sfx = {
  arrive: () => { tone([620, 880], 0, 0.14, 0.28); tone([880, 520], 0.14, 0.22, 0.28); }, checkin: () => tone([440, 660]), served: n => tone([520 + 60 * Math.min(n, 6), 780 + 60 * Math.min(n, 6)]),
  pay: () => { tone([880]); tone([1175], 0.08); }, sad: () => tone([330, 220], 0, 0.25), tap: () => tone([500], 0, 0.07, 0.22), win: () => [523, 659, 784, 1047].forEach((f, i) => tone([f], i * 0.12, 0.22)),
};
const setSound = v => { sound = v; playback(v); if (v && !ac) audio(); if (v) { ac.resume(); nextBeat = 0; sfx.win(); } else ac?.suspend(); $('sline').hidden = !v; document.querySelectorAll('.snd').forEach(b => { b.classList.toggle('on', v); if (b.classList.contains('ic')) b.setAttribute('aria-label', v ? '소리 끄기' : '소리 켜기'); else b.textContent = v ? '소리 끄기' : '소리 켜기'; }); };

/* 화면 만들기 */
const FEAT = ['title', 'game', 'sheet'];
const show = id => FEAT.forEach(f => { $(f).hidden = f !== id; });
const lying = cls => P.sun ? `<img class="${cls}" src="${P.sun}" alt="">` : `<span class="${cls}">${daraeLying}</span>`;

function title() {
  save = load(); show('title');
  $('tcat').innerHTML = P.hero ? `<img class="cat" src="${P.hero}" alt="회색 담요에 파묻혀 실눈을 뜬 다래">` : `<div class="cat drawn">${daraeLying}</div>`;
  $('go').textContent = save ? `${save.day}일째 이어하기` : '호텔 문 열기'; $('fresh').hidden = !save;
  $('tline').textContent = save ? `별 ${totalStars(save)}개, ${save.coins}코인, ${Object.keys(save.floors).length}층` : '집사가 되어 고양이 손님을 돌보고 7층 호텔을 완성하세요.';
}
function startDay() {
  day = new Day(save); sel = null; paused = false; coach = save.day === 1 ? 1 : 0; show('game');
  const g = goalsFor(day.day), top = g[2] * 1.08;
  $('hday').textContent = `${day.day}일째`;
  $('goal').innerHTML = '<i></i>' + g.map(v => `<span data-v="${v}" style="position:absolute;left:${v / top * 100}%">${star(false)}</span>`).join(''); $('goal').dataset.top = top;
  const fl = [...day.floors].reverse();
  $('in').innerHTML = `<div id="roof">${SKY}<button id="purr" type="button"><svg class="bed" viewBox="0 0 200 32" preserveAspectRatio="none" aria-hidden="true"><path d="M8 6h184v14H8z" fill="#fff"/><path d="M26 6h16v14H26zM60 6h16v14H60zM94 6h16v14H94zM128 6h16v14h-16zM162 6h16v14h-16z" fill="#CF3218"/><path d="M20 20h6v12h-6zM174 20h6v12h-6z" fill="#7A4B22"/></svg>${lying('d')}</button><div class="tip" id="ptip" style="position:relative"></div></div>`
    + fl.map(h => { const rs = day.rooms.filter(r => r.hotel === h); return `<div class="floor ${rs.length < 2 ? 'one' : ''}"><div class="shaft">${emblem(h.id)}</div>${rs.map(r => `<button class="room" type="button" data-r="${r.i}">${sceneSvg(h.id, r.slot)}<span class="c"></span></button>`).join('')}</div>`; }).join('')
    + day.staff.map(s => `<div class="butler" data-s="${s.i}"><div class="bar" hidden><i></i></div>${butlerSvg(s.i)}</div>`).join('');
  $('lobby').innerHTML = Array(4).fill('<button class="seat empty" type="button" disabled></button>').join('');
  sig.clear(); requestAnimationFrame(() => { $('bld').scrollTop = 1e5; }); last = performance.now(); render(); say(`${day.day}일째 영업을 시작합니다. 목표는 ${g[0]}코인입니다.`);
}

/* 바뀐 부분만 다시 그립니다 */
const sig = new Map();
const put = (el, key, val, fn) => { if (sig.get(key) !== val) { sig.set(key, val); fn(el); } };
function render() {
  const roomEls = $('in').querySelectorAll('.room'), picked = sel && day.lobby.find(c => c.id === sel);
  if (sel && !picked) sel = null;
  for (const el of roomEls) {
    const r = day.rooms[+el.dataset.r], c = r.cat, free = !c && !r.dirty, mood = !c ? '' : c.joy ? 'happy' : c.hearts < 2 || (c.need && c.wait < 5) ? 'sad' : c.need ? 'calm' : c.trait === 'sleepy' ? 'sleep' : 'calm';
    const need = r.dirty ? 'clean' : c?.need || '', low = c?.need && c.wait < 5;
    const k = [c?.id, mood, need, c?.hearts, !!r.job, free, picked?.id, low].join();
    put(el, 'r' + r.i, k, e => {
      const match = picked && picked.fav === r.hotel.id;
      e.className = 'room' + (free ? ' free' : '') + (free && picked ? ' pickable' : '') + (free && match ? ' match' : '');
      e.querySelector('.c').innerHTML = free ? `<span class="label">${picked ? (match ? '좋아하는 방' : '여기로') : '빈방'}</span>`
        : (c ? `<span class="kitty">${catSvg(c.coat, mood)}</span><span class="hearts">${[1, 2, 3].map(i => heart(i <= c.hearts)).join('')}${c.isFav ? star(true) : ''}</span>` : '<svg class="dust" viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20q4-12 14-8 6-12 18-3 12-8 16 4 10-4 12 7ZM76 20q3-9 12-6 6-10 14-2 10-2 12 8Z" fill="#8b7a68"/></svg>')
        + (need ? `<span class="bub ${r.job ? 'q' : ''} ${low ? 'low' : ''}" style="--p:1;--rc:${low ? '#CF3218' : '#1F6A78'}"><i>${needIcon(need)}</i></span>` : '');
      const nm = `${r.hotel.name} ${r.slot + 1}호`;
      e.setAttribute('aria-label', free ? `${nm}, 빈방${picked ? `, ${picked.name} 들이기` : ''}` : r.dirty ? `${nm}, 청소 필요${r.job ? ', 집사가 가는 중' : ''}` : `${nm}, ${c.name}, 만족도 ${c.hearts}${c.isFav ? ', 취향 저격' : ''}${c.need ? `, ${NEEDS[c.need].name} 부탁` : ', 쉬는 중'}${r.job ? ', 집사가 가는 중' : ''}`);
    });
    if (c?.need) el.querySelector('.bub')?.style.setProperty('--p', (c.wait / c.max).toFixed(2));
  }
  const seats = $('lobby').children;
  for (let i = 0; i < 4; i++) {
    const c = day.lobby[i], el = seats[i], low = c && c.wait < 7;
    put(el, 'l' + i, c ? [c.id, sel === c.id, low].join() : '', e => {
      e.disabled = !c; e.className = 'seat' + (c ? sel === c.id ? ' sel' : '' : ' empty');
      e.innerHTML = c ? `${emblem(c.fav)}<span class="kitty">${catSvg(c.coat, low ? 'sad' : 'calm')}</span><span class="nm">${c.name}</span><span class="tr">${TRAITS[c.trait].name}</span><span class="w ${low ? 'low' : ''}"><i></i></span>` : '';
      if (c) { e.setAttribute('aria-label', `${c.name}, ${TRAITS[c.trait].name}, ${HN[c.fav]}을 좋아함`); e.setAttribute('aria-pressed', sel === c.id); } else { e.setAttribute('aria-label', '빈자리'); e.removeAttribute('aria-pressed'); }
    });
    if (c) el.querySelector('.w i').style.transform = `scaleX(${c.wait / c.max})`;
  }
  for (const s of day.staff) {
    const el = $('in').querySelector(`[data-s="${s.i}"]`), W = $('in').clientWidth, H = $('in').offsetHeight, floors = $('in').querySelectorAll('.floor'), fh = floors[0].offsetHeight;
    const bottom = s.floor < 1 ? (1 - s.floor) * -4 : (s.floor - 1) * fh + 5, x = s.x < 0.01 ? 7 : 46 + (W - 46) * s.x - 40;
    el.style.width = Math.min(31, fh * 0.33) + 'px'; el.style.transform = `translate(${Math.max(7, x)}px,${H - bottom - el.offsetHeight}px)`;
    const bar = el.firstChild; bar.hidden = !s.work; if (s.work) bar.firstChild.style.transform = `scaleX(${s.work / s.total})`;
  }
  $('hcoin').textContent = day.coins; const top = +$('goal').dataset.top;
  $('goal').firstChild.style.transform = `scaleX(${Math.min(1, day.coins / top)})`;
  for (const s of $('goal').querySelectorAll('span')) put(s, 'g' + s.dataset.v, day.coins >= +s.dataset.v, e => { e.innerHTML = star(day.coins >= +s.dataset.v); });
  $('hbar').style.transform = `scaleX(${Math.max(0, 1 - day.t / day.open)})`; put($('htxt'), 'ht', day.t < day.open, e => { e.textContent = day.t < day.open ? '영업 중' : '마감 중'; });
  const cd = Math.ceil(day.purrCd); $('app').classList.toggle('purring', day.purrOn > 0);
  put($('ptip'), 'p', cd, e => { e.innerHTML = cd ? `다래 쉬는 중<small>${cd}초 뒤에 다시</small>` : '다래를 쓰다듬기<small>골골송으로 모두 진정</small>'; $('purr').setAttribute('aria-label', cd ? `다래, ${cd}초 뒤에 다시 쓰다듬을 수 있음` : '다래 쓰다듬기, 손님들의 기다림을 달래 줍니다'); });
  if (purrGain) purrGain.gain.setTargetAtTime(day.purrOn > 0 ? 1.1 : 0, ac.currentTime, 0.2);
  const msg = ['', '로비에 온 손님을 눌러 고르세요.', '노란 테두리 방을 눌러 들이세요. 손님 옆 표식과 같은 층이면 숙박료가 40% 늘어요.', '손님이 부탁하면 말풍선이 떠요. 그 방을 누르면 집사가 갑니다.', '부탁을 다 들어주면 숙박료를 내고 나가요. 빗자루가 뜬 방을 눌러 청소하세요.'][coach];
  $('coach').hidden = !msg; put($('coach'), 'co', msg, e => { e.textContent = msg; if (msg) say(msg); });
}
function pop(el, text) {
  if (!el) return; const a = el.getBoundingClientRect(), b = $('game').getBoundingClientRect(), p = document.createElement('div');
  p.className = 'pop'; p.textContent = text; p.style.left = a.left - b.left + a.width / 2 + 'px'; p.style.top = a.top - b.top + a.height * 0.3 + 'px'; $('game').append(p); setTimeout(() => p.remove(), 1100);
}
const roomEl = r => $('in').querySelector(`[data-r="${r.i}"]`);
function events() {
  for (const e of day.events.splice(0)) {
    if (e.type === 'arrive') { sfx.arrive(); say(`${e.cat.name} 손님이 왔습니다. ${HN[e.cat.fav]}을 좋아합니다.`); }
    if (e.type === 'checkin') { sfx.checkin(); if (coach === 1 || coach === 2) coach = 3; }
    if (e.type === 'need') say(`${e.room.cat.name}, ${NEEDS[e.room.cat.need].name} 부탁`);
    if (e.type === 'served') { sfx.served(e.chain); pop(roomEl(e.room), e.tip ? `${NEEDS[e.kind].name} 연속 ${e.chain}번 +${e.tip}` : '좋아요'); if (coach === 3) coach = 4; }
    if (e.type === 'checkout') { sfx.pay(); pop(roomEl(e.room), `숙박료 +${e.pay}`); say(`${e.cat.name} 퇴실, ${e.pay}코인`); }
    if (e.type === 'cleaned' && coach === 4) coach = 0;
    if (e.type === 'sad') { sfx.sad(); pop(roomEl(e.room), '너무 늦었어요'); }
    if (e.type === 'left') { sfx.sad(); pop(roomEl(e.room), `${e.cat.name} 떠남`); }
    if (e.type === 'gaveup') { sfx.sad(); pop($('lobby'), `${e.cat.name} 손님이 돌아갔어요`); }
    if (e.type === 'purr') pop($('purr'), '골골골골');
    if (e.type === 'close') { closing(); return; }
  }
}
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (day && !day.over && !paused && !$('game').hidden) { day.update(dt); if (!day.over) render(); events(); }
  requestAnimationFrame(frame);
}

/* 정산과 가게 */
const ALBUM = [ // need: 모아야 하는 별
  { k: 'hero', need: 3, name: '담요 속 실눈', scene: 'darae' }, { k: 'maru', need: 7, name: '마루방에서 뒹굴기', scene: 'darae' }, { k: 'blanket', need: 12, name: '담요방의 밤', scene: 'starlight' },
  { k: 'cattower', need: 18, name: '캣타워 꼭대기', scene: 'nordic' }, { k: 'deck', need: 25, name: '선베드 차지하기', scene: 'pop' },
];
function closing() {
  const r = settle(save, day), g = goalsFor(day.day), done = !save.done && HOTELS.every(h => save.floors[h.id]); store();
  const fresh = ALBUM.filter(a => a.need > r.before && a.need <= r.after); if (r.stars) sfx.win();
  sheet = () => shop(`<div class="top"><h2>${day.day}일째 정산</h2><div class="stars" role="img" aria-label="별 ${r.stars}개">${[1, 2, 3].map(i => star(i <= r.stars)).join('')}</div><div class="big num">${day.coins}<small>코인을 벌었어요</small></div><p>${r.stars === 3 ? '오늘 목표를 모두 채웠습니다.' : `다음 별까지 ${g[r.stars] - day.coins}코인 남았습니다.`}</p></div><div class="facts"><div><b>${day.stat.stayed}</b><span>묵고 간 손님</span></div><div><b>${day.stat.fav}</b><span>취향 저격</span></div><div><b>${day.stat.left}</b><span>떠난 손님</span></div></div>${fresh.length ? `<button class="btn" data-a="album" type="button">새 사진이 생겼어요: ${fresh[0].name}</button>` : ''}`);
  sheet(); say(`${day.day}일째 영업 끝. ${day.coins}코인, 별 ${r.stars}개.`);
}
let sheet = null;
function shop(head) {
  show('sheet'); const items = shopItems(save), all = HOTELS.every(h => save.floors[h.id]);
  const pic = i => i.hotel ? sceneSvg(i.hotel.id, i.kind === 'room' ? 1 : 0) + `<span style="position:absolute;right:2px;top:2px">${emblem(i.hotel.id).replace('class="emb"', 'width="20" height="20"')}</span>` : { speed: '<svg viewBox="0 0 48 32"><path d="M4 8q10 6 14-2l16 12q10 1 10 8H4Z" fill="#CF3218"/><path d="M4 26h40v4H4Z" fill="#241F29"/><path d="m20 10 6-3M25 14l6-3" stroke="#fff" stroke-width="2.500"/></svg>', sofa: '<svg viewBox="0 0 48 32"><path d="M8 4h32v16H8Z" fill="#1F6A78"/><path d="M2 12h8v14H2zM38 12h8v14h-8z" fill="#17505B"/><path d="M8 18h32v8H8Z" fill="#2F8496"/><path d="M6 26h4v5H6zM38 26h4v5h-4z" fill="#241F29"/></svg>', camera: '<svg viewBox="0 0 48 36"><path d="M8 4h28v18H8Z" fill="#fff" stroke="#241F29" stroke-width="2"/><circle cx="22" cy="13" r="6" fill="#241F29"/><circle cx="24" cy="11" r="2" fill="#7FD1C7"/><path d="M20 22h4v8h-4zM12 30h20v4H12z" fill="#241F29"/></svg>', staff: butlerSvg(1) }[i.kind];
  const dots = i => i.max > 1 ? ` (${i.level}/${i.max})` : '';
  $('sheet').innerHTML = `${head}${all && !save.done ? '<div class="top" style="margin-top:0;background:#1F6A78"><h2>7층 완공</h2><p>일곱 호텔이 모두 문을 열었습니다. 계속 영업하며 별을 모을 수 있어요.</p></div>' : ''}<h2 style="font-size:28px">가게</h2><p>가진 돈 <b class="num" style="font-size:22px">${save.coins}</b> 코인</p><div class="shop">${items.map(i => `<button class="item" type="button" data-buy="${i.key}" ${save.coins < i.cost ? 'disabled' : ''}><span class="pic">${pic(i)}</span><span><b>${i.name}${dots(i)}</b><span>${i.desc}</span></span><em>${i.cost}</em></button>`).join('') || '<p>모두 샀습니다.</p>'}</div><div class="actions"><button class="btn alt" data-a="album" type="button">사진첩</button><button class="btn" data-a="next" type="button">${save.day}일째 문 열기</button></div>`;
  if (all && !save.done) { save.done = true; store(); sfx.win(); }
}
function album(back) {
  const n = totalStars(save || newSave()), keep = sheet; show('sheet');
  $('sheet').innerHTML = `<div class="top"><h2>다래 사진첩</h2><p>별을 모으면 다래 사진이 열립니다. 지금 ${n}개 모았어요.</p></div><div class="album">${ALBUM.map(a => { const ok = n >= a.need; return `<div class="ph"><div class="im">${!ok ? `별 ${a.need}개에 열려요` : P[a.k + 'Pic'] ? `<img src="${P[a.k + 'Pic']}" alt="${a.name}">` : sceneSvg(a.scene, 0) + `<span class="lay">${daraeLying}</span>`}</div><p>${ok ? a.name : '아직 비밀'}</p></div>`; }).join('')}</div><div class="actions" style="grid-template-columns:1fr"><button class="btn" data-a="${back}" type="button">돌아가기</button></div>`;
  $('sheet').scrollTop = 0; sheet = keep;
}
const HOW = `<h2>이렇게 놀아요</h2><div class="how"><span>${catSvg('cheese')}</span><p>로비 손님을 고르고 빈방을 누릅니다. 빈방만 눌러도 맨 앞 손님이 들어갑니다.</p><span>${emblem('hanok')}</span><p>손님 옆 표식은 좋아하는 층입니다. 맞춰 주면 별표가 붙고 숙박료가 40% 늘어요.</p><span>${needIcon('brush')}</span><p>말풍선이 뜬 방을 누르면 집사가 갑니다. 같은 일을 이어서 하면 팁이 커져요.</p><span>${needIcon('clean')}</span><p>손님이 나간 방은 청소해야 다시 쓸 수 있습니다.</p><span>${catSvg('darae', 'happy')}</span><p>옥상의 다래를 쓰다듬으면 6초 동안 아무도 조급해하지 않습니다.</p></div>`;
function modal(html) { $('modal').innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="안내">${html}</div>`; $('modal').hidden = false; $('app').querySelectorAll(FEAT.map(f => '#' + f).join()).forEach(e => { e.inert = true; }); $('modal').querySelector('button').focus(); }
function unmodal() { $('modal').hidden = true; FEAT.forEach(f => { $(f).inert = false; }); }
function pause() { if (!day || day.over || $('game').hidden || paused) return; paused = true; if (ac && sound) ac.suspend(); modal(`${HOW}<button class="btn" data-a="resume" type="button">계속하기</button><button class="btn alt" data-a="still" type="button">${still ? '움직임 켜기' : '움직임 줄이기'}</button><button class="btn alt" data-a="quit" type="button">오늘 영업 그만두기</button>`); }
const motion = () => document.documentElement.classList.toggle('still', still);

/* 입력 */
$('app').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const a = b.dataset.a;
  if (b.classList.contains('snd')) return setSound(!sound);
  if (b.dataset.buy) { const y = $('sheet').scrollTop; if (buy(save, b.dataset.buy)) { store(); sfx.pay(); say('샀습니다'); sheet(); $('sheet').scrollTop = y; ($('sheet').querySelector('.item:not(:disabled)') || $('sheet').querySelector('[data-a=next]')).focus({ preventScroll: true }); } return; }
  if (b.id === 'go') { if (!save) { save = newSave(); store(); } const mid = save.day > 1; if (mid) { sheet = () => shop(`<div class="top"><h2>${save.day}일째 준비</h2><p>별 ${totalStars(save)}개를 모았습니다.</p></div>`); sheet(); } else startDay(); return; }
  if (b.id === 'fresh') return modal('<h2>처음부터 할까요?</h2><p>모은 코인과 별, 호텔이 모두 사라집니다.</p><button class="btn alt" data-a="close" type="button">그대로 두기</button><button class="btn" data-a="wipe" type="button">지우고 새로 하기</button>');
  if (a === 'how') return modal(HOW + '<button class="btn" data-a="close" type="button">알겠어요</button>');
  if (a === 'close') return unmodal();
  if (a === 'wipe') { unmodal(); save = newSave(); store(); return startDay(); }
  if (a === 'pause') return pause();
  if (a === 'resume') { unmodal(); paused = false; if (sound) ac.resume(); return; }
  if (a === 'still') { still = !still; motion(); b.textContent = still ? '움직임 켜기' : '움직임 줄이기'; return; }
  if (a === 'quit') { unmodal(); day.over = true; if (sound) ac.resume(); return title(); }
  if (a === 'next') return startDay();
  if (a === 'album') return album($('title').hidden ? 'back' : 'home');
  if (a === 'back') return sheet();
  if (a === 'home') return title();
  if ($('game').hidden || !day || paused) return;
  if (b.id === 'purr') { if (!day.purr()) pop(b, '조금 더 쉴래요'); }
  else if (b.classList.contains('seat')) { const c = day.lobby[[...$('lobby').children].indexOf(b)]; if (c) { sel = sel === c.id ? null : c.id; sfx.tap(); if (coach === 1) coach = 2; } }
  else if (b.dataset.r) { const r = day.rooms[+b.dataset.r]; if (!r.cat && !r.dirty) { const id = sel || day.lobby[0]?.id; if (id && day.assign(id, r.i)) sel = null; } else if (day.request(r.i)) sfx.tap(); }
  render(); events();
});
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('modal').hidden) $('modal').querySelector('[data-a=resume],[data-a=close]')?.click(); else pause(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); ac?.suspend(); } else if (sound && !paused) ac.resume(); });
// 전화나 다른 앱 때문에 소리가 끊겼으면 다음에 누를 때 되살립니다.
addEventListener('pointerup', () => { if (sound && !paused && ac.state !== 'running') { ac.resume(); playback(true); } });
motion(); window.__game = { get day() { return day; }, get save() { return save; }, render, events };
const boot = d => { if (d?.save && !load()) { save = d.save; store(); } title(); requestAnimationFrame(frame); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot({});
}
