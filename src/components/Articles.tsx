"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { articles } from "@/data/articles";
import { formatDateRu } from "@/lib/format";
import { FadeIn } from "./FadeIn";

export function Articles() {
  return (
    <section
      id="articles"
      className="border-t border-border px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-wide">
        <FadeIn>
          <div className="mx-auto max-w-content text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
              Статьи
            </p>
            <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-text md:text-4xl">
              Авторские разборы продуктов
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-text-secondary">
              Глубокие лонгриды о бизнес-моделях, метриках и приёмах роста на
              примере реальных продуктов.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 divide-y divide-border border-y border-border">
          {articles.map((article, i) => (
            <FadeIn key={article.slug} delay={i * 0.08}>
              <Link
                href={`/articles/${article.slug}`}
                className="group block py-10 transition-colors md:py-12"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.15em] text-text-muted">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <h3 className="mt-4 text-balance text-xl font-medium tracking-tight text-text transition-opacity group-hover:opacity-60 md:text-2xl">
                  {article.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex items-center gap-3 text-xs text-text-muted">
                  <span>{formatDateRu(article.date)}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 text-text-secondary transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
