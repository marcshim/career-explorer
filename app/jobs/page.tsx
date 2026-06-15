import { getAllJobs, getJobTagHighlights } from "@/lib/jobs";
import JobsBrowser from "./jobs-browser";

const jobs = getAllJobs().map((job) => ({
  ...job,
  highlights: getJobTagHighlights(job),
}));

export default function JobsPage() {
  return (
    <main className="flex flex-col gap-8 py-2">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium text-neutral-500">전체 직업 둘러보기</p>
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          22개의 직업을
          <br />
          천천히 둘러보세요
        </h1>
        <p className="max-w-2xl break-keep text-base leading-relaxed text-neutral-700">
          추천 결과가 아니어도 괜찮아요. 마음이 가는 직업을 눌러서 실제 하는 일,
          힘든 점, 준비 방법까지 직접 비교해볼 수 있어요.
        </p>
      </header>

      <JobsBrowser jobs={jobs} />
    </main>
  );
}
