"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { platforms } from "@/data/catalog.ts";
import { Arrow, Badge, Bike, Car, Card, Clock, Home, Moto, Pin, Question, Spark } from "./bits";

type Option = { value: string; label: string; hint?: string; icon: ReactNode };
type Step = {
  key: string;
  question: string;
  hint?: string;
  multi?: boolean;
  options: Option[];
  when?: (a: Answers) => boolean;
};
type Answers = Record<string, string | string[]>;

const Hours = ({ n }: { n: string }) => (
  <span style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: 18 }}>{n}</span>
);

const STEPS: Step[] = [
  {
    key: "cidade",
    question: "Onde você vai rodar?",
    options: [
      { value: "sao-paulo", label: "São Paulo", hint: "Capital e região metropolitana", icon: <Pin /> },
      { value: "rio-de-janeiro", label: "Rio de Janeiro", hint: "Capital e região metropolitana", icon: <Pin /> },
      { value: "belo-horizonte", label: "Belo Horizonte", hint: "Capital e região metropolitana", icon: <Pin /> },
      { value: "outra", label: "Outra cidade", hint: "Mostramos os apps que atendem o Brasil todo", icon: <Question /> },
    ],
  },
  {
    key: "veiculo",
    question: "Vai entregar com o quê?",
    options: [
      { value: "moto", label: "Moto", icon: <Moto /> },
      { value: "bike", label: "Bike", hint: "Comum ou elétrica", icon: <Bike /> },
      { value: "carro", label: "Carro", icon: <Car /> },
    ],
  },
  {
    key: "cnh",
    question: "Qual é a sua CNH?",
    hint: "Cada app pede uma categoria.",
    when: (a) => a.veiculo !== "bike",
    options: [
      { value: "A", label: "Categoria A", hint: "Moto", icon: <Card /> },
      { value: "B", label: "Categoria B", hint: "Carro", icon: <Card /> },
      { value: "AB", label: "A e B", icon: <Card /> },
      { value: "nenhuma", label: "Ainda não tenho", icon: <Clock /> },
    ],
  },
  {
    key: "horas",
    question: "Quantas horas por semana?",
    options: [
      { value: "ate15", label: "Até 15 horas", hint: "Uns bicos no fim de semana", icon: <Hours n="15" /> },
      { value: "15a30", label: "De 15 a 30 horas", hint: "Meio período", icon: <Hours n="30" /> },
      { value: "30a45", label: "De 30 a 45 horas", hint: "Quase todo dia", icon: <Hours n="45" /> },
      { value: "45mais", label: "Mais de 45 horas", hint: "Corre de tempo integral", icon: <Hours n="45+" /> },
    ],
  },
  {
    key: "usa",
    question: "Já roda em algum app?",
    hint: "Marque todos que você já usa.",
    multi: true,
    options: platforms.map((p) => ({ value: p.slug, label: p.name, icon: <Badge platform={p} /> })),
  },
  {
    key: "objetivo",
    question: "O que você busca?",
    options: [
      { value: "extra", label: "Uma renda extra", icon: <Spark /> },
      { value: "principal", label: "Minha renda principal", icon: <Home /> },
      { value: "decidindo", label: "Ainda estou decidindo", icon: <Question /> },
    ],
  },
];

export function Quiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({ usa: [] });
  const [index, setIndex] = useState(0);

  const visible = useMemo(() => STEPS.filter((s) => !s.when || s.when(answers)), [answers]);
  const step = visible[Math.min(index, visible.length - 1)];

  function finish(final: Answers) {
    const params = new URLSearchParams();
    for (const s of STEPS) {
      if (s.when && !s.when(final)) continue;
      const v = final[s.key];
      if (Array.isArray(v)) params.set(s.key, v.join(","));
      else if (v) params.set(s.key, v);
    }
    router.push(`/resultado?${params.toString()}`);
  }

  function next(updated: Answers) {
    const steps = STEPS.filter((s) => !s.when || s.when(updated));
    const pos = steps.findIndex((s) => s.key === step.key);
    if (pos >= steps.length - 1) finish(updated);
    else {
      setIndex(pos + 1);
      window.scrollTo({ top: 0 });
    }
  }

  function choose(value: string) {
    if (step.multi) {
      const current = (answers[step.key] as string[]) ?? [];
      const list = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      setAnswers({ ...answers, [step.key]: list });
      return;
    }
    const updated = { ...answers, [step.key]: value };
    setAnswers(updated);
    window.setTimeout(() => next(updated), 150);
  }

  const selected = (value: string) => {
    const v = answers[step.key];
    return Array.isArray(v) ? v.includes(value) : v === value;
  };
  const multiCount = step.multi ? ((answers[step.key] as string[]) ?? []).length : 0;

  return (
    <div className="wrap quiz">
      <div
        className="quiz__progress"
        style={{ ["--n" as string]: visible.length }}
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={visible.length}
        aria-valuenow={index + 1}
        aria-label="Progresso do teste"
      >
        {visible.map((s, i) => (
          <i key={s.key} className={i <= index ? "on" : ""} />
        ))}
      </div>
      <div className="quiz__meta">
        {index > 0 ? (
          <button type="button" className="quiz__back" onClick={() => setIndex(index - 1)}>
            ← Voltar
          </button>
        ) : (
          <span />
        )}
        <span className="quiz__count">
          {String(index + 1).padStart(2, "0")}/{String(visible.length).padStart(2, "0")}
        </span>
      </div>

      <h1 className="quiz__q" key={step.key}>
        {step.question}
      </h1>
      {step.hint && <p className="quiz__hint">{step.hint}</p>}

      <div className="options" role="group" aria-label={step.question}>
        {step.options.map((o) => (
          <button key={o.value} type="button" className="opt" aria-pressed={selected(o.value)} onClick={() => choose(o.value)}>
            <span className="opt__icon" aria-hidden="true" style={step.key === "usa" ? { background: "none" } : undefined}>
              {o.icon}
            </span>
            <span className="opt__text">
              {o.label}
              {o.hint && <small>{o.hint}</small>}
            </span>
            {step.multi && (
              <span className="opt__box" aria-hidden="true">
                {selected(o.value) && (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#111" strokeWidth="3.4">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </span>
            )}
          </button>
        ))}
      </div>

      {step.multi && (
        <div className="quiz__next">
          <button type="button" className="btn btn--block btn--on-dark" onClick={() => next(answers)}>
            {multiCount === 0 ? "Não uso nenhum ainda" : "Continuar"} <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
