"use client"

import { useFadeIn } from "@/hooks/use-fade-in"

const steps = [
  {
    step: "01",
    title: "전략 미팅",
    items: ["타겟 분석", "시장 포지셔닝 점검"],
  },
  {
    step: "02",
    title: "언어 구조 설계",
    items: ["소비자 언어 정리", "핵심 메시지 도출"],
  },
  {
    step: "03",
    title: "상세페이지 스토리 설계",
    items: ["전환 흐름 설계", "섹션 구조화"],
  },
  {
    step: "04",
    title: "퍼널 연결 설계",
    items: ["광고/유입 구조 제안", "CRM 확장 전략 제안"],
  },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, isVisible } = useFadeIn()

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex flex-col h-full">
        <span className="text-6xl font-extrabold text-primary/10 leading-none mb-4">
          {step.step}
        </span>
        <h3 className="text-xl font-bold text-foreground mb-4">{step.title}</h3>
        <ul className="space-y-2">
          {step.items.map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-primary shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Connecting line */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 w-px h-2/3 bg-border" />
      )}
    </div>
  )
}

export function ProcessSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()

  return (
    <section id="process" className="py-28 px-6 bg-card">
      <div className="mx-auto max-w-6xl">
        <div
          ref={titleRef}
          className={`mb-16 transition-all duration-700 ease-out ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            Work Process
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            작업 프로세스
          </h2>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
