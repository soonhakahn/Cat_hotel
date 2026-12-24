---
version: alpha
name: 고요한 마루 한옥
description: "한지로 거른 빛과 오래된 나무 마루의 고요함을 담은 한옥 호텔."
colors:
  primary: "#4F5D45"
  on-primary: "#FFFFFF"
  primary-hover: "#3E4A36"
  secondary: "#7B4F32"
  on-secondary: "#FFFFFF"
  tertiary: "#B98B5E"
  neutral: "#F3EDE1"
  surface: "#FBF8F1"
  surface-muted: "#E7DDCB"
  on-surface: "#2B2622"
  on-surface-muted: "#5E554B"
  outline: "#867865"
  outline-soft: "#D8CBB5"
  focus: "#8A3B12"
  error: "#9C2B20"
  on-error: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Nanum Myeongjo
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0em
  headline-display-mobile:
    fontFamily: Nanum Myeongjo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0em
  headline-lg:
    fontFamily: Nanum Myeongjo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0em
  headline-md:
    fontFamily: Nanum Myeongjo
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.45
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
  sm: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 96px
  section-mobile: 64px
  gutter: 24px
  margin: 32px
  margin-mobile: 16px
  tap-target: 48px
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 480ms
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

# 고요한 마루 한옥

## Overview

한지 문을 통과한 아침빛이 기준 장면입니다. 비어 있는 자리가 디자인의 절반입니다. 기와나 단청 같은 상징을 늘어놓지 않고 나무, 종이, 그림자만 씁니다.

## Colors

- **Primary (#4F5D45):** 솔잎색. 주 버튼과 선택 상태.
- **Secondary (#7B4F32):** 마루 나무색. 보조 버튼, 구분 요소.
- **Tertiary (#B98B5E):** 밝은 송판. 문살 무늬와 일러스트에만.
- **Neutral (#F3EDE1):** 한지색. 페이지 배경.
- **Focus (#8A3B12):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#867865) / Outline soft (#D8CBB5):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

다래 호텔도 나무색을 쓰므로 여기서는 초록을 주색으로 삼아 두 곳을 구분합니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 11.12:1 | 4.5:1 |
| 보조 글자 | 5.42:1 | 4.5:1 |
| 주 버튼 글자 | 7.03:1 | 4.5:1 |
| 보조 버튼 글자 | 6.98:1 | 4.5:1 |
| 강조색 글자 | 5.22:1 | 4.5:1 |
| 오류 글자 | 5.61:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 3.19:1 | 3:1 |
| 포커스 링 | 5.74:1 | 3:1 |

## Typography

제목은 Nanum Myeongjo Bold이고 행간을 1.45로 넉넉하게 둡니다. 본문은 Noto Sans KR입니다. 세로쓰기는 장식 한 줄에만 쓰고, 같은 내용을 가로 글로도 제공합니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

문살처럼 세로 기둥을 기준으로 나눕니다. 섹션 사이 여백은 96px로 일곱 곳 가운데 가장 넓습니다. 모바일에서는 64px입니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

그림자 대신 1px 선과 바탕색 차이로 층을 나눕니다. 큰 그림자는 대화상자에만 씁니다.

```css
--shadow-card: 0 1px 0 rgba(43,38,34,.10);
--shadow-raised: 0 6px 18px rgba(43,38,34,.12);
```

## Shapes

거의 직각입니다. 목재를 짜 맞춘 느낌을 위해 6px을 넘기지 않습니다.

## Motion & Micro-interaction

문이 옆으로 열리듯 좌우로만 움직입니다. 튀어 오르는 효과는 쓰지 않습니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 문장을 짧게 끊고 형용사를 줄입니다. '힐링', '고즈넉한' 같은 표현 대신 들리고 보이는 것을 씁니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 여백이 어색하면 요소를 더하지 말고 간격을 조정합니다
- Do: 문살 무늬의 불투명도는 12% 이하로 둡니다
- Don't: 전통 문양 여러 개를 함께 쓰지 않습니다
- Don't: 본문에 명조를 쓰지 않습니다
