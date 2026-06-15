"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { classicMintTheme } from "@/lib/theme";

export default function SharedHeader() {
  const pathname = usePathname();
  const isResultPage = pathname === "/result";

  return (
    <header className={`border-b ${classicMintTheme.border} ${classicMintTheme.cardBg}`}>
      <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-neutral-950">
          <span aria-hidden="true" className="text-base">
            🧭
          </span>
          <span>직업 탐험가</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-neutral-600">
          <Link href="/jobs" className="transition hover:text-neutral-950">
            둘러보기
          </Link>
          {isResultPage && (
            <Link href="/quiz" className="transition hover:text-neutral-950">
              다시 풀기
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
