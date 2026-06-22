"use client";

import { FadeIn } from "./FadeIn";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 md:px-10">
      <FadeIn>
        <div className="mx-auto flex max-w-wide flex-col items-center justify-between gap-6 md:flex-row">
          <span className="text-sm text-text-secondary">
            © {new Date().getFullYear()} ProductBase
          </span>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm text-text-secondary transition-colors hover:text-text"
            >
              Telegram
            </a>
            <a
              href="#"
              className="text-sm text-text-secondary transition-colors hover:text-text"
            >
              Контакты
            </a>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
