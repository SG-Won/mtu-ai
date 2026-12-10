import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "감신 AI 목회·연구 도우미",
  description: "감리교신학대학교 학생, 교수진, 목회자를 위한 AI 서비스 시연용 프로토타입",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50">
        {/* Header */}
        <header className="bg-slate-900 text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold">감신 AI</h1>
                <p className="text-xs text-slate-300">시연용 프로토타입</p>
              </div>
            </div>
            {/* Navigation */}
            <nav className="flex gap-6 text-sm font-medium">
              <Link
                href="/"
                className="hover:text-slate-200 transition pb-2 border-b-2 border-transparent hover:border-slate-200"
              >
                홈
              </Link>
              <Link
                href="/bible"
                className="hover:text-slate-200 transition pb-2 border-b-2 border-transparent hover:border-slate-200"
              >
                성경 검색
              </Link>
              <Link
                href="/sermon"
                className="hover:text-slate-200 transition pb-2 border-b-2 border-transparent hover:border-slate-200"
              >
                설교 도우미
              </Link>
              <Link
                href="/wesley"
                className="hover:text-slate-200 transition pb-2 border-b-2 border-transparent hover:border-slate-200"
              >
                웨슬리 Q&A
              </Link>
              <Link
                href="/roadmap"
                className="hover:text-slate-200 transition pb-2 border-b-2 border-transparent hover:border-slate-200"
              >
                로드맵
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-slate-800 text-slate-300 text-sm py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>
              AI 초안은 묵상과 준비를 돕는 자료입니다. 설교자의 기도와 연구로
              완성해 주세요.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
