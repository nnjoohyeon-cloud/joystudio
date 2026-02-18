"use client"

import { useFadeIn } from "@/hooks/use-fade-in"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  const { ref, isVisible } = useFadeIn()

  return (
    <section id="contact" className="py-32 px-6">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl text-center transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
          펀딩은 디자인이 아니라
          <br />
          <span className="text-accent">구조</span>입니다.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          매출을 설계하고 싶다면, 지금 이야기해보세요.
        </p>

        <div className="mt-10">
          <a
            href="https://forms.gle/EpYZr1ut2WvG3Pc89"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-all hover:opacity-90 hover:gap-3"
          >
            무료 상담 신청하기
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
