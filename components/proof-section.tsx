"use client"

import { useFadeIn } from "@/hooks/use-fade-in"

const stats = [
  { value: "480+", label: "프로젝트 진행" },
  { value: "190억+", label: "누적 GMV" },
  { value: "다수", label: "전환율 개선 사례" },
]

export function ProofSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()
  const { ref: statsRef, isVisible: statsVisible } = useFadeIn()

  return (
    <section id="proof" className="py-28 px-6 bg-foreground">
      <div className="mx-auto max-w-5xl text-center">
        <div
          ref={titleRef}
          className={`mb-16 transition-all duration-700 ease-out ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            Track Record
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-card sm:text-4xl">
            성과로 증명합니다.
          </h2>
        </div>

        <div
          ref={statsRef}
          className={`grid gap-8 sm:grid-cols-3 mb-16 transition-all duration-700 delay-200 ease-out ${
            statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-5xl font-extrabold text-accent sm:text-6xl" style={{ color: '#60A5FA' }}>
                {stat.value}
              </span>
              <span className="mt-3 text-base font-medium text-card/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className={`transition-all duration-700 delay-400 ease-out ${
          statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <p className="text-lg leading-relaxed text-card/70">
            단순 제작자가 아닌
            <br />
            <span className="font-bold text-card">매출을 만든 경험이 있는 기획자</span>입니다.
          </p>
        </div>
      </div>
    </section>
  )
}
