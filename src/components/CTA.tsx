"use client";

import { ArrowRight } from "lucide-react";
import { useCaseFlow } from "./CaseFlowProvider";
import { FadeIn } from "./FadeIn";

export function CTA() {
  const { openFlow } = useCaseFlow();

  return (
    <section id="cta" className="bg-bg-soft px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-content text-center">
        <FadeIn>
          <h2 className="text-balance text-3xl font-medium tracking-tight text-text md:text-4xl">
            Начните готовиться сегодня
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-text-secondary">
            Первые кейсы — бесплатно. Без карты, без подписки.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <button
            onClick={openFlow}
            className="group mt-10 inline-flex items-center gap-2 bg-black px-10 py-4 text-sm text-white transition-opacity hover:opacity-80"
          >
            Попробовать бесплатно
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="mt-8 font-mono-num text-xs text-text-muted">
            productbase.ru
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
