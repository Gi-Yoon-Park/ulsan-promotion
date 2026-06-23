# 울산 ULSAN — 도시 홍보 웹사이트

<p align="center">
  <img src="docs/ulsan-banner.png" alt="ULSAN - 산업과 자연이 공존하는 도시" width="100%" />
</p>

<p align="center">
  <b>산업과 자연이 공존하는 동쪽의 빛, 울산광역시를 소개하는 인터랙티브 홍보 사이트</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/AI_SDK-OpenAI-412991?logo=openai" alt="AI SDK" />
</p>

---

## 소개

울산의 **관광 · 산업 · 문화/역사**를 생동감 있게 담은 종합 홍보 웹사이트입니다.
부드러운 스크롤 애니메이션, 사진 갤러리, 그리고 OpenAI 기반 AI 안내원 **"울산이"** 채팅 기능을 제공합니다.

🔗 **라이브 사이트**: [https://ubc-branding.vercel.app](https://ubc-branding.vercel.app)

## 미리보기

### 메인 화면
<img src="docs/ulsan-hero.png" alt="울산 홍보 사이트 메인 화면" width="100%" />

### 전체 페이지
<img src="docs/ulsan-full.png" alt="울산 홍보 사이트 전체 페이지" width="100%" />

### AI 안내원 "울산이" 채팅
<img src="docs/ulsan-chat.png" alt="AI 채팅 안내원 울산이" width="100%" />

## 주요 기능

| 섹션 | 설명 |
|------|------|
| **Hero** | 그라데이션 타이포그래피와 울산 핵심 통계 (산업생산 1위, 국가정원, 인구, 역사) |
| **관광** | 태화강 국가정원, 대왕암공원, 간절곶, 울산대공원 소개 |
| **산업** | 현대자동차, 현대중공업(조선), SK에너지/S-OIL(석유화학) 등 3대 주력 산업 |
| **문화/역사** | 반구대 암각화(국보), 고래문화, 울산 12경, 처용문화제 |
| **갤러리** | 카테고리 필터(자연/도시/산업/문화)가 있는 사진 갤러리 |
| **AI 채팅** | OpenAI 기반 울산 안내 챗봇 (스트리밍 응답) |

## 기술 스택

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Animation**: Framer Motion
- **AI**: Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`) + OpenAI
- **Deployment**: Vercel

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 복사해 `.env.local`을 만들고 OpenAI API 키를 입력하세요.

```bash
cp .env.example .env.local
```

```bash
# .env.local
OPENAI_API_KEY=sk-your-openai-api-key
```

> ⚠️ `.env.local`은 `.gitignore`에 의해 저장소에 커밋되지 않습니다. **API 키를 절대 커밋하지 마세요.**

### 3. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 프로젝트 구조

```
ubc-branding/
├── app/
│   ├── api/chat/route.ts      # AI 채팅 API (서버에서 OpenAI 호출)
│   ├── layout.tsx             # 루트 레이아웃 · 메타데이터
│   ├── page.tsx               # 메인 페이지 (모든 섹션 조합)
│   └── globals.css            # 디자인 시스템 · 컬러 토큰
├── components/
│   ├── ulsan-hero.tsx         # Hero 섹션
│   ├── tourism-section.tsx    # 관광 섹션
│   ├── industry-section.tsx   # 산업 섹션
│   ├── culture-section.tsx    # 문화/역사 섹션
│   ├── gallery-section.tsx    # 사진 갤러리
│   ├── chat-widget.tsx        # AI 채팅 위젯
│   └── ui/                    # shadcn/ui 컴포넌트
├── docs/                      # README용 이미지 · 스크린샷
└── .env.example              # 환경 변수 템플릿
```

## 배포

[Vercel](https://vercel.com)에 배포되어 있습니다. 배포 시 환경 변수를 등록해야 채팅이 작동합니다.

```bash
vercel env add OPENAI_API_KEY production
vercel --prod
```

## 라이선스

이 프로젝트는 울산 홍보 목적으로 제작되었습니다.
