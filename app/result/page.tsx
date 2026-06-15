import Image from "next/image";
import Link from "next/link";
import questionsData from "@/questions.json";
import jobsData from "@/jobs.json";
import type { Job, Question, Tag } from "@/lib/types";
import { josa, recommendWithType } from "@/lib/recommend";
import { queryToAnswers } from "@/lib/url-state";
import {
  getExplorerIntro,
  getJobVisual,
  TAG_STORIES,
} from "@/lib/result-story";
import { classicMintTheme } from "@/lib/theme";

const questions = questionsData as Question[];
const jobs = jobsData as Job[];

export default function ResultPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const answers = queryToAnswers(searchParams);
  const answered = Object.keys(answers).length;

  // 응답 부족 → 처음으로 돌려보냄 (UX: 안내 + 다시하기)
  if (answered < questions.length) {
    return (
      <main className="flex flex-col gap-6 py-6">
        <h1 className="text-2xl font-bold">아직 응답이 부족해요</h1>
        <p className="text-neutral-700">
          {questions.length}개 질문 중 {answered}개만 받았어요. 다시 시작해 주세요.
        </p>
        <Link
          href="/quiz"
          className="self-start rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white"
        >
          질문으로 가기 →
        </Link>
      </main>
    );
  }

  const { explorerType, recommendations, userVector } = recommendWithType(
    answers,
    jobs,
    questions,
    5,
  );

  const strongestSignals = Object.entries(userVector)
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([tag]) => tag as Tag);
  const topRecommendationReasons =
    recommendations[0] &&
    getTopRecommendationReasons(
      answers,
      questions,
      recommendations[0].topMatchingTags,
      strongestSignals,
    );

  return (
    <main className="flex flex-col gap-9 py-2">
      <section className="-mx-5 border-y border-teal-100 bg-[linear-gradient(135deg,#f0fdfa_0%,#f8fafc_48%,#eef2ff_100%)] px-5 py-8">
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${classicMintTheme.badge}`}
            >
              탐험가 유형
            </span>
            <span className="text-sm font-medium text-teal-800">당신은</span>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="break-keep text-3xl font-bold leading-tight md:text-4xl">
              {explorerType.displayLabel}
            </h1>
            <p className="max-w-xl break-keep text-base leading-relaxed text-neutral-700">
              {getExplorerIntro(explorerType)}
            </p>
          </div>
          <div className="rounded-2xl border border-teal-100 bg-white/75 p-4 shadow-sm backdrop-blur-sm">
            <p className="text-sm font-semibold text-neutral-800">
              당신과 잘 맞는 직업들을 발견했어요.
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              아래 카드에서 먼저 마음이 끌리는 직업을 눌러보세요.
            </p>
          </div>
          {strongestSignals.length > 0 && (
            <div className="flex flex-col gap-3 rounded-2xl border border-teal-100 bg-white/75 p-4 shadow-sm backdrop-blur-sm">
              <p className="text-sm font-semibold text-neutral-900">왜 추천됐을까?</p>
              <ul className="flex flex-col gap-2">
                {strongestSignals.map((tag) => (
                  <li
                    key={tag}
                    className="flex gap-2 text-sm leading-relaxed text-neutral-700"
                  >
                    <span className="text-teal-700">✔</span>
                    <span>{TAG_STORIES[tag]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-neutral-500">
            발견한 직업 {recommendations.length}개
          </p>
          <h2 className="text-2xl font-bold">✨ 당신이 발견한 직업</h2>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {recommendations.map((r) => {
            const visual = getJobVisual(r.job.id);
            return (
              <li
                key={r.job.id}
                className="flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-800"
              >
                <span aria-hidden="true" className="text-xl">
                  {visual.emoji}
                </span>
                <span>{r.job.title}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-neutral-500">
            하나씩 눌러서 더 탐험해보세요
          </p>
          <h2 className="text-2xl font-bold">직업 카드</h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-2">
          {recommendations.map((r, i) => (
            <li key={r.job.id} className={i === 0 ? "md:col-span-2" : undefined}>
              <Link
                href={`/jobs/${r.job.id}`}
                className={[
                  "group overflow-hidden border bg-white transition hover:-translate-y-0.5 hover:shadow-md",
                  classicMintTheme.rounded,
                  classicMintTheme.border,
                  classicMintTheme.shadow,
                  i === 0
                    ? "flex h-full flex-col md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
                    : "flex h-full flex-col hover:border-teal-200",
                ].join(" ")}
              >
                {i === 0 ? (
                  <>
                    <div className="order-2 flex flex-1 flex-col gap-5 p-5 md:order-1 md:justify-center md:p-7">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${classicMintTheme.badge}`}
                        >
                          {getDiscoveryLabel(i)}
                        </span>
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
                          {r.job.category}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <h3 className="break-keep text-3xl font-bold text-neutral-950 md:text-4xl">
                          {r.job.title}
                        </h3>
                        <p className="break-keep text-lg leading-8 text-neutral-700">
                          {formatSummaryForCard(r.job.summary)}
                        </p>
                      </div>

                      {topRecommendationReasons && topRecommendationReasons.length > 0 && (
                        <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
                          <p className="text-sm font-semibold text-neutral-900">
                            왜 잘 맞을까요?
                          </p>
                          <ul className="mt-3 flex flex-col gap-2">
                            {topRecommendationReasons.map((reason) => (
                              <li
                                key={reason}
                                className="flex gap-2 text-sm leading-relaxed text-neutral-700"
                              >
                                <span className="text-teal-700">✔</span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-auto inline-flex items-center text-sm font-semibold text-teal-800">
                        자세히 탐험하기 →
                      </div>
                    </div>

                    <JobVisual job={r.job} featured>
                      <div className="flex items-start gap-3">
                        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm backdrop-blur">
                          대표 발견
                        </span>
                      </div>
                    </JobVisual>
                  </>
                ) : (
                  <>
                    <JobVisual job={r.job}>
                      <div className="flex items-start gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur ${classicMintTheme.badge}`}
                        >
                          {getDiscoveryLabel(i)}
                        </span>
                        <span className="ml-auto rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-700 backdrop-blur">
                          {r.job.category}
                        </span>
                      </div>
                    </JobVisual>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="space-y-2">
                        <h3 className="break-keep text-2xl font-bold text-neutral-950">
                          {r.job.title}
                        </h3>
                        <p className="line-clamp-2 break-keep text-sm leading-relaxed text-neutral-700">
                          {formatSummaryForCard(r.job.summary)}
                        </p>
                      </div>
                      <div className="mt-auto inline-flex items-center text-sm font-semibold text-teal-800">
                        탐험하기 →
                      </div>
                    </div>
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-2">
        <Link
          href="/jobs"
          className="block rounded-2xl bg-neutral-900 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-neutral-800"
        >
          전체 직업 둘러보기
        </Link>
        <Link
          href="/quiz"
          className="block rounded-2xl border border-neutral-300 px-6 py-3 text-center text-sm font-medium text-neutral-700 hover:border-neutral-500"
        >
          다시 답해보기
        </Link>
      </div>
    </main>
  );
}

function JobVisual({
  job,
  children,
  featured = false,
}: {
  job: Job;
  children?: React.ReactNode;
  featured?: boolean;
}) {
  const visual = getJobVisual(job.id);

  return (
    <div
      aria-label={`${job.title} 이미지`}
      className={[
        "relative overflow-hidden bg-neutral-100",
        featured
          ? "order-1 aspect-[5/4] border-b border-neutral-200 md:order-2 md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-l"
          : "aspect-[4/3] border-b border-neutral-200",
      ].join(" ")}
      role="img"
      style={{ background: visual.background }}
    >
      {visual.imagePath && (
        <Image
          src={visual.imagePath}
          alt={job.title}
          fill
          className="object-contain p-4 md:p-5"
          sizes="(max-width: 768px) 100vw, 720px"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: visual.imagePath
            ? "linear-gradient(180deg, rgba(15, 23, 42, 0.00) 0%, rgba(15, 23, 42, 0.15) 58%, rgba(15, 23, 42, 0.42) 100%)"
            : "radial-gradient(circle at 18% 24%, white 0 8%, transparent 9%), radial-gradient(circle at 82% 18%, white 0 6%, transparent 7%), linear-gradient(135deg, rgba(255,255,255,.7) 0 2px, transparent 2px 18px)",
        }}
      />
      <div className="relative flex h-full flex-col p-4 md:p-5">
        {children}
        {!visual.imagePath && (
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-5 text-[5rem] leading-none drop-shadow-sm sm:text-[6.5rem]"
          >
            {visual.emoji}
          </span>
        )}
      </div>
    </div>
  );
}

function getDiscoveryLabel(index: number): string {
  if (index === 0) return "✨ 가장 잘 맞는 직업";
  if (index === 1) return "✨ 함께 눈에 띈 직업";
  return "✨ 새롭게 발견한 직업";
}

function formatSummaryForCard(summary: string): string {
  const lines = summary
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return summary;

  const firstLine = lines[0];
  const isEmojiOnly = /^[^\p{L}\p{N}]+$/u.test(firstLine);
  const contentLines = isEmojiOnly ? lines.slice(1) : lines;

  return contentLines.join(" ");
}

function getTopRecommendationReasons(
  answers: Record<string, string>,
  questions: Question[],
  topTags: Tag[],
  strongestSignals: Tag[],
): string[] {
  const relevantTags = topTags.length > 0 ? topTags : strongestSignals;
  const pickedOptions = questions
    .map((question) => question.options.find((option) => option.id === answers[question.id]))
    .filter((option): option is Question["options"][number] => Boolean(option))
    .filter((option) =>
      relevantTags.some((tag) => typeof option.scores[tag] === "number" && (option.scores[tag] ?? 0) > 0),
    )
    .slice(0, 2)
    .map((option) => `${cleanOptionText(option.text)} ${josa(cleanOptionText(option.text), "선택을", "선택을")} 자주 했어요`);

  if (relevantTags.length >= 2) {
    pickedOptions.push(`${relevantTags[0]}${josa(relevantTags[0], "과", "와")} ${relevantTags[1]} 점수가 높게 나왔어요`);
  } else if (relevantTags.length === 1) {
    pickedOptions.push(`${relevantTags[0]} 성향이 특히 강하게 나타났어요`);
  }

  return Array.from(new Set(pickedOptions)).slice(0, 3);
}

function cleanOptionText(text: string): string {
  return text.replace(/^[^\p{L}\p{N}]+\s*/u, "").trim();
}
