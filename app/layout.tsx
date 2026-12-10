import type { Metadata } from "next";
import { Rubik, Noto_Sans_KR } from "next/font/google";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";
import { theme } from "@/lib/theme";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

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
    <html lang="ko" className={`${rubik.variable} ${notoSansKr.variable}`}>
      <head>
        <style>{`
          body {
            margin: 0;
            padding: 0;
            font-family: 'Rubik', 'Noto Sans KR', sans-serif;
            color: ${theme.colors.text};
            font-size: 14px;
          }
          a {
            color: ${theme.colors.primary};
          }
          a:hover {
            color: ${theme.colors.blue.dark};
          }
        `}</style>
      </head>
      <body
        style={{
          minHeight: "100vh",
          background: theme.colors.background,
          margin: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "stretch",
            flex: 1,
          }}
        >
          <Sidebar />

          <main
            style={{
              flex: "999 1 560px",
              minWidth: 0,
              padding: theme.spacing["2xl"],
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                maxWidth: "1120px",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: theme.spacing.xl,
              }}
            >
              {children}
            </div>
          </main>
        </div>

        <div
          style={{
            padding: `${theme.spacing.xl} ${theme.spacing["2xl"]}`,
            background: theme.colors.cardBg,
          }}
        >
          <div
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
            }}
          >
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
