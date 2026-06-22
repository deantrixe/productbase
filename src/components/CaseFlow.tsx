"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { freeCases } from "@/data/cases";

type Screen = "summary" | "register" | "success";

interface CaseFlowProps {
  open: boolean;
  onClose: () => void;
}

export function CaseFlow({ open, onClose }: CaseFlowProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<string[]>(
    () => freeCases.map(() => "")
  );
  const [finished, setFinished] = useState(false);
  const [screen, setScreen] = useState<Screen>("summary");

  const total = freeCases.length;
  const current = freeCases[index];
  const isLast = index === total - 1;

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const reset = () => {
    setIndex(0);
    setRevealed(false);
    setFinished(false);
    setScreen("summary");
    setAnswers(freeCases.map(() => ""));
  };

  const handleClose = () => {
    onClose();
    // даём модалке закрыться, затем сбрасываем состояние
    window.setTimeout(reset, 300);
  };

  const goNext = () => {
    if (isLast) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setRevealed(false);
    }
  };

  const goPrev = () => {
    if (index === 0) return;
    setIndex((i) => i - 1);
    setRevealed(false);
  };

  const setAnswer = (value: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-stretch justify-center bg-bg md:items-center md:bg-text/20 md:p-6 md:backdrop-blur-sm"
        >
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex h-full w-full max-w-wide flex-col bg-bg md:h-auto md:max-h-[90vh] md:border md:border-border"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5 md:px-10">
              <span className="text-sm font-medium tracking-tight text-text">
                {!finished
                  ? "Бесплатные кейсы"
                  : screen === "register"
                    ? "Регистрация"
                    : "Готово"}
              </span>
              <button
                onClick={handleClose}
                aria-label="Закрыть"
                className="text-text-secondary transition-colors hover:text-text"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-10 md:px-10 md:py-12">
              {finished ? (
                screen === "summary" ? (
                  <FinishScreen
                    onRegister={() => setScreen("register")}
                    onRestart={reset}
                    onClose={handleClose}
                  />
                ) : screen === "register" ? (
                  <RegisterScreen
                    onBack={() => setScreen("summary")}
                    onSuccess={() => setScreen("success")}
                  />
                ) : (
                  <SuccessScreen onClose={handleClose} />
                )
              ) : (
                <div className="mx-auto max-w-content">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs text-text-muted">
                      Кейс {index + 1} / {total}
                    </span>
                    <span className="text-xs uppercase tracking-[0.15em] text-text-muted">
                      {current.type}
                    </span>
                  </div>

                  <div className="mt-4 h-0.5 w-full bg-border">
                    <div
                      className="h-full bg-text transition-all duration-300"
                      style={{ width: `${((index + 1) / total) * 100}%` }}
                    />
                  </div>

                  <h3 className="mt-10 text-2xl font-medium tracking-tight text-text md:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-text-secondary">
                    {current.prompt}
                  </p>

                  <div className="mt-8">
                    <label className="text-xs uppercase tracking-[0.15em] text-text-muted">
                      Ваше решение
                    </label>
                    <textarea
                      value={answers[index]}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="Структурируйте ответ: декомпозиция, гипотезы, проверка…"
                      rows={6}
                      className="mt-3 w-full resize-y border border-border bg-bg px-4 py-3 text-sm leading-relaxed text-text placeholder:text-text-muted focus:border-text focus:outline-none"
                    />
                  </div>

                  <details
                    open={revealed}
                    className="mt-6 border-t border-border pt-6"
                  >
                    <summary
                      onClick={(e) => {
                        e.preventDefault();
                        setRevealed((v) => !v);
                      }}
                      className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-blue"
                    >
                      {revealed ? "Скрыть разбор" : "Показать разбор"}
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          revealed ? "rotate-90" : ""
                        }`}
                        strokeWidth={1.5}
                      />
                    </summary>

                    <AnimatePresence initial={false}>
                      {revealed && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-6 space-y-4"
                        >
                          {current.solution.map((para, i) => (
                            <p
                              key={i}
                              className="text-sm leading-relaxed text-text-secondary"
                            >
                              {para}
                            </p>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </details>
                </div>
              )}
            </div>

            {!finished && (
              <div className="flex items-center justify-between border-t border-border px-6 py-5 md:px-10">
                <button
                  onClick={goPrev}
                  disabled={index === 0}
                  className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  Назад
                </button>

                <button
                  onClick={goNext}
                  className="group inline-flex items-center gap-2 bg-black px-6 py-3 text-sm text-white transition-opacity hover:opacity-80"
                >
                  {isLast ? "Завершить" : "Следующий кейс"}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FinishScreen({
  onRegister,
  onRestart,
  onClose,
}: {
  onRegister: () => void;
  onRestart: () => void;
  onClose: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center border border-border">
        <Check className="h-5 w-5 text-text" strokeWidth={1.5} />
      </div>
      <h3 className="mt-8 text-2xl font-medium tracking-tight text-text md:text-3xl">
        Вы прошли все 30 бесплатных кейсов
      </h3>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
        Дальше — ещё <span className="font-mono-num text-text">170+</span> кейсов
        от топ-компаний с детальными разборами. Зарегистрируйтесь, чтобы
        продолжить.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <button
          onClick={onRegister}
          className="group inline-flex items-center gap-2 bg-black px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-80"
        >
          Открыть все кейсы
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.5}
          />
        </button>
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 border border-border px-8 py-3.5 text-sm text-text-secondary transition-colors hover:border-text hover:text-text"
        >
          Пройти заново
        </button>
      </div>

      <button
        onClick={onClose}
        className="mt-8 text-sm text-text-muted transition-colors hover:text-text"
      >
        Закрыть
      </button>
    </div>
  );
}

function RegisterScreen({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // имитация запроса к бэкенду
    window.setTimeout(() => {
      setSubmitting(false);
      onSuccess();
    }, 700);
  };

  const fieldClass =
    "mt-2 w-full border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:border-text focus:outline-none";
  const labelClass = "text-xs uppercase tracking-[0.15em] text-text-muted";

  return (
    <div className="mx-auto max-w-content py-4">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Назад
      </button>

      <h3 className="mt-8 text-2xl font-medium tracking-tight text-text md:text-3xl">
        Создайте аккаунт
      </h3>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
        Получите доступ ко всем{" "}
        <span className="font-mono-num text-text">200+</span> кейсам и
        сохраняйте прогресс. Без карты.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="reg-name" className={labelClass}>
            Имя
          </label>
          <input
            id="reg-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="reg-email" className={labelClass}>
            Email
          </label>
          <input
            id="reg-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="reg-password" className={labelClass}>
            Пароль
          </label>
          <input
            id="reg-password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Минимум 6 символов"
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 bg-black px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {submitting ? "Создаём аккаунт…" : "Зарегистрироваться"}
          {!submitting && (
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          )}
        </button>

        <p className="text-center text-xs leading-relaxed text-text-muted">
          Нажимая «Зарегистрироваться», вы соглашаетесь с условиями
          использования и политикой конфиденциальности.
        </p>
      </form>
    </div>
  );
}

function SuccessScreen({ onClose }: { onClose: () => void }) {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center bg-black">
        <Check className="h-5 w-5 text-white" strokeWidth={1.5} />
      </div>
      <h3 className="mt-8 text-2xl font-medium tracking-tight text-text md:text-3xl">
        Аккаунт создан
      </h3>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
        Доступ к полной базе кейсов открыт. Мы отправили письмо для
        подтверждения почты.
      </p>

      <button
        onClick={onClose}
        className="group mt-10 inline-flex items-center gap-2 bg-black px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-80"
      >
        Перейти к кейсам
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      </button>
    </div>
  );
}
