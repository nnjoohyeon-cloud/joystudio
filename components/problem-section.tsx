"use client"

import { useFadeIn } from "@/hooks/use-fade-in"

export function ProblemSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()
  const { ref: contentRef, isVisible: contentVisible } = useFadeIn()

  return (
    <section className="py-28 px-6 bg-card">
      <div className="mx-auto max-w-3xl">
        <div
          ref={titleRef}
          className={`transition-all duration-700 ease-out ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            왜 내 제품/콘텐츠는
            <br />
            <span className="text-accent">매출이 나지 않을까?</span>
          </h2>
        </div>

        <div
          ref={contentRef}
          className={`mt-12 space-y-6 transition-all duration-700 delay-200 ease-out ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-3 text-lg leading-relaxed text-muted-foreground">
            <p>상세페이지는 잘 만들었습니다.</p>
            <p>디자인도 충분히 괜찮습니다.</p>
            <p className="font-semibold text-foreground">그런데 매출은 기대만큼 나오지 않습니다.</p>
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p className="font-medium text-foreground">그 이유는 단순합니다.</p>
            <p>
              잘 만든 상세페이지는 기본입니다.
              <br />
              그 다음, <span className="font-semibold text-primary">트래픽 퍼널까지 설계</span>할 수 있어야 합니다.
            </p>
            <p className="text-base pt-2 border-l-2 border-primary pl-4">
              전환은 &apos;디자인&apos;이 아니라
              <br />
              고객의 흐름을 설계하는 <span className="font-semibold text-foreground">구조</span>에서 나옵니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
