import { ArrowRight, Bell, Component, FolderGit2, Moon, Palette, Smartphone, Zap } from "lucide-react"

import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShowcaseSection } from "@/components/sections/showcase"

const features = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    description:
      "서버 컴포넌트, 스트리밍, 중첩 레이아웃을 지원하는 최신 Next.js로 최고의 성능을 제공합니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description:
      "CSS-first 설정 방식과 oklch 색상 시스템으로 현대적이고 일관된 스타일링을 구현합니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description:
      "next-themes 기반 시스템 테마 자동 감지 및 수동 전환. 우측 상단 토글로 바로 체험해보세요.",
  },
  {
    icon: Component,
    title: "shadcn/ui 컴포넌트",
    description:
      "radix-ui 기반 접근성 우선 컴포넌트 22종. 필요한 것만 복사해 사용하는 방식입니다.",
  },
  {
    icon: Bell,
    title: "폼 & 검증",
    description:
      "react-hook-form + zod 조합으로 타입 안전한 폼 구성과 실시간 에러 메시지를 제공합니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description:
      "모바일-퍼스트 디자인. Sheet 기반 모바일 네비게이션으로 모든 디바이스에서 최적의 경험을 제공합니다.",
  },
] as const

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 히어로 섹션 */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background to-muted/40" />
        <div
          aria-hidden="true"
          className="absolute -top-40 right-0 -z-10 size-96 rounded-full bg-primary/5 blur-3xl"
        />
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <Badge variant="secondary">Next.js v16</Badge>
            <Badge variant="secondary">TypeScript</Badge>
            <Badge variant="secondary">Tailwind v4</Badge>
            <Badge variant="secondary">shadcn/ui</Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            모던 웹{" "}
            <span className="text-primary">스타터킷</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            {SITE_CONFIG.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <a href="#showcase">
                컴포넌트 보기
                <ArrowRight className="ml-2 size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                <FolderGit2 className="mr-2 size-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 기능 섹션 */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-3">포함된 기능</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              바로 시작할 수 있는 모든 것을 갖췄습니다. 빠진 것은 추가하고, 필요 없는 것은 제거하세요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">{description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 쇼케이스 섹션 */}
      <ShowcaseSection />
    </div>
  )
}
