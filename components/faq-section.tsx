"use client"

import { useFadeIn } from "@/hooks/use-fade-in"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "어떤 업종이 가능한가요?",
    answer: "모든 업종 가능합니다. 식품, 뷰티, 테크, 라이프스타일 등 다양한 카테고리의 프로젝트를 진행해왔습니다.",
  },
  {
    question: "제작 기간은 얼마나 걸리나요?",
    answer: "제작 기간은 최소 Basic 1주, Pro 2주, Premium 1달 소요됩니다.",
  },
  {
    question: "수정은 몇 회 가능한가요?",
    answer: "수정은 Basic 1회, Pro 2회, Premium 4회 가능합니다.",
  },
  {
    question: "퍼널 설계만 따로 의뢰할 수 있나요?",
    answer: "네 가능합니다. 문의하기로 연락주세요.",
  },
]

export function FaqSection() {
  const { ref: titleRef, isVisible: titleVisible } = useFadeIn()
  const { ref: contentRef, isVisible: contentVisible } = useFadeIn()

  return (
    <section className="py-28 px-6 bg-card">
      <div className="mx-auto max-w-3xl">
        <div
          ref={titleRef}
          className={`mb-12 transition-all duration-700 ease-out ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            FAQ
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            자주 묻는 질문
          </h2>
        </div>

        <div
          ref={contentRef}
          className={`transition-all duration-700 delay-200 ease-out ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
