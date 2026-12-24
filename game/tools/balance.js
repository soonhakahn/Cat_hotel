// 난이도 확인용 봇. 실행: node game/tools/balance.js
const E = require('../src/engine.js');
const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6D2B79F5 | 0, ((s ^ (s >>> 14)) >>> 0) / 4294967296));
function play(save, rng, delay, smart) {
  const d = new E.Day(save, rng); let think = 0, n = 0;
  while (!d.over) {
    d.update(0.05); think -= 0.05; if (++n > 5000) throw Error('하루가 끝나지 않음');
    if (think > 0) continue; think = delay;
    const need = d.rooms.filter(r => !r.job && (r.dirty || r.cat?.need));
    if (smart && d.purrCd <= 0 && d.rooms.some(r => r.cat?.need && r.cat.wait < 5)) { d.purr(); continue; }
    if (need.length && d.jobs.length < 3) { need.sort((a, b) => (a.cat ? a.cat.wait : 14) - (b.cat ? b.cat.wait : 14)); d.request(need[0].i); continue; }
    const free = d.rooms.filter(r => !r.cat && !r.dirty);
    if (d.lobby.length && free.length) { const c = d.lobby[0]; d.assign(c.id, ((smart && free.find(r => r.hotel.id === c.fav)) || free[0]).i); }
  }
  return d;
}
for (const [label, delay, smart] of [['느긋한 사람', 1.6, false], ['보통', 0.9, true], ['능숙한 사람', 0.45, true]]) {
  const N = 60, D = 14, c = Array(D).fill(0), st = Array(D).fill(0); let full = [];
  for (let k = 0; k < N; k++) {
    const s = E.newSave(), rng = seeded(k * 7919 + 13); let f = 0;
    for (let i = 0; i < D; i++) {
      const d = play(s, rng, delay, smart); c[i] += d.coins / N; st[i] += E.settle(s, d).stars / N;
      for (let g = 0; g < 9; g++) { const it = E.shopItems(s).filter(x => x.cost <= s.coins); if (!it.length) break; const pick = it.find(x => x.kind === 'floor') || it.sort((a, b) => a.cost - b.cost)[0]; E.buy(s, pick.key); }
      if (!f && E.HOTELS.every(h => s.floors[h.id])) f = i + 1;
    }
    full.push(f || 99);
  }
  full.sort((a, b) => a - b);
  console.log(label, '\n  코인', c.map(Math.round).join(' '), '\n  별  ', st.map(x => x.toFixed(1)).join(' '), '\n  7층 완공(중앙값)', full[N >> 1], '일째');
}
console.log('목표', Array.from({ length: 14 }, (_, i) => E.goalsFor(i + 1)[0]).join(' '));
