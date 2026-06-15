// 직업 탐험가 - 추천 로직
// MVP: 단순 내적(dot product) 기반. 정규화·코사인 유사도는 사용하지 않음.

import {
  ALL_TAGS,
  type Tag,
  type TagVector,
  type Job,
  type Question,
  type UserAnswers,
  type Recommendation,
} from "./types";
import { assignExplorerType, type TypeAssignment } from "./explorer-type";

/**
 * 추천 함수의 최종 결과 묶음.
 * 결과 페이지 한 번 렌더링에 필요한 모든 정보가 한 객체에 들어 있음:
 *  - userVector: 12개 태그 점수 (디버그·시각화)
 *  - explorerType: 결과 페이지 상단의 유형 라벨 (단일/복합/균형)
 *  - recommendations: 직업 카드 top N
 */
export type RecommendResult = {
  userVector: Record<Tag, number>;
  explorerType: TypeAssignment;
  recommendations: Recommendation[];
};

/**
 * 한국어 조사 헬퍼.
 * 단어의 마지막 글자 받침 유무에 따라 알맞은 조사를 반환.
 * 한글이 아닌 글자(영문·숫자)는 받침 있는 것으로 간주.
 */
export function josa(
  word: string,
  withBatchim: string,
  withoutBatchim: string,
): string {
  if (!word) return withBatchim;
  const lastChar = word[word.length - 1];
  const code = lastChar.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const hasBatchim = (code - 0xac00) % 28 !== 0;
    return hasBatchim ? withBatchim : withoutBatchim;
  }
  return withBatchim;
}

/** 12개 태그 모두 0으로 초기화된 벡터 생성 */
function emptyVector(): Record<Tag, number> {
  const v = {} as Record<Tag, number>;
  for (const t of ALL_TAGS) v[t] = 0;
  return v;
}

/**
 * 사용자 응답 → 12개 태그 점수 벡터
 * 도전성은 음수가 될 수 있음(안정 선호 학생).
 */
export function calcUserVector(
  answers: UserAnswers,
  questions: Question[],
): Record<Tag, number> {
  const vector = emptyVector();
  for (const q of questions) {
    const optId = answers[q.id];
    if (!optId) continue;
    const opt = q.options.find((o) => o.id === optId);
    if (!opt) continue;
    for (const [tag, score] of Object.entries(opt.scores)) {
      if (typeof score !== "number") continue;
      vector[tag as Tag] = (vector[tag as Tag] ?? 0) + score;
    }
  }
  return vector;
}

/** 사용자 벡터 × 직업 태그 가중치 (단순 내적) + 태그별 기여도 */
export function matchScore(
  userVector: Record<Tag, number>,
  jobTags: TagVector,
): { score: number; contributions: Partial<Record<Tag, number>> } {
  let score = 0;
  const contributions: Partial<Record<Tag, number>> = {};
  for (const [tag, weight] of Object.entries(jobTags)) {
    if (typeof weight !== "number") continue;
    const userScore = userVector[tag as Tag] ?? 0;
    const c = userScore * weight;
    score += c;
    contributions[tag as Tag] = c;
  }
  return { score, contributions };
}

/**
 * 추천 이유 자동 생성.
 * topTags는 양수 기여도 상위 2개. 둘 모두 비면 균형형 문구 사용.
 */
export function buildReason(topTags: Tag[], job: Job): string {
  const titleEunNeun = josa(job.title, "은", "는");
  if (topTags.length === 0) {
    return `여러 면에서 균형 잡힌 당신에게 ${job.title}${titleEunNeun} 새로운 시도가 될 수 있어요. ${job.oneLineHook}`;
  }
  if (topTags.length === 1) {
    const tagIGa = josa(topTags[0], "이", "가");
    const titleIGa = josa(job.title, "이", "가");
    return `${topTags[0]}${tagIGa} 강한 당신에게 ${job.title}${titleIGa} 잘 맞아요. ${job.oneLineHook}`;
  }
  const tag1GwaWa = josa(topTags[0], "과", "와");
  const tag2IGa = josa(topTags[1], "이", "가");
  return `${topTags[0]}${tag1GwaWa} ${topTags[1]}${tag2IGa} 강한 당신에게 ${job.title}${titleEunNeun} 잘 맞는 직업이에요. ${job.oneLineHook}`;
}

/**
 * 최종 추천 함수.
 * 1) 응답 → 사용자 벡터
 * 2) 직업별 점수·기여도
 * 3) 정렬: 점수 desc → 매칭 태그 수 desc → 데이터 등장 순서
 */
export function recommend(
  answers: UserAnswers,
  jobs: Job[],
  questions: Question[],
  topN = 5,
): Recommendation[] {
  const userVector = calcUserVector(answers, questions);
  const scored = jobs.map((job, idx) => {
    const { score, contributions } = matchScore(userVector, job.tags);
    const positive = Object.entries(contributions)
      .filter(([, c]) => typeof c === "number" && (c as number) > 0)
      .sort((a, b) => (b[1] as number) - (a[1] as number));
    const topMatchingTags = positive.slice(0, 2).map(([t]) => t as Tag);
    return {
      job,
      score,
      topMatchingTags,
      reason: buildReason(topMatchingTags, job),
      _idx: idx,
    };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.topMatchingTags.length !== a.topMatchingTags.length) {
      return b.topMatchingTags.length - a.topMatchingTags.length;
    }
    return a._idx - b._idx;
  });

  return scored.slice(0, topN).map(({ _idx, ...rest }) => rest);
}

/**
 * 결과 페이지에서 호출하는 통합 함수.
 * 사용자 응답 → (벡터 + 유형 라벨 + 직업 추천 top N) 한 번에 반환.
 *
 * 페이지 컴포넌트는 이 함수 하나만 호출하면 되고,
 * 분리해서 쓰고 싶으면 calcUserVector / assignExplorerType / recommend 를 따로 조합할 수도 있음.
 */
export function recommendWithType(
  answers: UserAnswers,
  jobs: Job[],
  questions: Question[],
  topN = 5,
): RecommendResult {
  const userVector = calcUserVector(answers, questions);
  const explorerType = assignExplorerType(userVector);
  // recommend()를 그대로 다시 호출하면 calcUserVector가 두 번 돌게 되므로
  // 점수 계산을 여기서 한 번 더 인라인 (recommend()의 본문과 동일한 로직)
  const scored = jobs.map((job, idx) => {
    const { score, contributions } = matchScore(userVector, job.tags);
    const positive = Object.entries(contributions)
      .filter(([, c]) => typeof c === "number" && (c as number) > 0)
      .sort((a, b) => (b[1] as number) - (a[1] as number));
    const topMatchingTags = positive.slice(0, 2).map(([t]) => t as Tag);
    return {
      job,
      score,
      topMatchingTags,
      reason: buildReason(topMatchingTags, job),
      _idx: idx,
    };
  });
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.topMatchingTags.length !== a.topMatchingTags.length) {
      return b.topMatchingTags.length - a.topMatchingTags.length;
    }
    return a._idx - b._idx;
  });
  const recommendations = scored
    .slice(0, topN)
    .map(({ _idx, ...rest }) => rest);

  return { userVector, explorerType, recommendations };
}
