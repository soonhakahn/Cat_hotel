---
version: alpha
name: 노르딕 화이트
description: "흰 벽과 밝은 창, 꼭 필요한 가구만 남긴 북유럽 미니멀 호텔."
colors:
  primary: "#2F4858"
  on-primary: "#FFFFFF"
  primary-hover: "#223643"
  secondary: "#5C6B73"
  on-secondary: "#FFFFFF"
  tertiary: "#D9B99B"
  neutral: "#F7F8F8"
  surface: "#FFFFFF"
  surface-muted: "#ECEFF0"
  on-surface: "#1F2629"
  on-surface-muted: "#566066"
  outline: "#7B868C"
  outline-soft: "#DDE2E4"
  focus: "#0B5CAD"
  error: "#B3261E"
  on-error: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Noto Sans KR
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-display-mobile:
    fontFamily: Noto Sans KR
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Sans KR
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Noto Sans KR
    fontSize: 24px
    fontWeight: 700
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
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 80px
  section-mobile: 48px
  gutter: 24px
  margin: 32px
  margin-mobile: 16px
  tap-target: 48px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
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

# 노르딕 화이트

## Overview

눈 온 날 아침의 밝은 방이 기준 장면입니다. 정보를 가장 빨리 찾을 수 있는 호텔이어야 합니다. 장식이 없으므로 정렬과 간격이 곧 디자인입니다.

## Colors

- **Primary (#2F4858):** 깊은 바다색. 주 버튼과 선택 상태.
- **Secondary (#5C6B73):** 젖은 돌 회색. 보조 버튼.
- **Tertiary (#D9B99B):** 마른 분홍. 일러스트의 쿠션 한 점에만.
- **Neutral (#F7F8F8):** 눈빛 흰색. 페이지 배경.
- **Focus (#0B5CAD):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#7B868C) / Outline soft (#DDE2E4):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

강조색은 한 화면에 한 번만 씁니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 13.28:1 | 4.5:1 |
| 보조 글자 | 5.57:1 | 4.5:1 |
| 주 버튼 글자 | 9.59:1 | 4.5:1 |
| 보조 버튼 글자 | 5.51:1 | 4.5:1 |
| 강조색 글자 | 8.30:1 | 4.5:1 |
| 오류 글자 | 5.65:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 3.22:1 | 3:1 |
| 포커스 링 | 5.77:1 | 3:1 |

## Typography

Noto Sans KR 하나만 씁니다. 크기와 굵기(400·700)만으로 위계를 만듭니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

12칸 그리드, 최대 폭 1120px입니다. 모든 글을 왼쪽 정렬하고 가운데 정렬은 쓰지 않습니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

카드에는 그림자가 없고 1px `outline-soft` 선만 있습니다. 화면 위로 떠오르는 요소에만 그림자를 씁니다.

```css
--shadow-card: none;
--shadow-raised: 0 8px 24px rgba(31,38,41,.10);
```

## Shapes

4·8·12px 세 단계만 씁니다.

## Motion & Micro-interaction

일곱 곳 가운데 가장 빠르고 조용합니다. 불투명도 변화만 쓰고, 눈 입자는 8개 이하로 둡니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 사실만 적습니다. 숫자와 단위를 먼저 쓰고 수식어를 뺍니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 비교표처럼 정보가 많은 부분은 이 호텔 스타일을 기준으로 만듭니다
- Do: 흰 바탕에서 사라지는 입력칸에는 `outline`을 씁니다
- Don't: 연한 회색 글자로 미니멀한 느낌을 내지 않습니다
- Don't: 빈 공간을 채우려고 아이콘을 더하지 않습니다
