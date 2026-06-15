// 직업 탐험가 - 타입 정의

export const ALL_TAGS = [
  "창작", "분석", "탐구", "공감", "소통", "실행",
  "활동성", "독립성", "호기심", "꼼꼼함", "협업", "도전성",
] as const;

export type Tag = typeof ALL_TAGS[number];

/** 태그 → 점수. 모든 태그가 있을 필요 없음 (없으면 0 취급) */
export type TagVector = Partial<Record<Tag, number>>;

export type Work = {
  title: string;
  type: string;   // "영화" | "드라마" | "다큐멘터리" | "유튜브" | "만화" | "예능" | ...
  note: string;
};

export type Preparation = {
  school: string[];
  self: string[];
  major: string[];
};

export type Job = {
  id: string;
  title: string;
  category: string;
  summary: string;
  oneLineHook: string;
  tags: TagVector;
  fits: string[];
  tough: string[];
  reality: string;
  works: Work[];
  preparation: Preparation;
};

export type Option = {
  id: string;       // 예: "q1-a"
  text: string;
  scores: TagVector;
};

export type Question = {
  id: string;       // 예: "q1"
  text: string;
  options: Option[];
};

/** { questionId: optionId } — 예: { q1: "q1-a", q2: "q2-c" } */
export type UserAnswers = Record<string, string>;

export type Recommendation = {
  job: Job;
  score: number;
  topMatchingTags: Tag[];   // 양수 기여도 상위 2개
  reason: string;
};
