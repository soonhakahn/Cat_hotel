// 다래의 코골이 겸 골골송 한 숨(3.6초). 들숨은 크게 드르렁, 날숨은 낮게 골골.
function purrSamples(rate) {
  const n = Math.round(rate * 3.6), out = new Float32Array(n);
  // 목이 떨리는 맥박을 세 군데 울림통에 통과시킵니다. 550Hz 위쪽 울림이 휴대폰 스피커에서 들리는 부분입니다.
  const res = [[240, 90, 0.4], [620, 160, 2.2], [1250, 300, 2]].map(([f, bw, g]) => { const r = Math.exp(-Math.PI * bw / rate); return { a: 2 * r * Math.cos(2 * Math.PI * f / rate), b: -r * r, g: g * (1 - r), y1: 0, y2: 0 }; });
  const env = (t, a, b) => t < a || t > b ? 0 : Math.pow(Math.sin(Math.PI * (t - a) / (b - a)), 0.6);
  const k = Math.exp(-2 * Math.PI * 380 / rate); let ph = 0, amp = 1, peak = 0, l1 = 0, l2 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / rate, inn = env(t, 0.05, 1.45), ex = env(t, 1.7, 3.2), e = inn + ex * 0.6;
    ph += (inn ? 27 + 9 * (t / 1.45) : 23) / rate;
    if (ph >= 1) { ph -= 1; amp = 0.75 + Math.random() * 0.5; }
    const burst = Math.exp(-ph * 7) * amp, x = burst * (Math.random() * 2 - 1) * 1.4 + (ph < 0.06 ? amp * 1.2 : 0) + (Math.random() * 2 - 1) * 0.12;
    let y = 0; for (const q of res) { const v = q.g * x + q.a * q.y1 + q.b * q.y2; q.y2 = q.y1; q.y1 = v; y += v; }
    // 작은 스피커가 못 내는 저음은 덜어 냅니다.
    l1 = k * l1 + (1 - k) * y; y -= l1; l2 = k * l2 + (1 - k) * y; y -= l2 * 0.7;
    out[i] = y * e; peak = Math.max(peak, Math.abs(out[i]));
  }
  for (let i = 0; i < n; i++) out[i] = Math.tanh(out[i] / peak * 3.2) * 0.92;
  return out;
}
// 음악 파일처럼 재생할 수 있는 WAV 주소
function wavUrl(s, rate) {
  const v = new DataView(new ArrayBuffer(44 + s.length * 2)), w = (o, x) => [...x].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + s.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, s.length * 2, true);
  for (let i = 0; i < s.length; i++) v.setInt16(44 + i * 2, s[i] * 32767, true);
  const u = new Uint8Array(v.buffer); let b = ''; for (let i = 0; i < u.length; i += 8192) b += String.fromCharCode(...u.subarray(i, i + 8192));
  return 'data:audio/wav;base64,' + btoa(b);
}
