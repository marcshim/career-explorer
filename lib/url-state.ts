// 직업 탐험가 - URL 쿼리스트링 ↔ UserAnswers 변환

import type { UserAnswers } from "./types";

/**
 * answers → URLSearchParams 문자열
 * 예: { q1: "q1-a", q2: "q2-c" } → "q1=q1-a&q2=q2-c"
 */
export function answersToQuery(answers: UserAnswers): string {
  const params = new URLSearchParams();
  for (const [qid, optId] of Object.entries(answers)) {
    if (optId) params.set(qid, optId);
  }
  return params.toString();
}

/**
 * URLSearchParams → answers
 * Next.js App Router의 searchParams prop은 string | string[] 형태이므로
 * 두 형태 모두 받도록 처리.
 */
export function queryToAnswers(
  query: URLSearchParams | Record<string, string | string[] | undefined>,
): UserAnswers {
  const answers: UserAnswers = {};
  if (query instanceof URLSearchParams) {
    query.forEach((value, key) => {
      if (key.startsWith("q") && value) answers[key] = value;
    });
    return answers;
  }
  for (const [key, value] of Object.entries(query)) {
    if (!key.startsWith("q") || !value) continue;
    answers[key] = Array.isArray(value) ? value[0] : value;
  }
  return answers;
}
