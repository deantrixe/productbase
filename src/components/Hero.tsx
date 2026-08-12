"use client";

import { ArrowRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-32 md:px-10">
      <div className="mx-auto max-w-content text-center">
        <FadeIn>
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-text-muted">
            Медиа о продукте
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-tightest text-text md:text-6xl md:leading-[1.05]">
            Разбираем продукты, метрики и&nbsp;решения, которые двигают бизнес
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-8 max-w-md text-balance text-base leading-relaxed text-text-secondary md:text-lg">
            Авторские статьи о&nbsp;бизнес-моделях, юнит-экономике и&nbsp;приёмах
            роста — на&nbsp;примере реальных продуктов.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#articles"
              className="group inline-flex items-center gap-2 bg-black px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-80"
            >
              Читать статьи
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
