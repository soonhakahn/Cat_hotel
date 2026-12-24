---
version: alpha
name: 보타니컬 가든
description: "고양이에게 안전한 식물만 고른 유리 온실 같은 정원 호텔."
colors:
  primary: "#2F6241"
  on-primary: "#FFFFFF"
  primary-hover: "#234C32"
  secondary: "#7A5A1E"
  on-secondary: "#FFFFFF"
  tertiary: "#D98F6C"
  neutral: "#F1F5EC"
  surface: "#FCFDF9"
  surface-muted: "#E0EAD8"
  on-surface: "#1E2B21"
  on-surface-muted: "#4C5C50"
  outline: "#74857A"
  outline-soft: "#CBD8C6"
  focus: "#7A2E8E"
  error: "#A8281C"
  on-error: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Hahmlet
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  headline-display-mobile:
    fontFamily: Hahmlet
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Hahmlet
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hahmlet
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.35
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
  sm: 6px
  md: 12px
  lg: 24px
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
    duration: 400ms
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

# 보타니컬 가든

## Overview

물을 막 준 온실의 오전이 기준 장면입니다. 식물도감처럼 정돈된 화면에 잎 그림을 크게 한두 장 둡니다. 예쁜 식물이 아니라 고양이 곁에 둬도 되는 식물을 보여준다는 점이 이 호텔의 핵심입니다.

## Colors

- **Primary (#2F6241):** 온실 잎. 주 버튼과 선택 상태.
- **Secondary (#7A5A1E):** 젖은 흙과 황토. 보조 버튼.
- **Tertiary (#D98F6C):** 테라코타 화분. 일러스트에만.
- **Neutral (#F1F5EC):** 새싹 물빛. 페이지 배경.
- **Focus (#7A2E8E):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#74857A) / Outline soft (#CBD8C6):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

초록 바탕의 초록 포커스 링은 보이지 않으므로 포커스에는 보라를 씁니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 11.89:1 | 4.5:1 |
| 보조 글자 | 5.73:1 | 4.5:1 |
| 주 버튼 글자 | 7.13:1 | 4.5:1 |
| 보조 버튼 글자 | 6.34:1 | 4.5:1 |
| 강조색 글자 | 5.75:1 | 4.5:1 |
| 오류 글자 | 5.67:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 3.14:1 | 3:1 |
| 포커스 링 | 6.48:1 | 3:1 |

## Typography

제목은 Hahmlet SemiBold, 본문은 Noto Sans KR입니다. 식물 학명은 기울임 대신 괄호로 구분합니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

도감처럼 그림과 설명을 2칸으로 나란히 둡니다. 잎 그림은 화면 가장자리에서 들어오되 글자와 겹치지 않습니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

잎 그늘처럼 초록이 섞인 옅은 그림자를 씁니다.

```css
--shadow-card: 0 2px 8px rgba(30,43,33,.08);
--shadow-raised: 0 12px 32px rgba(30,43,33,.14);
```

## Shapes

카드는 한쪽 모서리만 크게 둥글린 잎 모양(`12px 24px 12px 12px`)을 쓸 수 있습니다. 버튼은 `md`로 통일합니다.

## Motion & Micro-interaction

잎은 6초 주기로 2도 이내에서 흔들립니다. 한 화면에서 흔들리는 요소는 두 개까지입니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 정원사의 메모처럼 구체적으로 씁니다. 식물 이름을 쓸 때는 고양이에게 안전한지도 함께 적습니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 그림에는 캣그라스, 접란, 아레카야자, 칼라데아, 보스턴고사리를 씁니다
- Don't: 백합·몬스테라·스킨답서스·디펜바키아를 그리지 않습니다. 고양이에게 독성이 있으며 백합은 특히 치명적입니다
- Don't: 아로마·에센셜 오일을 시설로 소개하지 않습니다
