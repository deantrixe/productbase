"use client";

import { ArrowRight } from "lucide-react";
import { useCaseFlow } from "./CaseFlowProvider";
import { FadeIn } from "./FadeIn";

export function Hero() {
  const { openFlow } = useCaseFlow();

  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-32 md:px-10">
      <div className="mx-auto max-w-content text-center">
        <FadeIn>
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-text-muted">
            Кейс-аналитика
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-tightest text-text md:text-6xl md:leading-[1.05]">
            Готовьтесь к&nbsp;продуктовым собеседованиям через реальные кейсы
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-8 max-w-md text-balance text-base leading-relaxed text-text-secondary md:text-lg">
            База из{" "}
            <span className="font-mono-num text-text">200+</span> кейсов от
            топ-компаний. Решайте задачи, получайте разборы, проходите
            собеседования.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={openFlow}
              className="group inline-flex items-center gap-2 bg-black px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-80"
            >
              Начать бесплатно
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </button>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 border border-border px-8 py-3.5 text-sm text-text-secondary transition-colors hover:border-text hover:text-text"
            >
              Как это работает
            </a>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.5} className="mt-24 w-full max-w-wide">
        <div className="h-px bg-border" />
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 py-8">
          {["Яндекс", "Avito", "Ozon", "VK", "Сбер"].map((company) => (
            <span
              key={company}
              className="text-xs uppercase tracking-[0.15em] text-text-muted"
            >
              {company}
            </span>
          ))}
        </div>
        <div className="h-px bg-border" />
      </FadeIn>
    </section>
  );
}
