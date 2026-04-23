import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-screen-xl px-4">
      <section className="flex flex-col items-center justify-center gap-6 py-24 text-center">
        <Badge variant="secondary" className="text-sm">
          Next.js + Supabase + ShadcnUI
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          모던 웹 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Next.js 14 App Router, TailwindCSS, ShadcnUI, Supabase 인증을 포함한
          production-ready 스타터 템플릿입니다.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Button size="lg" asChild>
            <Link href="/signup">시작하기</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">로그인</Link>
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

const features = [
  {
    title: 'Next.js 14 App Router',
    description: '서버 컴포넌트, 스트리밍, 중첩 레이아웃을 활용한 최신 아키텍처',
  },
  {
    title: 'Supabase 인증',
    description: '이메일/비밀번호 회원가입·로그인, Server Actions 기반 보안 처리',
  },
  {
    title: 'ShadcnUI 컴포넌트',
    description: 'Radix UI 기반의 접근성 높은 컴포넌트 라이브러리',
  },
  {
    title: '다크모드 지원',
    description: 'next-themes를 활용한 시스템/라이트/다크 테마 자동 전환',
  },
  {
    title: '보호된 라우트',
    description: '미들웨어 기반 인증 검사로 비인증 사용자 자동 리다이렉트',
  },
  {
    title: 'TypeScript 완전 지원',
    description: 'strict 모드 TypeScript로 타입 안전한 개발 환경 제공',
  },
]
