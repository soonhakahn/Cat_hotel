---
version: alpha
name: 다래 호텔
description: "회색 고양이 다래의 실제 사진을 포스터처럼 오려 선명한 색 세트 위에 올린 부티크 호텔."
colors:
  primary: "#B52B14"
  on-primary: "#FFFFFF"
  primary-hover: "#8F200D"
  secondary: "#1F6A78"
  on-secondary: "#FFFFFF"
  tertiary: "#FFCB4A"
  neutral: "#F1F1F5"
  surface: "#FFFFFF"
  surface-muted: "#DCDDE6"
  on-surface: "#1D1A20"
  on-surface-muted: "#56525C"
  outline: "#7C7786"
  outline-soft: "#CFCCD6"
  focus: "#1D1A20"
  error: "#A3261F"
  on-error: "#FFFFFF"
  poster-red: "#CF3218"
  rug-pink: "#EDB1BF"
  night: "#191621"
typography:
  headline-display:
    fontFamily: Gasoek One
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-display-mobile:
    fontFamily: Gasoek One
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Gasoek One
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Gasoek One
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.1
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
  md: 10px
  lg: 14px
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
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 800ms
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
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  button-on-dark:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 0 24px
    height: "{spacing.tap-target}"
  hero-title:
    backgroundColor: "{colors.poster-red}"
    textColor: "{colors.tertiary}"
    typography: "{typography.headline-display}"
  example-price-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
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

# 다래 호텔

## Overview

다래 사진을 오려 강한 색의 무대 위에 올린 부티크 호텔 포스터가 기준 장면입니다. 다래와 담요는 실제 사진이고, 벽·러그·캣타워·데크는 평면 그림입니다. 따뜻한 원목 느낌은 바탕 전체가 아니라 캣타워와 데크 같은 소품으로 남깁니다.

## Colors

- **Primary (#B52B14):** 짙은 체크 빨강. 밝은 바탕의 주 버튼, 객실 등급 표시.
- **Secondary (#1F6A78):** 체크 청록. 보조 버튼과 데크 구역 바탕.
- **Tertiary (#FFCB4A):** 체크 겨자. 큰 제목과 어두운 바탕의 주 버튼. 밝은 바탕 위 글자로는 쓰지 않습니다.
- **Neutral (#F1F1F5):** 담요 회보라를 아주 옅게 푼 색. 페이지 배경.
- **Focus (#1D1A20):** 키보드 포커스 링 전용. 두께 3px, 간격 2px.
- **Outline (#7C7786) / Outline soft (#CFCCD6):** 앞의 것은 입력칸·버튼 테두리, 뒤의 것은 장식용 구분선. 입력칸에 `outline-soft`를 쓰면 대비가 모자랍니다.

색은 다래 집에 있는 물건에서 가져왔습니다. 마름모 러그의 빨강·청록·겨자·분홍, 담요의 회보라, 침대 프레임의 검정입니다. 첫 화면 벽에는 더 밝은 `poster-red`를 쓰고 그 위에는 큰 제목만 올립니다. 털색은 색을 덧입히지 않고 어두운 사진의 밝기만 올립니다.

세 배경(`neutral`, `surface`, `surface-muted`) 가운데 가장 불리한 조합으로 계산한 대비입니다.

| 용도 | 대비 | WCAG AA 기준 |
|---|---|---|
| 본문 | 12.71:1 | 4.5:1 |
| 보조 글자 | 5.63:1 | 4.5:1 |
| 주 버튼 글자 | 6.32:1 | 4.5:1 |
| 보조 버튼 글자 | 6.19:1 | 4.5:1 |
| 강조색 글자 | 4.67:1 | 4.5:1 |
| 오류 글자 | 5.44:1 | 4.5:1 |
| 입력칸·버튼 테두리 | 3.20:1 | 3:1 |
| 포커스 링 | 12.71:1 | 3:1 |

## Typography

제목은 Gasoek One 한 굵기이며 `font-synthesis: none`을 지정합니다. 첫 화면의 '다래' 두 글자는 화면 폭의 약 41%까지 키워 고양이 뒤에 놓습니다. 본문은 Noto Sans KR입니다.

- 화면 폭 640px 이하에서는 `headline-display` 대신 `headline-display-mobile`을 씁니다.
- 한국어 줄바꿈은 `word-break: keep-all; overflow-wrap: anywhere;`로 지정합니다.
- 가격은 `font-variant-numeric: tabular-nums`로 자릿수를 맞춥니다.

## Layout

첫 화면은 벽, 제목, 고양이 세 겹입니다. 귀가 제목 아랫부분만 가리게 해 두 글자가 읽히게 합니다. 객실은 넓은 장면과 설명을 약 7:4로 놓고 좌우를 번갈아 바꿉니다. 모바일에서는 장면이 위로 갑니다.

간격은 8px 단위이고 4px은 미세 조정에만 씁니다. 객실 카드는 1024px 이상 3칸, 640px 이상 2칸, 그 아래 1칸입니다. 누르는 요소는 모두 높이 48px 이상입니다.

## Elevation & Depth

카드에는 그림자를 쓰지 않습니다. 오려 낸 다래에게만 바닥 그림자를 주어 그림 위에 실제로 누운 것처럼 보이게 합니다.

```css
--shadow-card: none;
--shadow-raised: 0 14px 10px rgba(20,10,20,.42);
```

## Shapes

6px과 10px만 씁니다. 큰 곡선은 창과 러그 같은 그림 안에만 둡니다.

## Motion & Micro-interaction

첫 화면에서 제목 두 글자가 한 번 올라옵니다. 이후에는 벽의 햇빛(24초)과 풀의 물결(7초)만 천천히 움직입니다. 다래 사진은 늘이거나 흔들지 않습니다.

`hotel-switch`는 일곱 곳이 같은 값을 써서 탭 전환 속도가 일정합니다. `prefers-reduced-motion`이거나 '움직임 끄기'가 켜져 있으면 입자, 반복 움직임을 멈추고 탭은 즉시 바뀝니다. `transform`과 `opacity`만 움직입니다.

## Voice & Content Strategy

- **말투:** 짧고 천연덕스럽게 씁니다. 다래에게 대사를 붙이지 않습니다.
- **가격:** 금액 바로 옆에 항상 "예시 가격"을 붙입니다. 예: `예시 가격 55,000원 / 1박`
- **버튼:** "객실 보기", "숙박비 계산하기"처럼 결과를 말하는 동사구를 씁니다.
- **용어:** 고양이 수는 "1묘, 2묘", 보호자는 "보호자"로 통일합니다.

## Components

- **호텔 탭:** 선택 상태를 색과 함께 밑줄 또는 체크 표시로도 보여줍니다.
- **객실 카드:** 이름, 한 줄 설명, 포함 서비스, 예시 가격 순서입니다. 카드 전체가 아니라 버튼이 링크입니다.
- **소리·움직임 토글:** 글자 라벨을 항상 보여줍니다. 소리의 처음 상태는 꺼짐입니다.
- **입력칸:** 테두리는 `outline`, 오류는 `error` 색과 문장을 함께 씁니다.

## Do's and Don'ts

- Do: 사진과 그림을 섞었다는 사실을 페이지 아래에 적습니다
- Do: 사진마다 장면을 설명하는 대체 텍스트를 씁니다
- Don't: 다래 사진을 공개 저장소·외부 이미지 서버·미리보기(OG) 이미지에 올리지 않습니다
- Don't: 책 표지나 서류처럼 집 안 정보가 보이는 배경을 그대로 쓰지 않습니다
