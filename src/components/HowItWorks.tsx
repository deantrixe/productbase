"use client";

import { BookOpen, Lightbulb, Target } from "lucide-react";
import { FadeIn } from "./FadeIn";

const steps = [
  {
    icon: BookOpen,
    number: "01",
    title: "Выберите кейс",
    description:
      "Задачи из реальных продуктовых интервью — метрики, growth, стратегия, UX.",
  },
  {
    icon: Target,
    number: "02",
    title: "Решите задачу",
    description:
      "Структурируйте ответ, опираясь на фреймворки. Записывайте ход мыслей.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Получите разбор",
    description:
      "Сравните с эталонным решением. Поймите, где усилить аргументацию.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-wide">
        <FadeIn>
          <div className="mx-auto max-w-content text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
              Процесс
            </p>
            <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-text md:text-4xl">
              Три шага к&nbsp;уверенности на&nbsp;собеседовании
            </h2>
          </div>
        </FadeIn>

        <div className="mt-20 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div className="flex flex-col bg-bg p-10 md:p-12">
                <div className="flex items-center justify-between">
                  <step.icon
                    className="h-5 w-5 text-text-secondary"
                    strokeWidth={1.5}
                  />
                  <span className="font-mono-num text-xs text-text-muted">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-10 text-lg font-medium text-text">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
