"use client"

import { useFadeIn } from "@/hooks/use-fade-in"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  const { ref, isVisible } = useFadeIn(0.1)

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-24 px-6">
      {/* Subtle background decorative element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-4xl text-center transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <p className="mb-6 text-sm font-semibold tracking-widest uppercase text-primary">
          Wadiz PD 출신 기획자
        </p>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
          매출을 만드는 상세페이지와 함께,
          <br />
          <span className="text-accent">마케팅 트래픽 퍼널</span>을 설계합니다.
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          와디즈 480+ 프로젝트 경험으로 증명된 전환 설계.
          <br className="hidden sm:block" />
          기획부터 상세페이지, 마케팅 트래픽 퍼널까지 연결합니다.
        </p>

        <div className="mt-10">
          <a
            href="https://forms.gle/EpYZr1ut2WvG3Pc89"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-all hover:opacity-90 hover:gap-3"
          >
            상담 문의하기
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
