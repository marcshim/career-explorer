import Image from "next/image";
import Link from "next/link";
import { getRandomFeaturedJob } from "@/lib/jobs";
import { getJobVisual } from "@/lib/result-story";
import { classicMintTheme } from "@/lib/theme";

export const dynamic = "force-dynamic";

const howItWorks = [
  {
    title: "8개의 탐험 장면",
    description:
      "학교 축제, 친구의 고민, 새로운 프로젝트 같은 장면에서 나와 가까운 선택지를 골라요.",
    emoji: "🧩",
  },
  {
    title: "탐험가 유형 발견",
    description:
      "선택 결과를 바탕으로 창작·탐구·공감·도전 같은 나의 탐험 성향을 보여줘요.",
    emoji: "🧭",
  },
  {
    title: "직업 5개 추천",
    description:
      "나와 잘 맞는 직업을 카드로 보여주고, 실제 모습과 준비 방법까지 이어서 볼 수 있어요.",
    emoji: "✨",
  },
];

export default function HomePage() {
  const featuredJob = getRandomFeaturedJob();
  const visual = getJobVisual(featuredJob.id);

  return (
    <main className="flex flex-col gap-10 py-4 md:gap-14 md:py-6">
      <section
        className={`overflow-hidden border px-6 py-10 md:px-10 md:py-14 ${classicMintTheme.rounded} ${classicMintTheme.border} ${classicMintTheme.gradientBanner} ${classicMintTheme.shadow}`}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-[0.14em] shadow-sm ${classicMintTheme.badge}`}
          >
            중·고등학생을 위한 직업 탐험
          </p>
          <h1 className="mt-5 break-keep text-4xl font-bold leading-tight text-neutral-950 md:text-6xl">
            세상에는 어떤 직업이 있을까요?
          </h1>
          <p className="mt-5 max-w-2xl break-keep text-base leading-relaxed text-neutral-600 md:text-lg">
            8개의 탐험 장면을 따라가며 나와 맞는 직업을 발견해보세요.
            드라마·웹툰·다큐 속 직업의 실제 모습까지 함께 둘러볼 수 있어요.
          </p>

          <div className="mt-8 flex w-full max-w-xl flex-col gap-3 md:flex-row md:justify-center">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center rounded-2xl bg-neutral-950 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-800"
            >
              탐험 시작하기
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white px-6 py-4 text-base font-semibold text-neutral-800 shadow-sm transition hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-neutral-50"
            >
              직업 먼저 둘러보기
            </Link>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-neutral-500">탐험은 이렇게 진행돼요</p>
          <h2 className="text-2xl font-bold text-neutral-950 md:text-3xl">
            한 번의 검사보다,
            <br className="md:hidden" /> 한 편의 탐험처럼
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {howItWorks.map((item, index) =>
            index === 0 ? (
              <Link
                key={item.title}
                href="/quiz"
                className={`group border p-5 transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md ${classicMintTheme.rounded} ${classicMintTheme.border} ${classicMintTheme.cardBg} ${classicMintTheme.shadow}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-100 text-xl">
                  <span aria-hidden="true">{item.emoji}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
                <div className="mt-5 inline-flex items-center text-sm font-semibold text-teal-800">
                  탐험 시작하기 →
                </div>
              </Link>
            ) : (
              <article
                key={item.title}
                className={`border p-5 ${classicMintTheme.rounded} ${classicMintTheme.border} ${classicMintTheme.cardBg} ${classicMintTheme.shadow}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-100 text-xl">
                  <span aria-hidden="true">{item.emoji}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 break-keep text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-neutral-500">오늘의 직업</p>
          <h2 className="text-2xl font-bold text-neutral-950 md:text-3xl">
            🎲 오늘 발견한 직업
          </h2>
        </div>

        <Link
          href={`/jobs/${featuredJob.id}`}
          className={`group border bg-[linear-gradient(135deg,#f7fffc_0%,#ffffff_52%,#eefbf8_100%)] p-6 transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md ${classicMintTheme.rounded} ${classicMintTheme.border} ${classicMintTheme.shadow}`}
        >
          <div className="grid gap-5 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
            <div
              className="relative aspect-square overflow-hidden rounded-2xl border border-white/70 bg-white/70 shadow-sm"
              style={{ background: visual.background }}
            >
              {visual.imagePath ? (
                <Image
                  src={visual.imagePath}
                  alt={featuredJob.title}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, 220px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-6xl">
                  {visual.emoji}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5">
              <p className="text-sm text-neutral-500">
                새로고침하면 다른 직업을 만날 수 있어요
              </p>

              <div className="space-y-3">
                <h3 className="text-3xl font-bold text-neutral-950">{featuredJob.title}</h3>
                <p className="max-w-xl break-keep text-base leading-relaxed text-neutral-700">
                  {formatSummaryForTodayJob(featuredJob.summary)}
                </p>
              </div>

              <div className="inline-flex items-center text-sm font-semibold text-neutral-900">
                탐험하기 →
              </div>
            </div>
          </div>
        </Link>
      </section>

      <p className="text-center text-sm text-neutral-400">
        결과는 저장되지 않고, 응답 직후 바로 계산돼요.
      </p>
    </main>
  );
}

function formatSummaryForTodayJob(summary: string): string {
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
