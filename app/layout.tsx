import type { Metadata } from "next";
import { Rubik, Noto_Sans_KR } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { SideNav } from "@/components/layout/SideNav";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { AppFooter } from "@/components/layout/AppFooter";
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
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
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
          }
        `}</style>
      </head>
      <body style={{ background: theme.colors.background, margin: 0 }}>
        {/* Header */}
        <AppHeader />

        {/* Main Layout */}
        <div className="layout-wrapper">
          {/* Sidebar + Content Row */}
          <div className="layout-content">
            {/* Sidebar (desktop/tablet) */}
            <SideNav />

            {/* Main Content */}
            <main>
              <div className="main-content-wrapper">
                {children}
              </div>
              {/* Footer - mobile only, inside main for scrolling */}
              <div className="footer-mobile-only">
                <AppFooter />
              </div>
            </main>
          </div>

          {/* Footer - desktop only, full width at bottom */}
          <div className="footer-desktop-only">
            <AppFooter />
          </div>
        </div>

        {/* Mobile Tab Bar - fixed at bottom */}
        <MobileTabBar />
      </body>
    </html>
  );
}
