"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Option = { value: string; label: string; hint?: string; emoji: string };
type Step = {
  key: string;
  question: string;
  hint?: string;
  multi?: boolean;
  options: Option[];
  when?: (a: Answers) => boolean;
};
type Answers = Record<string, string | string[]>;

const STEPS: Step[] = [
  {
    key: "cidade",
    question: "Em qual cidade você vai rodar?",
    options: [
      { value: "sao-paulo", label: "São Paulo", hint: "Capital e região", emoji: "🏙️" },
      { value: "rio-de-janeiro", label: "Rio de Janeiro", hint: "Capital e região", emoji: "🌴" },
      { value: "belo-horizonte", label: "Belo Horizonte", hint: "Capital e região", emoji: "⛰️" },
      { value: "outra", label: "Outra cidade", hint: "Mostramos os apps que atendem o Brasil todo", emoji: "📍" },
    ],
  },
  {
    key: "veiculo",
    question: "Com o que você vai entregar?",
    options: [
      { value: "moto", label: "Moto", emoji: "🛵" },
      { value: "bike", label: "Bike", hint: "Comum ou elétrica", emoji: "🚲" },
      { value: "carro", label: "Carro", emoji: "🚗" },
    ],
  },
  {
    key: "cnh",
    question: "Qual CNH você tem?",
    hint: "Cada app pede uma categoria diferente.",
    when: (a) => a.veiculo !== "bike",
    options: [
      { value: "A", label: "Categoria A", hint: "Moto", emoji: "🅰️" },
      { value: "B", label: "Categoria B", hint: "Carro", emoji: "🅱️" },
      { value: "AB", label: "A e B", emoji: "✅" },
      { value: "nenhuma", label: "Ainda não tenho", emoji: "⏳" },
    ],
  },
  {
    key: "horas",
    question: "Quantas horas por semana você quer rodar?",
    options: [
      { value: "ate15", label: "Até 15 horas", hint: "Uns bicos no fim de semana", emoji: "🌙" },
      { value: "15a30", label: "De 15 a 30 horas", hint: "Meio período", emoji: "🕐" },
      { value: "30a45", label: "De 30 a 45 horas", hint: "Quase todo dia", emoji: "🔥" },
      { value: "45mais", label: "Mais de 45 horas", hint: "Corre de tempo integral", emoji: "🚀" },
    ],
  },
  {
    key: "usa",
    question: "Já roda em algum app?",
    hint: "Marque todos que você já usa.",
    multi: true,
    options: [
      { value: "ifood", label: "iFood", emoji: "iF" },
      { value: "99food", label: "99Food", emoji: "99" },
      { value: "keeta", label: "Keeta", emoji: "Ke" },
      { value: "rappi", label: "Rappi", emoji: "Ra" },
      { value: "lalamove", label: "Lalamove", emoji: "La" },
      { value: "loggi", label: "Loggi", emoji: "Lo" },
    ],
  },
  {
    key: "objetivo",
    question: "O que você busca com as entregas?",
    options: [
      { value: "extra", label: "Uma renda extra", emoji: "💸" },
      { value: "principal", label: "Minha renda principal", emoji: "🏠" },
      { value: "decidindo", label: "Ainda estou decidindo", emoji: "🤔" },
    ],
  },
];

export function Quiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({ usa: [] });
  const [index, setIndex] = useState(0);

  const visible = useMemo(() => STEPS.filter((s) => !s.when || s.when(answers)), [answers]);
  const step = visible[Math.min(index, visible.length - 1)];
  const progress = ((index + 1) / visible.length) * 100;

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
      const nextList = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      setAnswers({ ...answers, [step.key]: nextList });
      return;
    }
    const updated = { ...answers, [step.key]: value };
    setAnswers(updated);
    // brief delay so the selected state is visible before moving on
    window.setTimeout(() => next(updated), 160);
  }

  const selected = (value: string) => {
    const v = answers[step.key];
    return Array.isArray(v) ? v.includes(value) : v === value;
  };

  const multiCount = step.multi ? ((answers[step.key] as string[]) ?? []).length : 0;

  return (
    <div className="wrap quiz">
      <div className="quiz__progress">
        <div
          className="quiz__track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={visible.length}
          aria-valuenow={index + 1}
          aria-label="Progresso do teste"
        >
          <div className="quiz__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="quiz__count">
          {index + 1}/{visible.length}
        </span>
      </div>

      {index > 0 ? (
        <button type="button" className="quiz__back" onClick={() => setIndex(index - 1)}>
          ← Voltar
        </button>
      ) : (
        <span style={{ height: 44 }} />
      )}

      <h1 className="quiz__q" key={step.key}>
        {step.question}
      </h1>
      {step.hint && <p className="quiz__hint">{step.hint}</p>}

      <div className="options" role="group" aria-label={step.question}>
        {step.options.map((o) => (
          <button
            key={o.value}
            type="button"
            className="opt"
            aria-pressed={selected(o.value)}
            onClick={() => choose(o.value)}
          >
            <span className="opt__emoji" aria-hidden="true">
              {o.emoji}
            </span>
            <span className="opt__text">
              {o.label}
              {o.hint && <small>{o.hint}</small>}
            </span>
            {step.multi && (
              <span className="opt__box" aria-hidden="true">
                {selected(o.value) && (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0d0f12" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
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
          <button type="button" className="btn btn--block" onClick={() => next(answers)}>
            {multiCount === 0 ? "Não uso nenhum ainda" : "Continuar"} <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
