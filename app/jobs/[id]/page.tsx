import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobById, getJobTagHighlights } from "@/lib/jobs";
import { getJobVisual, getYoutubeSearchKeywords } from "@/lib/result-story";
import type { Job } from "@/lib/types";

export function generateStaticParams() {
  return [
    "ux-designer",
    "air-traffic-controller",
    "ngo-worker",
    "webtoon-writer",
    "video-editor",
    "game-designer",
    "data-analyst",
    "journalist",
    "science-communicator",
    "profiler",
    "counselor",
    "special-education-teacher",
    "emergency-doctor",
    "elementary-teacher",
    "robotics-engineer",
    "architect",
    "chef",
    "festival-producer",
    "sports-trainer",
    "animal-behavior-researcher",
    "environmental-researcher",
    "entrepreneur",
  ].map((id) => ({ id }));
}

export default function JobDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const job = getJobById(params.id);

  if (!job) notFound();

  const highlights = getJobTagHighlights(job);
  const keywords = getYoutubeSearchKeywords(job);

  return (
    <main className="flex flex-col gap-8 py-2 md:gap-10">
      <JobHero job={job} highlights={highlights} />

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <SectionHeading title="이 직업은?" />
        <p className="mt-4 break-keep text-base leading-8 text-neutral-700">
          {formatSummary(job.summary)}
        </p>
      </section>

      <FitsAndTough fits={job.fits} tough={job.tough} />

      <RealitySection reality={job.reality} />

      <WorksList works={job.works} />

      <PreparationGuide job={job} />

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <SectionHeading title="유튜브에서 더 알아보기" />
        <div className="mt-4 flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <a
              key={keyword}
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(keyword).replace(/%20/g, "+")}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              {keyword}
            </a>
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-3 pt-1 md:flex-row">
        <Link
          href="/jobs"
          className="inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-neutral-400 hover:bg-neutral-50"
        >
          ← 다른 직업 보기
        </Link>
        <Link
          href="/quiz"
          className="inline-flex items-center justify-center rounded-2xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
        >
          ↻ 다시 추천 받기
        </Link>
      </div>
    </main>
  );
}

function JobHero({
  job,
  highlights,
}: {
  job: Job;
  highlights: string[];
}) {
  const visual = getJobVisual(job.id);

  return (
    <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div
          className="relative aspect-square overflow-hidden border-b border-neutral-200 bg-neutral-100 lg:aspect-auto lg:min-h-[420px] lg:border-b-0 lg:border-r"
          style={{ background: visual.background }}
        >
          {visual.imagePath && (
            <Image
              src={visual.imagePath}
              alt={job.title}
              fill
              className="object-contain p-5 md:p-7"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/42 via-black/8 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <div className="rounded-2xl bg-black/35 p-4 backdrop-blur-md">
              <p className="text-sm font-semibold text-white/85">{visual.scene}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5 p-6 md:p-7">
          <p className="text-sm font-medium text-neutral-500">카테고리: {job.category}</p>
          <div className="flex flex-col gap-3">
            <h1 className="break-keep text-3xl font-bold leading-tight text-neutral-950 md:text-4xl">
              {job.title}
            </h1>
            <p className="max-w-3xl whitespace-pre-line break-keep text-lg leading-8 text-neutral-700">
              {job.oneLineHook}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-neutral-100 px-3 py-1.5 text-sm font-semibold text-neutral-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FitsAndTough({
  fits,
  tough,
}: {
  fits: string[];
  tough: string[];
}) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <SectionHeading title="잘 맞는 사람" />
          <ul className="mt-4 flex flex-col gap-3">
            {fits.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-7 text-neutral-700">
                <span className="font-semibold text-emerald-600">✓</span>
                <span className="break-keep">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading title="힘든 점" />
          <ul className="mt-4 flex flex-col gap-3">
            {tough.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-7 text-neutral-700">
                <span className="font-semibold text-neutral-400">•</span>
                <span className="break-keep">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RealitySection({ reality }: { reality: string }) {
  return (
    <section className="rounded-2xl border border-amber-100 bg-[linear-gradient(180deg,#fffdf7_0%,#fafaf9_100%)] p-6 shadow-sm">
      <SectionHeading title="이 직업의 현실" />
      <p className="mt-4 break-keep text-base leading-8 text-neutral-700">{reality}</p>
    </section>
  );
}

function WorksList({ works }: Pick<Job, "works">) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <SectionHeading title="관련 작품·인물" />
      <div className="mt-4 flex flex-col gap-3">
        {works.map((work) => (
          <article
            key={`${work.title}-${work.type}`}
            className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4"
          >
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span aria-hidden="true">🎬</span>
                <h3 className="text-sm font-semibold text-neutral-950">{work.title}</h3>
              </div>
              <p className="text-xs font-medium text-neutral-500">{work.type}</p>
              <p className="break-keep text-sm leading-7 text-neutral-700">{work.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PreparationGuide({ job }: { job: Job }) {
  const sections = [
    { title: "학교에서", emoji: "📚", items: job.preparation.school },
    { title: "혼자서", emoji: "🏠", items: job.preparation.self },
    { title: "관련 전공", emoji: "🎓", items: job.preparation.major },
  ];

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <SectionHeading title="준비 방법" />
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {sections.map((section) => (
          <article key={section.title} className="rounded-2xl bg-neutral-50 p-4">
            <div className="flex items-center gap-2">
              <span aria-hidden="true">{section.emoji}</span>
              <h3 className="text-sm font-semibold text-neutral-950">{section.title}</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {section.items.map((item) => (
                <li key={item} className="break-keep text-sm leading-7 text-neutral-700">
                  • {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-bold text-neutral-950">
      <span className="text-neutral-900">▍</span>
      <span>{title}</span>
    </h2>
  );
}

function formatSummary(summary: string): string {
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
