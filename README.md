# 책 소개 웹 페이지

Next.js로 만든 인터랙티브한 책 소개 웹 페이지입니다. "상자 밖에 있는 사람" (아빙거 연구소 저)을 예시로 10개의 챕터를 소개합니다.

## 주요 기능

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 디바이스에서 최적화된 UI
- **키보드 네비게이션**:
  - `←` 이전 챕터로 이동
  - `→` 다음 챕터로 이동
  - `ESC` 메인 페이지(목차)로 돌아가기
- **스크롤 진행률 표시**: 챕터를 읽는 동안 진행률을 시각적으로 표시
- **부드러운 애니메이션**: 페이지 전환과 호버 효과
- **핵심 요점 정리**: 각 챕터의 주요 내용을 요약

## 기술 스택

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **ESLint**

## 시작하기

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm run start
```

## 프로젝트 구조

```
book-intro/
├── app/
│   ├── chapter/
│   │   └── [id]/
│   │       └── page.tsx      # 챕터 상세 페이지 (동적 라우트)
│   ├── page.tsx               # 메인 페이지 (책 소개 및 목차)
│   ├── layout.tsx             # 루트 레이아웃
│   └── globals.css            # 글로벌 스타일
├── lib/
│   └── bookData.ts            # 책 데이터 (챕터 정보)
├── hooks/
│   └── useKeyboardNavigation.ts  # 키보드 네비게이션 커스텀 훅
└── public/                    # 정적 파일
```

## 책 데이터 커스터마이징

`lib/bookData.ts` 파일에서 책 정보와 챕터 내용을 수정할 수 있습니다:

```typescript
export const bookData: Book = {
  title: "책 제목",
  author: "저자",
  description: "책 설명",
  chapters: [
    {
      id: 1,
      title: "제1장",
      subtitle: "부제목",
      content: "내용...",
      keyTakeaways: ["요점1", "요점2"]
    },
    // ...
  ]
};
```

## 참고

이 프로젝트는 [introduce_outside_the_box](https://github.com/jiha-j/introduce_outside_the_box) 레포지토리를 참고하여 Next.js로 재구현되었습니다.

## 라이선스

MIT
