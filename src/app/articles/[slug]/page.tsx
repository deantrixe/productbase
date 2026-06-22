import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ArticleBody";
import { articles, getArticleBySlug } from "@/data/articles";
import { formatDateRu } from "@/lib/format";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Статья не найдена — ProductBase" };

  return {
    title: `${article.title} — ProductBase`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-sm font-medium tracking-tight text-text transition-opacity hover:opacity-60"
          >
            ProductBase
          </Link>
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Все статьи
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-content px-6 py-16 md:py-24">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.15em] text-text-muted">
          {article.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <h1 className="mt-6 text-balance text-3xl font-medium leading-[1.15] tracking-tightest text-text md:text-4xl md:leading-[1.1]">
          {article.title}
        </h1>

        <p className="mt-6 text-balance font-serif text-xl leading-relaxed text-text-secondary md:text-2xl">
          {article.excerpt}
        </p>

        <div className="mt-8 flex items-center gap-3 border-y border-border py-5 text-sm text-text-secondary">
          <span>{formatDateRu(article.date)}</span>
          <span className="text-text-muted">·</span>
          <span>{article.readingTime}</span>
        </div>

        <div className="mt-12">
          <ArticleBody blocks={article.blocks} />
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Вернуться к статьям
          </Link>
        </div>
      </article>
    </div>
  );
}
