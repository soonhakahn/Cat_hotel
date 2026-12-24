#!/usr/bin/env python3
"""게임을 HTML 한 파일로 묶습니다.

  python3 game/build.py            사진 없는 판: game/index.html (저장소에 올림)
  python3 game/build.py --photos   사진 든 판:   game/darae-game-photo.html (git에서 제외)

사진 판은 game/photos/ 안의 hero, sun(배경을 지운 다래)과
heroPic, maruPic, blanketPic, cattowerPic, deckPic(사진첩) .webp 파일을 씁니다.
"""
import base64, json, pathlib, re, sys
G = pathlib.Path(__file__).parent; S = G / "src"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
photos = "--photos" in sys.argv
engine = re.sub(r"\nif \(typeof module.*", "\n", (S / "engine.js").read_text("utf8"))
fonts = "".join(f'@font-face{{font-family:{n};src:url(data:font/woff2;base64,{b64(G / "fonts" / f)}) format("woff2");font-weight:{w};font-display:block}}' for n, f, w in (("Gasoek", "gasoek.woff2", "400"), ("NotoKR", "noto.woff2", "100 900")))
ph = {p.stem: f"data:image/webp;base64,{b64(p)}" for p in sorted((G / "photos").glob("*.webp"))} if photos else {}
if photos and not ph: sys.exit("game/photos/ 안에 사진이 없습니다.")
pwa = "" if photos else '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon-180.png">'
out = (S / "index.html").read_text("utf8")
for k, v in {"<!--PWA-->": pwa, "/*FONTS*/": fonts, "/*CSS*/": (S / "style.css").read_text("utf8"), "/*PHOTO*/": f"window.PHOTO={json.dumps(ph)};", "/*ENGINE*/": engine, "/*PURR*/": (S / "purr.js").read_text("utf8"), "/*ART*/": (S / "art.js").read_text("utf8"), "/*UI*/": (S / "ui.js").read_text("utf8")}.items(): out = out.replace(k, v)
if not photos: out = out.replace("</body>", "<script>if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n</body>")
f = G / ("darae-game-photo.html" if photos else "index.html"); f.write_text(out, "utf8"); print(f, len(out) // 1024, "KB")
