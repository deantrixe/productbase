"use client";

import { ArrowRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-sm">
      <FadeIn>
        <div className="mx-auto flex max-w-wide items-center justify-between px-6 py-5 md:px-10">
          <a href="#" className="text-sm font-medium tracking-tight text-text">
            ProductBase
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#articles"
              className="text-sm text-text-secondary transition-colors hover:text-text"
            >
              Статьи
            </a>
          </nav>

          <a
            href="#articles"
            className="group inline-flex items-center gap-2 bg-black px-5 py-2.5 text-sm text-white transition-opacity hover:opacity-80"
          >
            Читать
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </FadeIn>
      <div className="h-px bg-border" />
    </header>
  );
}
