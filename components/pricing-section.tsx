"use client"

import { useFadeIn } from "@/hooks/use-fade-in"
import { Check } from "lucide-react"

const packages = [
  {
    name: "Basic",
    description: "상세페이지 기획 구조 설계",
    features: ["상세페이지 기획 구조 설계", "소비자 언어 분석", "섹션 구조 가이드"],
    highlighted: false,
  },
  {
    name: "Pro",
    description: "기본 디자인 포함",
    features: [
      "상세페이지 기획",
      "스토리라인 설계",
      "기본 디자인 작업 포함",
      "1차 수정 포함",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    description: "고급 완성 디자인 포함",
    features: [
      "상세페이지 기획",
      "스토리라인 설계",
      "고급 완성 디자인",
      "마케팅 트래픽 퍼널 전략 설계 포함",
      "다회 수정 지원",
    ],
    highlighted: false,
  },
]

function PricingCard({ pkg, index }: { pkg: typeof packages[0]; index: number }) {
  const { ref, isVisible } = useFadeIn()

  return (
    <div
      ref={ref}
      className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-700 ease-out ${pkg.highlighted
          ? "border-primary bg-primary/5 shadow-xl shadow-primary/10"
          : "border-border bg-card hover:border-primary/20"
        } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {pkg.highlighted && (
        <span className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
          추천
        </span>
      )}

      <h3 className="text-2xl font-bold text-foreground">{pkg.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{pkg.description}</p>

      <ul className="mt-8 flex-1 space-y-4">
        {pkg.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-foreground">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span className="leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="https://forms.gle/EpYZr1ut2WvG3Pc89"
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold transition-all ${pkg.highlighted
            ? "bg-primary text-primary-foreground hover:opacity-90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
      >
        문의하기
      </a>
    </div>
  )
}

export function PricingSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()

  return (
    <section className="py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div
          ref={titleRef}
          className={`mb-16 text-center transition-all duration-700 ease-out ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            Packages
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            서비스 패키지
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((pkg, i) => (
            <PricingCard key={i} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
