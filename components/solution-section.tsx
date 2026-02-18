"use client"

import { useFadeIn } from "@/hooks/use-fade-in"
import { MessageSquareText, Layers, TrendingUp } from "lucide-react"

const solutions = [
  {
    icon: MessageSquareText,
    number: "01",
    title: "소비자 언어 설계",
    items: [
      "판매자 문장이 아닌 소비자 언어 기반 구조 설계",
      "문제 → 공감 → 해결 → 확신 → 행동 유도 흐름 설계",
    ],
  },
  {
    icon: Layers,
    number: "02",
    title: "와디즈 구조 기반 기획",
    items: [
      "펀딩 특유의 신뢰 흐름 반영",
      "리워드 전략과 스토리라인 연결",
    ],
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "마케팅 트래픽 퍼널 설계",
    items: [
      "유입 이전 단계부터 설계",
      "유입 → 관심 → 신뢰 → 전환 구조화",
      "광고/콘텐츠/CRM 확장 가능 구조",
    ],
  },
]

function SolutionCard({ solution, index }: { solution: typeof solutions[0]; index: number }) {
  const { ref, isVisible } = useFadeIn()
  const Icon = solution.icon

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl border border-border bg-card p-8 transition-all duration-700 ease-out hover:border-primary/30 hover:shadow-lg ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            {solution.number}
          </span>
          <h3 className="text-xl font-bold text-foreground mt-1">{solution.title}</h3>
        </div>
      </div>

      <ul className="space-y-3">
        {solution.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SolutionSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()

  return (
    <section id="services" className="py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div
          ref={titleRef}
          className={`mb-16 transition-all duration-700 ease-out ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            Our Approach
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Joy Studio는 이렇게 설계합니다.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map((solution, i) => (
            <SolutionCard key={i} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
