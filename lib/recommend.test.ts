// 페르소나 6명으로 추천 결과 검증

import { recommend } from "./recommend";
import type { Job, Question, UserAnswers } from "./types";
import jobsData from "../jobs.json";
import questionsData from "../questions.json";

const jobs = jobsData as Job[];
const questions = questionsData as Question[];

const PERSONAS: Record<string, UserAnswers> = {
  "1. 창의적 외향형": {
    q1: "q1-a", q2: "q2-a", q3: "q3-b", q4: "q4-a",
    q5: "q5-a", q6: "q6-a", q7: "q7-d", q8: "q8-c",
  },
  "2. 분석·꼼꼼형": {
    q1: "q1-b", q2: "q2-b", q3: "q3-a", q4: "q4-b",
    q5: "q5-b", q6: "q6-b", q7: "q7-c", q8: "q8-b",
  },
  "3. 따뜻한 돌봄형": {
    q1: "q1-a", q2: "q2-a", q3: "q3-c", q4: "q4-a",
    q5: "q5-a", q6: "q6-c", q7: "q7-d", q8: "q8-c",
  },
  "4. 모험가형": {
    q1: "q1-c", q2: "q2-c", q3: "q3-d", q4: "q4-c",
    q5: "q5-c", q6: "q6-a", q7: "q7-a", q8: "q8-d",
  },
  "5. 탐구형": {
    q1: "q1-b", q2: "q2-b", q3: "q3-a", q4: "q4-b",
    q5: "q5-b", q6: "q6-b", q7: "q7-b", q8: "q8-d",
  },
  "6. 상담형": {
    q1: "q1-b", q2: "q2-b", q3: "q3-c", q4: "q4-a",
    q5: "q5-b", q6: "q6-c", q7: "q7-b", q8: "q8-d",
  },
};

for (const [name, answers] of Object.entries(PERSONAS)) {
  console.log("=".repeat(72));
  console.log(name);
  console.log("=".repeat(72));
  const top5 = recommend(answers, jobs, questions);
  for (let i = 0; i < top5.length; i++) {
    const r = top5[i];
    const tags = r.topMatchingTags.length > 0 ? r.topMatchingTags.join("·") : "균형형";
    console.log(`  ${i + 1}. ${r.job.title.padEnd(20)} 점수 ${String(r.score).padStart(3)}  핵심: ${tags}`);
  }
  console.log();
}
