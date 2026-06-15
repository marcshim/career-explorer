"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import questionsData from "@/questions.json";
import type { Question, UserAnswers } from "@/lib/types";
import { answersToQuery } from "@/lib/url-state";

const questions = questionsData as Question[];

function getProgressMessage(answeredCount: number, total: number): string {
  if (answeredCount === 0) return "첫 장면부터 천천히 골라보세요";
  if (answeredCount >= total) return "탐험이 끝났어요. 이제 결과를 볼 차례예요";
  if (answeredCount >= total - 2) return "거의 다 왔어요";
  if (answeredCount >= Math.ceil(total / 2)) return "이제 절반 왔어요";
  return "한 장면씩 따라가며 나와 가까운 선택을 골라보세요";
}

export default function QuizPage() {
  const [answers, setAnswers] = useState<UserAnswers>({});
  const router = useRouter();

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id]).length,
    [answers],
  );
  const total = questions.length;
  const allDone = answeredCount === total;

  function select(qId: string, optId: string) {
    setAnswers((prev) => ({ ...prev, [qId]: optId }));
  }

  function submit() {
    if (!allDone) return;
    router.push(`/result?${answersToQuery(answers)}`);
  }

  return (
    <main className="flex flex-col gap-8 py-2">
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-neutral-600">
          <span aria-hidden="true">🧭</span>
          <span>
            탐험 {answeredCount} / {total}
          </span>
        </div>
        <h1 className="text-2xl font-bold">8개의 탐험 장면</h1>
        <p className="text-sm text-neutral-600">
          {getProgressMessage(answeredCount, total)}
        </p>

        {/* 진행률 바 */}
        <div className="mt-2 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full bg-neutral-900 transition-all"
              style={{ width: `${(answeredCount / total) * 100}%` }}
            />
          </div>
          <span className="text-xs tabular-nums text-neutral-500">
            {answeredCount}/{total}
          </span>
        </div>
      </header>

      {/* 8문항 한 화면 */}
      <ol className="flex flex-col gap-8">
        {questions.map((q, i) => (
          <li key={q.id} className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-5">
            <h2 className="break-keep text-base font-semibold leading-relaxed">
              <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-emerald-700">
                장면 {i + 1}
              </span>
              {q.text}
            </h2>
            <div className="flex flex-col gap-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => select(q.id, opt.id)}
                    className={[
                      "rounded-xl border px-4 py-3 text-left text-sm font-medium leading-relaxed transition break-keep",
                      selected
                        ? "border-emerald-900 bg-emerald-950 text-white"
                        : "border-neutral-200 bg-neutral-50 text-neutral-800 hover:border-emerald-300 hover:bg-emerald-50",
                    ].join(" ")}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      {/* 하단 sticky 결과 보기 버튼 */}
      <div className="sticky bottom-4 mt-4">
        <button
          type="button"
          onClick={submit}
          disabled={!allDone}
          className={[
            "w-full rounded-2xl px-6 py-4 text-base font-semibold transition shadow-lg",
            allDone
              ? "bg-neutral-900 text-white hover:bg-neutral-800"
              : "cursor-not-allowed bg-neutral-200 text-neutral-400",
          ].join(" ")}
        >
          {allDone ? "결과 보기 →" : `${total - answeredCount}개 더 답해 주세요`}
        </button>
      </div>
    </main>
  );
}
