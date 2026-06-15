"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getJobVisual } from "@/lib/result-story";
import type { Job } from "@/lib/types";

const filters = [
  { label: "전체", value: "all" },
  { label: "창작", value: "창작" },
  { label: "분석", value: "분석" },
  { label: "공감", value: "공감" },
  { label: "도전", value: "도전성" },
] as const;

export default function JobsBrowser({
  jobs,
}: {
  jobs: Array<Job & { highlights: string[] }>;
}) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["value"]>("all");

  const filteredJobs = useMemo(() => {
    if (activeFilter === "all") return jobs;
    return jobs.filter((job) => Number(job.tags[activeFilter] ?? 0) > 0);
  }, [activeFilter, jobs]);

  return (
    <>
      <section className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={[
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                isActive
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-900",
              ].join(" ")}
            >
              {filter.label}
            </button>
          );
        })}
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filteredJobs.map((job) => {
          const visual = getJobVisual(job.id);

          return (
            <Link
              key={job.id}
              href={`/jobs/${job.id}`}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-neutral-400"
            >
              <div
                className="relative aspect-square overflow-hidden border-b border-neutral-200 bg-neutral-100"
                style={{ background: visual.background }}
              >
                {visual.imagePath && (
                  <Image
                    src={visual.imagePath}
                    alt={job.title}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-4">
                  <span className="self-start rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm backdrop-blur">
                    {job.category}
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-semibold text-white/85">{visual.scene}</p>
                    <h2 className="break-keep text-2xl font-bold text-white">
                      {job.title}
                    </h2>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 p-5">
                <p className="break-keep text-sm leading-relaxed text-neutral-700">
                  {job.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-semibold text-neutral-900">
                  자세히 보기 →
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
