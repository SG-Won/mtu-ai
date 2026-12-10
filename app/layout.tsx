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
      <body className="min-h-full flex flex-col bg-gradient-to-b from-slate-50 to-white">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-lg border-b-4 border-blue-600">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* Top Bar with Logo */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-blue-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-blue-900 text-xl shadow-md">
                  🎓
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">감신 AI</h1>
                  <p className="text-xs text-blue-200">목회·연구 도우미 프로토타입</p>
                </div>
              </div>
              <div className="text-right text-xs text-blue-200">
                <p>감리교신학대학교</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex gap-8 text-sm font-medium">
              <Link
                href="/"
                className="text-blue-100 hover:text-white transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-300 relative group"
              >
                🏠 홈
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/bible"
                className="text-blue-100 hover:text-white transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-300 relative group"
              >
                📖 성경 검색
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/sermon"
                className="text-blue-100 hover:text-white transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-300 relative group"
              >
                ✝️ 설교 도우미
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/wesley"
                className="text-blue-100 hover:text-white transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-300 relative group"
              >
                🤔 웨슬리 Q&A
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/roadmap"
                className="text-blue-100 hover:text-white transition-colors duration-200 pb-2 border-b-2 border-transparent hover:border-blue-300 relative group"
              >
                🗺️ 로드맵
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-blue-900 to-indigo-900 text-blue-100 text-sm py-8 mt-16 border-t-4 border-blue-600">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-3 gap-8 mb-6">
              <div>
                <p className="font-semibold text-white mb-2">감신 AI</p>
                <p className="text-xs text-blue-200">경건·학문·실천</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">주의사항</p>
                <p className="text-xs text-blue-200">
                  AI 초안은 묵상과 준비를 돕는 자료입니다.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">문의</p>
                <p className="text-xs text-blue-200">
                  감리교신학대학교 AI 연구팀
                </p>
              </div>
            </div>
            <div className="border-t border-blue-700 pt-6 text-center text-xs text-blue-300">
              <p>© 2026 Gamsin AI Research Lab. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
