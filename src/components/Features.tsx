"use client";

import { FadeIn } from "./FadeIn";

const features = [
  {
    title: "Реальные кейсы",
    description:
      "Задачи, которые задают на интервью в Яндексе, Avito, Ozon и других топ-компаниях.",
  },
  {
    title: "Детальные разборы",
    description:
      "Эталонные решения с пояснениями — что оценивает интервьюер и как структурировать ответ.",
  },
  {
    title: "Практика по типам",
    description:
      "Метрики, growth, стратегия, UX — отрабатывайте каждый формат отдельно.",
  },
  {
    title: "Отслеживание прогресса",
    description:
      "Видите, какие темы закрыты, а где ещё нужна практика перед собеседованием.",
  },
];

export function Features() {
  return (
    <section id="cases" className="border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-wide">
        <FadeIn>
          <div className="mx-auto max-w-content text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
              Возможности
            </p>
            <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-text md:text-4xl">
              Всё для подготовки к&nbsp;продуктовому интервью
            </h2>
          </div>
        </FadeIn>

        <div className="mt-20 divide-y divide-border">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.08}>
              <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-2 md:gap-16 md:py-12">
                <h3 className="text-lg font-medium text-text">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
