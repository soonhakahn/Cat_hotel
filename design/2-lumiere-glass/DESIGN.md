---
version: alpha
name: 루미에르 글래스
description: "해 질 녘 하늘 위에 반투명 유리판을 겹친 Atmospheric Glass 스타일의 고급 호텔."
colors:
  primary: "#BFE3F5"
  on-primary: "#0E1A30"
  primary-hover: "#DDF1FB"
  secondary: "#9DB2D6"
  on-secondary: "#0E1A30"
  tertiary: "#F3C9A8"
  neutral: "#16233F"
  surface: "#24304F"
  surface-muted: "#1D2946"
  on-surface: "#F5F8FD"
  on-surface-muted: "#C6D2E6"
  outline: "#8FA3C6"
  outline-soft: "#3D4C70"
  focus: "#FFD98A"
  error: "#FFB4AB"
  on-error: "#3A0906"
  glass-fill: "rgba(20, 30, 54, 0.72)"
  glass-edge: "rgba(255, 255, 255, 0.18)"
typography:
  headline-display:
    fontFamily: IBM Plex Sans KR
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-display-mobile:
    fontFamily: IBM Plex Sans KR
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: IBM Plex Sans KR
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: IBM Plex Sans KR
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.25
  body-lg:
    fontFamily: Noto Sans KR
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-lg:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.25
  label-md:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  price:
    fontFamily: Noto Sans KR
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
rounded:
  none: 0px
  sm: 10px
  md: 18px
  lg: 28px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 72px
  section-mobile: 48px
  gutter: 24px
  margin: 32px
  margin-mobile: 16px
  tap-target: 48px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  hotel-switch:
    duration: 400ms
    delay: 0ms
    timingFunction: ease-in-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: "{spacing.tap-target}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: "{spacing.tap-target}"
  hotel-tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 0 16px
    height: "{spacing.tap-target}"
  hotel-tab-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
  room-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 24px
  room-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  control-toggle:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: "{spacing.tap-target}"
  form-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 0 16px
    height: "{spacing.tap-target}"
  form-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
---

# 루미에르 글래스

## Overview

해가 막 진 뒤 유리창에 남은 빛이 기준 장면입니다. 고급스러움은 반짝임이 아니라 투명도와 여백에서 나옵니다. 배경 그러데이션 한 장, 유리판, 글자 세 겹으로만 구성합니다.

## Colors

- **Primary (#BFE3F5):** 새벽빛 하늘색. 주 버튼과 선택 상태.
- **Secondary (#9DB2D6):** 흐린 하늘 라벤더. 보조 버튼.
- **Tertiary (#F3C9A8):** 노을 살구. 유리 가장자리의 빛 반사에만.
- **Neutral (#16233F):** 밤이 내린 남색. 그러데이션을 못 그릴 때의 기본 배경.
- **Focus (#FFD98A):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#8FA3C6) / Outline soft (#3D4C70):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

배경 그러데이션은 `linear-gradient(160deg, #16233F 0%, #3D4C7A 55%, #8C7FB8 100%)`입니다. 유리판은 `rgba(20,30,54,.72)`이며, 가장 밝은 지점 `#8C7FB8` 위에서도 본문 대비가 10.4:1, 보조 글자가 7.3:1입니다. 배경을 이보다 밝은 색이나 사진으로 바꾸면 불투명도를 .80 이상으로 올립니다(흰 배경에서도 보조 글자 5.7:1). `backdrop-filter`가 없는 환경에서는 불투명한 `surface`를 씁니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 12.24:1 | 4.5:1 |
| 보조 글자 | 8.54:1 | 4.5:1 |
| 주 버튼 글자 | 12.83:1 | 4.5:1 |
| 보조 버튼 글자 | 8.08:1 | 4.5:1 |
| 강조색 글자 | 9.63:1 | 4.5:1 |
| 오류 글자 | 7.67:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 5.10:1 | 3:1 |
| 포커스 링 | 9.65:1 | 3:1 |

## Typography

제목과 라벨은 IBM Plex Sans KR Medium, 본문은 Noto Sans KR입니다. 유리 위에서는 획이 가늘면 흐려지므로 300 이하 굵기를 쓰지 않습니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

유리판은 화면에 최대 세 장까지 둡니다. 판 사이 간격은 24px 이상으로 두어 배경이 보이게 합니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

높이는 흐림과 위쪽 1px 하이라이트로 표현합니다. 카드는 `backdrop-filter: blur(20px) saturate(140%)`, 유리판 안에 또 유리판을 넣지 않습니다.

```css
--shadow-card: 0 8px 24px rgba(6,12,28,.28), inset 0 1px 0 rgba(255,255,255,.18);
--shadow-raised: 0 20px 48px rgba(6,12,28,.40), inset 0 1px 0 rgba(255,255,255,.26);
```

## Shapes

크고 매끈한 곡선입니다. 안쪽 요소의 반경은 바깥 반경에서 안쪽 여백을 뺀 값으로 맞춥니다.

## Motion & Micro-interaction

빛이 유리를 스치는 효과는 카드에 마우스를 올렸을 때 한 번만 지나갑니다. 배경 그러데이션은 움직이지 않습니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 짧고 차분하게 씁니다. '최고급', '프리미엄' 대신 창의 방향이나 유리 두께 같은 사실을 적습니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: `prefers-reduced-transparency`가 켜져 있으면 불투명 `surface`로 바꿉니다
- Do: 흐림 효과는 보이는 카드에만 적용합니다
- Don't: 사진 위에 유리판을 바로 올리고 대비를 확인하지 않은 채 두지 않습니다
- Don't: 모바일에서 blur를 20px보다 크게 쓰지 않습니다
