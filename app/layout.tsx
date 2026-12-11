import type { Metadata } from "next";
import { Rubik, Noto_Sans_KR } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { SideNav } from "@/components/layout/SideNav";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { AppFooter } from "@/components/layout/AppFooter";
import { theme } from "@/lib/theme";
import styles from "@/components/layout/RootLayout.module.css";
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
  description: "감리교신학대학교 학생, 교수진, 목회자를 위한 AI 서비스",
};

type LayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="ko" className={`${rubik.variable} ${notoSansKr.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          html, body {
            margin: 0;
            padding: 0;
            font-family: 'Rubik', 'Noto Sans KR', sans-serif;
            color: ${theme.colors.text};
            font-size: 14px;
            line-height: 1.5;
            overflow-x: hidden;
          }
          * {
            box-sizing: border-box;
          }
          a {
            color: ${theme.colors.primary};
            text-decoration: none;
          }
          a:hover {
            color: ${theme.colors.primaryHover};
          }
          button {
            font-family: inherit;
          }
          @media (max-width: 767px) {
            body {
              padding-bottom: 56px;
            }
            main {
              padding: ${theme.spacing.lg} ${theme.spacing.xl} !important;
            }
          }
        `}</style>
      </head>
      <body className={styles.body}>
        {/* Header */}
        <AppHeader />

        {/* Main Layout */}
        <div className={styles.mainLayoutContainer}>
          {/* Sidebar (desktop/tablet) */}
          <SideNav />

          {/* Main Content */}
          <main className={styles.mainContent}>
            <div className={styles.mainContentWrapper}>
              {children}
            </div>
          </main>
        </div>

        {/* Footer */}
        <AppFooter />

        {/* Mobile Tab Bar */}
        <MobileTabBar />
      </body>
    </html>
  );
}
