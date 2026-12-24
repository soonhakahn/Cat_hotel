---
version: alpha
name: 팝 캔디 클럽
description: "사탕 가게처럼 선명한 색과 큼직한 도형으로 놀이를 앞세운 호텔."
colors:
  primary: "#B0195F"
  on-primary: "#FFFFFF"
  primary-hover: "#8E124B"
  secondary: "#5A35B8"
  on-secondary: "#FFFFFF"
  tertiary: "#FFD23F"
  neutral: "#FFF3F8"
  surface: "#FFFFFF"
  surface-muted: "#FFE1EE"
  on-surface: "#2B1230"
  on-surface-muted: "#6A4A6E"
  outline: "#A06A98"
  outline-soft: "#F6C6DC"
  focus: "#1746C7"
  error: "#B00020"
  on-error: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Jua
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
  headline-display-mobile:
    fontFamily: Jua
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
  headline-lg:
    fontFamily: Jua
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
  headline-md:
    fontFamily: Jua
    fontSize: 24px
    fontWeight: 400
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
  sm: 12px
  md: 20px
  lg: 32px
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
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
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
    rounded: "{rounded.full}"
    padding: 0 24px
    height: "{spacing.tap-target}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 0 24px
    height: "{spacing.tap-target}"
  hotel-tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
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
    rounded: "{rounded.full}"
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

# 팝 캔디 클럽

## Overview

놀이 시간이 막 시작된 방이 기준 장면입니다. 색은 시끄러워도 정보는 또렷해야 합니다. 큰 도형과 넓은 색면으로 활기를 만들고 글자 주변은 비워 둡니다.

## Colors

- **Primary (#B0195F):** 체리 사탕. 주 버튼과 선택 상태.
- **Secondary (#5A35B8):** 포도 사탕. 보조 버튼.
- **Tertiary (#FFD23F):** 레몬 사탕. 배경 도형과 스티커에만. 흰 바탕 위 글자로는 읽히지 않습니다.
- **Neutral (#FFF3F8):** 딸기 우유. 페이지 배경.
- **Focus (#1746C7):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#A06A98) / Outline soft (#F6C6DC):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

레몬색 위에 글자를 얹을 때는 `on-surface`만 씁니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 14.00:1 | 4.5:1 |
| 보조 글자 | 6.12:1 | 4.5:1 |
| 주 버튼 글자 | 6.66:1 | 4.5:1 |
| 보조 버튼 글자 | 7.96:1 | 4.5:1 |
| 강조색 글자 | 5.47:1 | 4.5:1 |
| 오류 글자 | 6.01:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 3.44:1 | 3:1 |
| 포커스 링 | 6.30:1 | 3:1 |

## Typography

제목은 Jua입니다. 굵기가 하나뿐이므로 `font-weight: 400`을 유지하고 브라우저가 가짜 굵은체를 만들지 않게 `font-synthesis: none`을 지정합니다. 본문은 Noto Sans KR입니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

카드는 살짝 어긋나게 놓되 읽는 순서는 DOM 순서와 같아야 합니다. 기울이는 각도는 2도 이하이고 글자가 든 카드는 기울이지 않습니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

번지는 그림자 대신 아래로 떨어지는 단색 그림자를 써서 스티커처럼 보이게 합니다.

```css
--shadow-card: 0 4px 0 #F6C6DC;
--shadow-raised: 0 8px 0 #F6C6DC;
```

## Shapes

가장 둥급니다. 버튼은 알약 모양(`full`)입니다.

## Motion & Micro-interaction

버튼은 누르면 4px 내려가고 그림자가 사라집니다. 튀는 효과는 한 번으로 끝냅니다. 1초에 3번 넘게 번쩍이는 효과는 금지합니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 밝지만 느낌표는 한 화면에 하나까지입니다. 신나는 말보다 어떤 놀이를 몇 분 하는지를 먼저 씁니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 활동량 정보는 색과 함께 글자로도 적습니다
- Do: 배경 도형은 글자에서 24px 이상 띄웁니다
- Don't: 세 가지 사탕색을 한 버튼에 섞지 않습니다
- Don't: 끈·방울처럼 삼킬 수 있는 장난감을 혼자 노는 장면으로 그리지 않습니다
