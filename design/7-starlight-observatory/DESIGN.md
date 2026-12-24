---
version: alpha
name: 별빛 천문대
description: "불을 낮춘 돔 천장 아래에서 별을 보는, 밤이 주인공인 호텔."
colors:
  primary: "#F2CF7A"
  on-primary: "#1A1636"
  primary-hover: "#FFE3A3"
  secondary: "#B9B4F0"
  on-secondary: "#1A1636"
  tertiary: "#7FD1C7"
  neutral: "#0F1026"
  surface: "#1B1C3A"
  surface-muted: "#25264A"
  on-surface: "#F3F2FF"
  on-surface-muted: "#C3C2E4"
  outline: "#8785BC"
  outline-soft: "#3A3B66"
  focus: "#7FE3FF"
  error: "#FFB4AB"
  on-error: "#3A0906"
typography:
  headline-display:
    fontFamily: Noto Serif KR
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  headline-display-mobile:
    fontFamily: Noto Serif KR
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  headline-lg:
    fontFamily: Noto Serif KR
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  headline-md:
    fontFamily: Noto Serif KR
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.35
  body-lg:
    fontFamily: Noto Sans KR
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.75
  body-md:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.75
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
  md: 12px
  lg: 20px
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

# 별빛 천문대

## Overview

불을 끄고 눈이 어둠에 익은 직후가 기준 장면입니다. 어두운 화면에서 밝은 것은 별과 버튼뿐입니다. 신비로움보다 조용히 관찰하는 분위기를 냅니다.

## Colors

- **Primary (#F2CF7A):** 별빛 노랑. 주 버튼과 선택 상태.
- **Secondary (#B9B4F0):** 새벽 보라. 보조 버튼.
- **Tertiary (#7FD1C7):** 성운 청록. 별자리 선에만.
- **Neutral (#0F1026):** 한밤 남색. 페이지 배경.
- **Focus (#7FE3FF):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#8785BC) / Outline soft (#3A3B66):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

순수한 검정과 흰색은 쓰지 않습니다. 큰 대비는 어두운 방에서 눈부심을 만듭니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 13.02:1 | 4.5:1 |
| 보조 글자 | 8.35:1 | 4.5:1 |
| 주 버튼 글자 | 11.53:1 | 4.5:1 |
| 보조 버튼 글자 | 8.95:1 | 4.5:1 |
| 강조색 글자 | 9.61:1 | 4.5:1 |
| 오류 글자 | 8.50:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 4.20:1 | 3:1 |
| 포커스 링 | 9.85:1 | 3:1 |

## Typography

제목은 Noto Serif KR SemiBold, 본문은 Noto Sans KR입니다. 어두운 바탕에서 글자가 번져 보이지 않도록 본문 행간을 1.75로 둡니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

첫 화면은 돔 모양 호를 따라 배치하고, 이후 섹션은 일반 2칸 그리드로 돌아옵니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

어두운 화면에서는 그림자가 보이지 않으므로 바탕을 한 단계씩 밝혀 층을 나눕니다(neutral → surface → surface-muted).

```css
--shadow-card: 0 0 0 1px #3A3B66;
--shadow-raised: 0 0 0 1px #3A3B66, 0 16px 48px rgba(4,4,16,.60);
```

## Shapes

작은 요소는 4px, 카드는 12px입니다. 원형은 별과 돔에만 씁니다.

## Motion & Micro-interaction

별은 4~7초 주기로 천천히 밝기만 바뀝니다. 별똥별은 30초에 한 번 이하로 둡니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 조용하고 정확하게 씁니다. 운세나 별점처럼 보이는 표현은 쓰지 않습니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 다른 밝은 호텔에서 넘어올 때 화면이 갑자기 어두워지지 않도록 배경색을 이어서 전환합니다
- Don't: 글자에 빛나는 효과(text-shadow)를 주지 않습니다
- Don't: 고양이 눈에 레이저를 비추는 놀이를 그리지 않습니다
