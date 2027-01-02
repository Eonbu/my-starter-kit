import { Blocks, Moon, ShieldCheck, Zap } from "lucide-react"
import Link from "next/link"

import { Container } from "@/components/common/container"
import { FeatureCard } from "@/components/common/feature-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

const features = [
  {
    icon: Zap,
    title: "Next.js 16",
    description: "App Router와 Cache Components를 바로 사용합니다.",
  },
  {
    icon: Blocks,
    title: "shadcn/ui",
    description: "필요한 컴포넌트와 레이아웃이 준비되어 있습니다.",
  },
  {
    icon: ShieldCheck,
    title: "타입 안전한 폼",
    description: "react-hook-form과 zod로 검증 규칙을 공유합니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "라이트, 다크, 시스템 테마를 지원합니다.",
  },
]

export default function HomePage() {
  return (
    <Container className="space-y-16 py-16 sm:py-24">
      <section className="flex flex-col items-center gap-6 text-center">
        <Badge variant="secondary">웹 스타터킷</Badge>
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight break-keep sm:text-4xl">
          설정은 건너뛰고 바로 개발을 시작하세요
        </h1>
        <p className="max-w-xl text-sm break-keep text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            대시보드 보기
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/components" />}
          >
            컴포넌트 보기
          </Button>
        </div>
      </section>
      <section
        aria-label="주요 기능"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>
    </Container>
  )
}
