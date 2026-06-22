"use client";

import { FadeIn } from "./FadeIn";

const stats = [
  { value: "200+", label: "реальных кейсов" },
  { value: "30", label: "кейсов бесплатно" },
  { value: "8", label: "типов задач" },
];

export function Stats() {
  return (
    <section className="bg-bg-soft px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-wide">
        <FadeIn>
          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="flex flex-col items-center px-8 py-10 text-center md:py-0">
                  <span className="font-mono-num text-5xl font-light tracking-tight text-text md:text-6xl">
                    {stat.value}
                  </span>
                  <span className="mt-3 text-sm text-text-secondary">
                    {stat.label}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
