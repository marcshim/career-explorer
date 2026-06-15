import type { Metadata } from "next";
import SharedHeader from "@/components/shared-header";
import { classicMintTheme } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "직업 탐험가",
  description:
    "성격 검사가 아닌, 작품으로 떠나는 직업 탐험. 8문항으로 나에게 맞는 직업을 찾아봐요.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={`${classicMintTheme.bg} ${classicMintTheme.text}`}>
        <SharedHeader />
        <div className="mx-auto max-w-[960px] px-5 py-8 md:py-12">{children}</div>
      </body>
    </html>
  );
}
