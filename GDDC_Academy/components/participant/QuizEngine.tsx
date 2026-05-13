"use client";
// PRD 81 §5 — Quiz-Engine für single/multi/free/cloze.
// Submit via lib/academy.submitTest → Edge `public_test_submit` in LINK.
import { useState, useTransition } from "react";

export interface Question {
  id: string;
  kind: "single" | "multi" | "free" | "cloze";
  prompt_md: string;
  points: number;
  answers: Array<{ id: string; text: string }>;
}

interface Props {
  enrollmentId: string;
  slideId: string;
  questions: Question[];
  onSubmit: (formData: FormData) => Promise<{ ok: boolean; passed?: boolean; score?: number; error?: string }>;
}

export function QuizEngine({ questions, onSubmit }: Props) {
  const [state, setState] = useState<{ status: "idle" | "submitting" | "done"; passed?: boolean; score?: number; error?: string }>({ status: "idle" });
  const [, startTransition] = useTransition();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setState({ status: "submitting" });
        startTransition(async () => {
          const result = await onSubmit(fd);
          setState({ status: "done", ...result });
        });
      }}
      className="space-y-6"
    >
      {questions.map((q, i) => (
        <fieldset key={q.id} className="rounded-xl border border-line p-5">
          <legend className="px-2 text-sm font-medium">
            {i + 1}. {q.prompt_md}
          </legend>
          <div className="mt-3 space-y-2 text-sm">
            {q.kind === "free" ? (
              <textarea
                name={`q:${q.id}`}
                rows={3}
                className="w-full rounded border border-line px-3 py-2"
                required
              />
            ) : (
              q.answers.map((a) => (
                <label key={a.id} className="flex items-center gap-3">
                  <input
                    type={q.kind === "single" ? "radio" : "checkbox"}
                    name={`q:${q.id}`}
                    value={a.id}
                    required={q.kind === "single"}
                  />
                  {a.text}
                </label>
              ))
            )}
          </div>
        </fieldset>
      ))}

      {state.status === "done" ? (
        <div
          className={`rounded p-4 text-sm ${
            state.passed ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
          }`}
        >
          {state.passed
            ? `Bestanden mit ${state.score ?? 0}%.`
            : state.error
              ? `Fehler: ${state.error}`
              : `Nicht bestanden (${state.score ?? 0}%). Wiederholung in 24h möglich.`}
        </div>
      ) : (
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="rounded bg-ink px-5 py-3 font-semibold text-bg hover:bg-accent hover:text-ink disabled:opacity-50"
        >
          {state.status === "submitting" ? "Wird gewertet…" : "Test abgeben"}
        </button>
      )}
    </form>
  );
}
