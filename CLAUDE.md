# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev      # 개발 서버 (localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # ESLint 실행
```

테스트 러너는 현재 구성되어 있지 않다.

## 환경 변수

`.env.example`을 복사해 `.env.local` 생성 후 Supabase 프로젝트 값을 채운다:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 아키텍처

### 라우트 구조

Next.js App Router 기반. 라우트 그룹으로 레이아웃을 분리한다:

- `(auth)/` — 로그인·회원가입 (비로그인 접근 가능, 중앙 정렬 레이아웃)
- `(main)/` — 랜딩 페이지·대시보드 (Navbar 포함 레이아웃)
- `auth/callback/` — Supabase OAuth 이메일 확인 콜백

### 인증 흐름

`src/proxy.ts`가 미들웨어 역할을 한다. 모든 요청에서 Supabase 세션을 검증하고:
- 비인증 유저가 `/dashboard` 접근 → `/login` 리다이렉트
- 인증 유저가 `/login` · `/signup` 접근 → `/dashboard` 리다이렉트

폼 제출은 Next.js Server Actions(`'use server'`)으로 처리한다. `src/app/(auth)/login/actions.ts`와 `src/app/(auth)/signup/actions.ts` 참고.

### Supabase 클라이언트 분리

- `src/lib/supabase/server.ts` — Server Component·Server Action 전용
- `src/lib/supabase/client.ts` — Client Component 전용

두 클라이언트를 혼용하지 않는다.

### 컴포넌트 패턴

- 기본은 Server Component. `'use client'`는 폼·테마 토글·유저 메뉴처럼 인터랙션이 필요한 곳에만 선언한다.
- 폼 상태는 React 19의 `useActionState`, 제출 대기는 `useFormStatus`로 처리한다.
- `cn()` (`src/lib/utils.ts`) — `clsx` + `tailwind-merge` 조합으로 조건부 클래스 합성.
- UI 컴포넌트는 ShadcnUI(Radix UI 기반, "new-york" 스타일, zinc 컬러)를 사용한다. 새 컴포넌트 추가 시 `npx shadcn@latest add <component>`.

### 스타일링

Tailwind CSS v4. `globals.css`에서 `@import "tailwindcss"` 구문을 사용하며 CSS 변수로 라이트/다크 테마를 정의한다. `next-themes`로 시스템·라이트·다크 모드를 전환한다.
