// 게임 규칙. 화면(DOM)을 전혀 모르므로 node에서도 그대로 돌아갑니다.
const HOTELS = [
  // price는 content/rooms.md의 스탠다드 예시 가격(천 원 단위)입니다.
  { id: 'darae',     name: '다래 호텔',        price: 35, cost: 0 },
  { id: 'nordic',    name: '노르딕 화이트',     price: 30, cost: 0 },
  { id: 'pop',       name: '팝 캔디 클럽',      price: 40, cost: 250 },
  { id: 'botanical', name: '보타니컬 가든',     price: 45, cost: 380 },
  { id: 'starlight', name: '별빛 천문대',       price: 50, cost: 560 },
  { id: 'hanok',     name: '고요한 마루 한옥',   price: 55, cost: 800 },
  { id: 'glass',     name: '루미에르 글래스',    price: 80, cost: 1200 },
];

const NEEDS = {
  food:   { name: '밥',     time: 0.8 },
  play:   { name: '놀이',   time: 1.6 },
  brush:  { name: '빗질',   time: 1.6 },
  litter: { name: '화장실', time: 1.0 },
};

const TRAITS = {
  eater:  { name: '먹보',     hint: '밥을 자주 찾아요',             w: { food: 5, play: 1, brush: 1, litter: 2 } },
  player: { name: '장난꾸러기', hint: '놀이를 좋아해요',            w: { food: 1, play: 5, brush: 1, litter: 1 } },
  tidy:   { name: '깔끔쟁이',  hint: '빗질과 화장실에 예민해요',     w: { food: 1, play: 1, brush: 4, litter: 4 } },
  sleepy: { name: '잠꾸러기',  hint: '부탁이 적어요',               w: { food: 2, play: 1, brush: 2, litter: 2 }, total: 2 },
  shy:    { name: '겁쟁이',    hint: '옆방이 비어 있으면 더 좋아해요', w: { food: 2, play: 1, brush: 2, litter: 2 } },
};

const NAMES = ['보리','콩이','나비','두부','치즈','밤이','솜이','호두','라떼','구름','모카','단추','감자','오뎅','미미','자두','탄이','우유','만두','참깨'];
const COATS = ['cheese','tabby','tuxedo','calico','siam','black','white','cream'];

// 가게에서 살 수 있는 것. 단계별 값입니다.
const UPGRADES = {
  speed:  { name: '집사 운동화',  desc: '집사가 더 빨리 움직입니다',        costs: [140, 300, 560] },
  sofa:   { name: '로비 소파',    desc: '로비 손님이 더 오래 기다립니다',    costs: [120, 280] },
  camera: { name: '실시간 카메라', desc: '방 손님이 더 오래 기다립니다',      costs: [180, 400] },
  staff:  { name: '집사 한 명 더', desc: '두 명이 부탁을 나눠 처리합니다',    costs: [380] },
};
const roomCost = h => h.price * 5;
const goalsFor = day => { const g = 190 + 52 * Math.min(day - 1, 13); return [g, Math.round(g * 1.45), Math.round(g * 1.9)].map(v => Math.round(v / 5) * 5); };
const starsFor = (day, coins) => goalsFor(day).filter(g => coins >= g).length;

const newSave = () => ({ v: 1, day: 1, coins: 0, floors: { darae: 1, nordic: 1 }, up: { speed: 0, sofa: 0, camera: 0, staff: 0 }, stars: {}, best: {}, done: false });
const totalStars = s => Object.values(s.stars).reduce((a, b) => a + b, 0);

function shopItems(s) {
  const out = [];
  for (const h of HOTELS) if (!s.floors[h.id]) { out.push({ key: 'floor:' + h.id, kind: 'floor', hotel: h, cost: h.cost, name: h.name + ' 열기', desc: `${HOTELS.indexOf(h) + 1}층을 엽니다. 숙박료 ${h.price}코인` }); break; }
  for (const h of HOTELS) if (s.floors[h.id] === 1) out.push({ key: 'room:' + h.id, kind: 'room', hotel: h, cost: roomCost(h), name: h.name + ' 방 추가', desc: '같은 층에 방이 하나 더 생깁니다' });
  for (const [k, u] of Object.entries(UPGRADES)) if (s.up[k] < u.costs.length) out.push({ key: 'up:' + k, kind: k, cost: u.costs[s.up[k]], name: u.name, desc: u.desc, level: s.up[k], max: u.costs.length });
  return out;
}
function buy(s, key) {
  const it = shopItems(s).find(i => i.key === key);
  if (!it || s.coins < it.cost) return false;
  s.coins -= it.cost;
  const [k, id] = key.split(':');
  if (k === 'floor') s.floors[id] = 1; else if (k === 'room') s.floors[id] = 2; else s.up[id]++;
  return true;
}

class Day {
  constructor(save, rng = Math.random) {
    this.rng = rng; this.day = save.day; this.up = { ...save.up };
    this.floors = HOTELS.filter(h => save.floors[h.id]);
    this.rooms = [];
    this.floors.forEach((h, f) => { for (let s = 0; s < save.floors[h.id]; s++) this.rooms.push({ i: this.rooms.length, hotel: h, floor: f + 1, slot: s, cat: null, dirty: false, job: null }); });
    this.staff = Array.from({ length: 1 + this.up.staff }, (_, i) => ({ i, floor: 0, x: 0.3 + i * 0.2, job: null, path: [], work: 0 }));
    this.jobs = []; this.lobby = []; this.coins = 0; this.t = 0; this.open = 75; this.spawn = 0.6;
    this.uid = 0; this.chain = { kind: null, n: 0 }; this.purrCd = 0; this.purrOn = 0;
    this.stat = { stayed: 0, left: 0, served: 0, fav: 0, bestChain: 0 }; this.events = []; this.over = false;
  }
  emit(type, d = {}) { this.events.push({ type, ...d }); }
  pick(a) { return a[Math.floor(this.rng() * a.length)]; }
  get speed() { return 1 + 0.28 * this.up.speed; }

  addGuest() {
    const trait = this.pick(this.day === 1 ? ['eater', 'player', 'sleepy'] : Object.keys(TRAITS));
    const used = [...this.lobby, ...this.rooms.map(r => r.cat).filter(Boolean)].map(c => c.name);
    const wait = 26 * (1 + 0.3 * this.up.sofa);
    const c = { id: ++this.uid, name: this.pick(NAMES.filter(n => !used.includes(n))), coat: this.pick(COATS), trait, fav: this.pick(this.floors).id, wait, max: wait };
    this.lobby.push(c); this.emit('arrive', { cat: c });
  }
  assign(catId, roomI) {
    const r = this.rooms[roomI], k = this.lobby.findIndex(c => c.id === catId);
    if (!r || r.cat || r.dirty || k < 0) return false;
    const c = this.lobby.splice(k, 1)[0];
    c.hearts = 3; c.served = 0; c.total = TRAITS[c.trait].total || (this.day >= 6 && this.rng() < 0.4 ? 4 : 3);
    c.next = 1.6 + this.rng() * 1.6; c.need = null; c.isFav = c.fav === r.hotel.id;
    if (c.isFav) this.stat.fav++;
    r.cat = c; this.emit('checkin', { room: r, cat: c }); return true;
  }
  // 방을 누르면 할 일이 있을 때만 집사의 줄에 넣습니다.
  request(roomI) {
    const r = this.rooms[roomI];
    if (!r || r.job) return false;
    const kind = r.dirty ? 'clean' : r.cat && r.cat.need;
    if (!kind) return false;
    r.job = { room: r, kind }; this.jobs.push(r.job); this.emit('queued', { room: r }); return true;
  }
  purr() {
    if (this.purrCd > 0) return false;
    this.purrCd = 35; this.purrOn = 6;
    for (const c of this.lobby) c.wait = Math.min(c.max, c.wait + c.max * 0.35);
    for (const r of this.rooms) if (r.cat && r.cat.need) r.cat.wait = Math.min(r.cat.max, r.cat.wait + r.cat.max * 0.35);
    this.emit('purr'); return true;
  }
  route(st, r) {
    const tx = r.slot ? 0.8 : 0.42;
    st.path = st.floor === r.floor ? [{ x: tx, floor: r.floor }] : [{ x: 0, floor: st.floor }, { x: 0, floor: r.floor }, { x: tx, floor: r.floor }];
  }
  finish(st) {
    const { room: r, kind } = st.job; st.job = null; r.job = null;
    if (kind === 'clean') { r.dirty = false; this.emit('cleaned', { room: r }); return; }
    const c = r.cat; if (!c || c.need !== kind) return;
    this.chain = this.chain.kind === kind ? { kind, n: this.chain.n + 1 } : { kind, n: 1 };
    const tip = Math.min(15, 3 * (this.chain.n - 1)); this.coins += tip;
    this.stat.bestChain = Math.max(this.stat.bestChain, this.chain.n); this.stat.served++;
    c.need = null; c.served++; c.joy = 1.2; c.next = 2.8 + this.rng() * 2.6;
    this.emit('served', { room: r, kind, tip, chain: this.chain.n });
    if (c.served >= c.total) this.checkout(r);
  }
  checkout(r) {
    const c = r.cat, alone = !this.rooms.some(o => o !== r && o.floor === r.floor && o.cat);
    let m = [0, 0.5, 0.75, 1][c.hearts]; if (c.isFav) m *= 1.4; if (c.trait === 'shy' && alone) m *= 1.2;
    const pay = Math.round(r.hotel.price * m); this.coins += pay; this.stat.stayed++;
    r.cat = null; r.dirty = true; this.emit('checkout', { room: r, cat: c, pay });
  }
  leave(r) { const c = r.cat; r.cat = null; r.dirty = true; if (r.job) this.drop(r); this.stat.left++; this.emit('left', { room: r, cat: c }); }
  drop(r) { this.jobs = this.jobs.filter(j => j !== r.job); for (const s of this.staff) if (s.job === r.job) { s.job = null; s.path = []; } r.job = null; }

  update(dt) {
    if (this.over) return;
    this.t += dt; this.purrCd = Math.max(0, this.purrCd - dt); this.purrOn = Math.max(0, this.purrOn - dt);
    const calm = this.purrOn > 0;
    if (this.t < this.open) {
      this.spawn -= dt;
      if (this.spawn <= 0 && this.lobby.length < 4) { this.addGuest(); const base = Math.max(2.4, 9.4 - this.rooms.length * 0.85); this.spawn = base * (0.8 + this.rng() * 0.4); }
    }
    if (!calm) for (const c of [...this.lobby]) { c.wait -= dt; if (c.wait <= 0) { this.lobby.splice(this.lobby.indexOf(c), 1); this.stat.left++; this.emit('gaveup', { cat: c }); } }
    for (const r of this.rooms) {
      const c = r.cat; if (!c) continue;
      if (c.joy) c.joy = Math.max(0, c.joy - dt);
      if (!c.need) {
        c.next -= dt;
        if (c.next <= 0) {
          const w = Object.entries(TRAITS[c.trait].w); let x = this.rng() * w.reduce((a, b) => a + b[1], 0);
          c.need = (w.find(([, v]) => (x -= v) < 0) || w[0])[0];
          c.max = c.wait = Math.max(12, 20 - this.day * 0.5) * (1 + 0.25 * this.up.camera) * (c.isFav ? 1.15 : 1);
          this.emit('need', { room: r });
        }
      } else if (!calm && !this.staff.some(s => s.job === r.job && r.job && s.work > 0)) {
        c.wait -= dt;
        if (c.wait <= 0) { c.hearts--; c.wait = c.max; this.emit('sad', { room: r }); if (c.hearts <= 0) this.leave(r); }
      }
    }
    for (const s of this.staff) this.moveStaff(s, dt);
    const busy = this.lobby.length || this.rooms.some(r => r.cat);
    if (this.t >= this.open && (!busy || this.t >= this.open + 40)) this.close();
  }
  moveStaff(s, dt) {
    if (!s.job) { const j = this.jobs.shift(); if (!j) return; s.job = j; this.route(s, j.room); s.work = 0; }
    let left = dt;
    while (left > 0 && s.path.length) {
      const p = s.path[0], vertical = p.floor !== s.floor;
      const dist = vertical ? Math.abs(p.floor - s.floor) : Math.abs(p.x - s.x), v = (vertical ? 4.6 : 2.3) * this.speed, need = dist / v;
      if (need <= left) { s.x = p.x; s.floor = p.floor; s.path.shift(); left -= need; }
      else { const d = v * left; if (vertical) s.floor += Math.sign(p.floor - s.floor) * d; else { s.dir = Math.sign(p.x - s.x); s.x += s.dir * d; } left = 0; }
    }
    if (!s.path.length && left > 0) {
      if (!s.work) s.total = s.job.kind === 'clean' ? 1.2 : NEEDS[s.job.kind].time;
      s.work += left; if (s.work >= s.total) { s.work = 0; this.finish(s); }
    }
  }
  close() {
    // 문을 닫을 때 남은 손님은 받은 돌봄만큼만 냅니다.
    for (const r of this.rooms) if (r.cat) { this.coins += Math.round(r.hotel.price * 0.5 * r.cat.served / r.cat.total); r.cat = null; }
    this.over = true; this.emit('close');
  }
}
function settle(save, day) {
  const stars = starsFor(day.day, day.coins), before = totalStars(save);
  save.coins += day.coins; save.stars[day.day] = Math.max(save.stars[day.day] || 0, stars); save.best[day.day] = Math.max(save.best[day.day] || 0, day.coins);
  save.day = day.day + 1; return { stars, before, after: totalStars(save) };
}
if (typeof module !== 'undefined') module.exports = { HOTELS, NEEDS, TRAITS, UPGRADES, Day, newSave, shopItems, buy, settle, goalsFor, starsFor, totalStars };
