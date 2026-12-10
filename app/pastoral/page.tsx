"use client";

import { useState } from "react";
import { Copy, RefreshCw } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Notice } from "@/components/ui/Notice";
import { Chip } from "@/components/ui/Chip";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { theme } from "@/lib/theme";

// TODO(API): Replace with actual API call
const mockPastoralData = {
  situations: [
    {
      id: "visit",
      label: "심방",
      hint: "가정·직장 방문",
      refs: [
        { ref: "마 28:19-20", why: "선교 명령" },
        { ref: "고전 12:12-26", why: "지체의식" },
        { ref: "빌 2:1-4", why: "겸손과 사랑" },
      ],
    },
    {
      id: "sick",
      label: "병상",
      hint: "병원·투병 중",
      refs: [
        { ref: "시 23:4", why: "위로" },
        { ref: "고후 1:3-7", why: "환난 중 위로" },
        { ref: "약 5:14-15", why: "병자를 위한 기도" },
      ],
    },
    {
      id: "funeral",
      label: "장례",
      hint: "임종·입관·발인",
      refs: [
        { ref: "살전 4:13-18", why: "소망의 말씀" },
        { ref: "롬 8:35-39", why: "죽음을 넘은 사랑" },
        { ref: "요 11:25-26", why: "부활의 약속" },
      ],
    },
    {
      id: "wedding",
      label: "결혼",
      hint: "예식·축복",
      refs: [
        { ref: "창 2:24", why: "일체 됨" },
        { ref: "에 5:25-33", why: "남녀의 역할" },
        { ref: "고전 13:4-7", why: "사랑의 본질" },
      ],
    },
    {
      id: "comfort",
      label: "위로",
      hint: "상실·낙심·고난",
      refs: [
        { ref: "시 42:11", why: "소망을 가져라" },
        { ref: "빌 3:12-14", why: "기독교의 소망" },
        { ref: "고후 4:16-18", why: "영원한 관점" },
      ],
    },
    {
      id: "new",
      label: "새가족",
      hint: "등록·환영",
      refs: [
        { ref: "행 2:47", why: "공동체의 기쁨" },
        { ref: "요 1:12", why: "자녀됨의 기쁨" },
        { ref: "롬 12:9-15", why: "사랑의 계명" },
      ],
    },
  ],
  prayers: {
    visit: {
      warm: "[성도 이름]님을 뵐 수 있어 감사합니다. 주께서 이 가정 가운데 함께하시고, 모든 가족 위에 주의 사랑과 보호가 임하기를 기도합니다.",
      formal:
        "주 예수님의 이름으로 축복하옵니다. 이 가정이 주님의 사랑으로 충만하고, 모든 식구들이 하나님 나라의 백성으로 살아가기를 간구합니다.",
    },
    sick: {
      warm: "[성도 이름]님의 쾌유를 주께 간구합니다. 주의 긍휼과 치료의 손길이 임하시고, 이 고난 속에서도 주의 임재를 경험하시기를 원합니다.",
      formal:
        "하나님의 완전한 치유와 회복을 위해 중보합니다. 이 질병 가운데서도 주의 평강이 모든 염려를 지키고, 영혼의 건강함을 지켜 주시기를 간구합니다.",
    },
  },
};

export default function PastoralPage() {
  const [selectedSituation, setSelectedSituation] = useState("visit");
  const [selectedTone, setSelectedTone] = useState<"warm" | "formal">("warm");
  const [copied, setCopied] = useState(false);

  const current = mockPastoralData.situations.find((s) => s.id === selectedSituation)!;
  const prayer = mockPastoralData.prayers[selectedSituation as keyof typeof mockPastoralData.prayers]?.[selectedTone] || "";

  const handleCopy = () => {
    navigator.clipboard.writeText(prayer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <PageBanner
        pageName="목양 도우미"
        title="목양 도우미"
        description="심방, 병상, 장례, 결혼처럼 갑자기 필요한 순간에 맞는 말씀과 기도문 초안을 바로 준비하세요"
        category="실천"
      />

      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {/* Situation Selection */}
        <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: theme.colors.text }}>
            어떤 상황인가요?
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: theme.spacing.sm,
            }}
          >
            {mockPastoralData.situations.map((sit) => (
              <button
                key={sit.id}
                onClick={() => setSelectedSituation(sit.id)}
                style={{
                  minHeight: "72px",
                  padding: `${theme.spacing.lg} ${theme.spacing.md}`,
                  border: `1px solid ${selectedSituation === sit.id ? theme.colors.primary : theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  background: selectedSituation === sit.id ? theme.colors.primary : theme.colors.surface,
                  color: selectedSituation === sit.id ? theme.colors.surface : theme.colors.text,
                  font: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "15px", fontWeight: 600 }}>{sit.label}</div>
                <div
                  style={{
                    marginTop: "2px",
                    fontSize: "12px",
                    color: selectedSituation === sit.id ? theme.colors.onDeepMuted : theme.colors.textMuted,
                  }}
                >
                  {sit.hint}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: theme.spacing.xl,
            alignItems: "flex-start",
          }}
        >
          {/* Recommended Verses */}
          <section
            style={{
              flex: "1 1 340px",
              minWidth: 0,
              background: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              boxShadow: theme.shadow.card,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: theme.spacing.sm,
                padding: `16px 20px`,
                borderBottom: `1px solid ${theme.colors.border}`,
              }}
            >
              <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: theme.colors.text }}>
                추천 본문 · {current.label}
              </h2>
              <SourceBadge type="본문" />
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {current.refs.map((r, idx) => (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: `6px ${theme.spacing.lg}`,
                    padding: `14px 20px`,
                    borderBottom: idx < current.refs.length - 1 ? `1px solid ${theme.colors.borderList}` : "none",
                  }}
                >
                  <span
                    style={{
                      flex: "0 0 110px",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: theme.colors.primary,
                    }}
                  >
                    {r.ref}
                  </span>
                  <span style={{ flex: "1 1 160px", fontSize: "13px", color: theme.colors.textMuted }}>
                    {r.why}
                  </span>
                  <a
                    href={`/bible?q=${encodeURIComponent(r.ref)}`}
                    style={{
                      fontSize: "13px",
                      textDecoration: "none",
                      minHeight: "32px",
                      display: "inline-flex",
                      alignItems: "center",
                      color: theme.colors.primary,
                    }}
                  >
                    본문 보기 →
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Prayer Draft */}
          <section
            style={{
              flex: "1.4 1 420px",
              minWidth: 0,
              background: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              boxShadow: theme.shadow.card,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: theme.spacing.sm,
                padding: `16px 20px`,
                borderBottom: `1px solid ${theme.colors.border}`,
              }}
            >
              <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: theme.colors.text }}>
                기도문 초안
              </h2>
              <SourceBadge type="AI 초안" />
            </div>

            <div style={{ padding: theme.spacing.xl, display: "flex", flexDirection: "column", gap: theme.spacing.lg }}>
              {/* Tone Selection */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                {(["warm", "formal"] as const).map((tone) => (
                  <Chip
                    key={tone}
                    selected={selectedTone === tone}
                    onClick={() => setSelectedTone(tone)}
                  >
                    {tone === "warm" ? "따뜻하게" : "격식 있게"}
                  </Chip>
                ))}
              </div>

              {/* Prayer Text */}
              <p
                style={{
                  margin: 0,
                  padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
                  background: theme.colors.surfaceSoft,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "15px",
                  lineHeight: 1.85,
                  whiteSpace: "pre-line",
                  color: theme.colors.text,
                }}
              >
                {prayer}
              </p>

              {/* Actions */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                <button
                  onClick={handleCopy}
                  style={{
                    height: "40px",
                    padding: `0 16px`,
                    border: "none",
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.primary,
                    color: theme.colors.surface,
                    font: "inherit",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: theme.spacing.sm,
                  }}
                >
                  <Copy size={16} />
                  {copied ? "복사됨" : "복사하기"}
                </button>
                <button
                  style={{
                    height: "40px",
                    padding: `0 16px`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.surface,
                    color: theme.colors.text,
                    font: "inherit",
                    fontSize: "13px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: theme.spacing.sm,
                  }}
                >
                  <RefreshCw size={16} />
                  다시 쓰기
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Privacy Notice */}
        <Notice variant="warning" title="개인정보 보호">
          성도의 이름, 병명, 가정 형편 같은 정보는 입력하지 마세요. 기도문에는 [성도 이름] 자리로
          표시되니 기도하실 때 직접 채워 주세요.
        </Notice>
      </div>
    </div>
  );
}
