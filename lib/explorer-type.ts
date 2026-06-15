// 직업 탐험가 - 탐험가 유형 분류
// 가중치 합산 스코어링: 메인 태그 ×1.5, 서브 태그 ×1
// 1·2위 점수 차이(gap)에 따라 3단계 분류:
//   gap >= 3   → 명확한 단일 유형
//   gap == 2   → 복합 유형 (🎨🌱 형태)
//   gap <= 1   → 균형 탐험가

import type { Tag } from "./types";

export type ExplorerTypeId =
  | "creator"
  | "explorer"
  | "analyst"
  | "empath"
  | "challenger"
  | "collaborator"
  | "balanced";

/** 분류 결과 종류 */
export type AssignmentKind = "single" | "hybrid" | "balanced";

export type ExplorerType = {
  id: ExplorerTypeId;
  emoji: string;
  chip: string;          // 칩에 들어가는 짧은 이름 ("창작")
  title: string;         // 메인 타이틀 ("새것을 만드는 탐험가")
  description: string;   // 한 줄 설명
  mainTags: Tag[];       // 가중치 ×2
  subTags: Tag[];        // 가중치 ×1
};

export const EXPLORER_TYPES: ExplorerType[] = [
  {
    id: "creator",
    emoji: "🎨",
    chip: "창작",
    title: "새것을 만드는 탐험가",
    description: "세상에 없던 무언가를 만들어내는 데서 즐거움을 느껴요.",
    mainTags: ["창작", "호기심"],
    subTags: ["협업"],
  },
  {
    id: "explorer",
    emoji: "🦉",
    chip: "탐구",
    title: "깊이 파고드는 탐험가",
    description: "한 가지 주제를 끝까지 파고드는 시간을 좋아해요.",
    mainTags: ["탐구", "독립성"],
    subTags: ["분석"],
  },
  {
    id: "analyst",
    emoji: "🔍",
    chip: "분석",
    title: "정확하게 풀어내는 탐험가",
    description: "복잡한 정보를 차분히 분석해 답을 찾는 사람이에요.",
    mainTags: ["분석", "꼼꼼함"],
    subTags: ["실행"],
  },
  {
    id: "empath",
    emoji: "🌱",
    chip: "공감",
    title: "마음을 살피는 탐험가",
    description: "사람의 마음을 헤아리고 함께 있는 일을 잘해요.",
    mainTags: ["공감", "소통"],
    subTags: ["독립성"],
  },
  {
    id: "challenger",
    emoji: "🚀",
    chip: "도전",
    title: "앞으로 달려가는 탐험가",
    description: "새로운 환경과 변화를 두려워하지 않아요.",
    mainTags: ["도전성", "활동성"],
    subTags: ["실행"],
  },
  {
    id: "collaborator",
    emoji: "🎪",
    chip: "협업",
    title: "함께 만드는 탐험가",
    description: "사람들과 함께 무언가를 만들어가는 게 즐거워요.",
    mainTags: ["협업", "소통"],
    subTags: ["공감"],
  },
];

export const BALANCED_TYPE: ExplorerType = {
  id: "balanced",
  emoji: "🧭",
  chip: "균형",
  title: "두루 어울리는 탐험가",
  description: "어느 한쪽으로 치우치지 않은, 균형 잡힌 탐험가예요.",
  mainTags: [],
  subTags: [],
};

const MAIN_WEIGHT = 1.5;
const SUB_WEIGHT = 1.0;

// gap 기준 (1·2위 점수 차이)
const GAP_BALANCED_MAX = 1; // gap <= 1 → 균형
const GAP_HYBRID_MAX = 2;   // gap == 2 → 복합 (gap >= 3 부터 단일)

const FALLBACK_MIN_SCORE = 5; // 최고 점수가 너무 낮으면 균형으로 강등

export type TypeAssignment = {
  /** 분류 종류: 단일 / 복합 / 균형 */
  kind: AssignmentKind;
  /** 메인 유형 (균형형이면 BALANCED_TYPE) */
  type: ExplorerType;
  /** 복합 유형일 때만 존재. UI는 🎨🌱 형태로 합쳐서 표시 */
  secondaryType?: ExplorerType;
  /** UI용 표시 라벨. 예: "🎨🌱 창작형 공감 탐험가" / "🔍 정확하게 풀어내는 탐험가" / "🧭 균형 탐험가" */
  displayLabel: string;
  /** 1위 점수 */
  score: number;
  /** 1·2위 점수 차이 */
  gap: number;
  /** 디버그·UI용: 모든 유형의 점수 */
  allScores: { type: ExplorerType; score: number }[];
};

/**
 * 복합 유형 라벨 빌더.
 * 예: 1위=creator(🎨), 2위=empath(🌱) → "🎨🌱 창작형 공감 탐험가"
 *  - 앞쪽 emoji+chip은 1위(메인 정체성), 뒤쪽 chip+탐험가는 2위(영향력)
 */
function buildHybridLabel(top: ExplorerType, second: ExplorerType): string {
  return `${top.emoji}${second.emoji} ${top.chip}형 ${second.chip} 탐험가`;
}

/**
 * 사용자 12개 태그 점수 → 탐험가 유형 결정.
 * userVector는 calcUserVector()의 출력 (음수 가능: 도전성).
 */
export function assignExplorerType(
  userVector: Partial<Record<Tag, number>>,
): TypeAssignment {
  const scored = EXPLORER_TYPES.map((type) => {
    let score = 0;
    for (const tag of type.mainTags) {
      score += (userVector[tag] ?? 0) * MAIN_WEIGHT;
    }
    for (const tag of type.subTags) {
      score += (userVector[tag] ?? 0) * SUB_WEIGHT;
    }
    return { type, score };
  });

  // 점수 desc 정렬
  scored.sort((a, b) => b.score - a.score);

  const top = scored[0];
  const second = scored[1];
  const gap = top.score - second.score;

  // 1) 점수 자체가 너무 낮으면 균형
  if (top.score < FALLBACK_MIN_SCORE) {
    return {
      kind: "balanced",
      type: BALANCED_TYPE,
      displayLabel: `${BALANCED_TYPE.emoji} ${BALANCED_TYPE.title}`,
      score: top.score,
      gap,
      allScores: scored,
    };
  }

  // 2) gap 기반 3단계 분류
  if (gap <= GAP_BALANCED_MAX) {
    return {
      kind: "balanced",
      type: BALANCED_TYPE,
      displayLabel: `${BALANCED_TYPE.emoji} ${BALANCED_TYPE.title}`,
      score: top.score,
      gap,
      allScores: scored,
    };
  }

  if (gap <= GAP_HYBRID_MAX) {
    return {
      kind: "hybrid",
      type: top.type,
      secondaryType: second.type,
      displayLabel: buildHybridLabel(top.type, second.type),
      score: top.score,
      gap,
      allScores: scored,
    };
  }

  // gap >= 3 → 명확한 단일 유형
  return {
    kind: "single",
    type: top.type,
    displayLabel: `${top.type.emoji} ${top.type.title}`,
    score: top.score,
    gap,
    allScores: scored,
  };
}
