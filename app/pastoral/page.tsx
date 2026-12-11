"use client";

import { useState, useEffect } from "react";
import { Copy, RefreshCw, Loader2, AlertCircle } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Notice } from "@/components/ui/Notice";
import { Chip } from "@/components/ui/Chip";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { theme } from "@/lib/theme";

const situations = [
  { id: "visit", label: "심방", hint: "가정·직장 방문", refs: [{ ref: "마 28:19-20", why: "선교 명령" }, { ref: "고전 12:12-26", why: "지체의식" }, { ref: "빌 2:1-4", why: "겸손과 사랑" }] },
  { id: "sick", label: "병상", hint: "병원·투병 중", refs: [{ ref: "시 23:4", why: "위로" }, { ref: "고후 1:3-7", why: "환난 중 위로" }, { ref: "약 5:14-15", why: "병자를 위한 기도" }] },
  { id: "funeral", label: "장례", hint: "임종·입관·발인", refs: [{ ref: "살전 4:13-18", why: "소망의 말씀" }, { ref: "롬 8:35-39", why: "죽음을 넘은 사랑" }, { ref: "요 11:25-26", why: "부활의 약속" }] },
  { id: "wedding", label: "결혼", hint: "예식·축복", refs: [{ ref: "창 2:24", why: "일체 됨" }, { ref: "에 5:25-33", why: "남녀의 역할" }, { ref: "고전 13:4-7", why: "사랑의 본질" }] },
  { id: "comfort", label: "위로", hint: "상실·낙심·고난", refs: [{ ref: "시 42:11", why: "소망을 가져라" }, { ref: "빌 3:12-14", why: "기독교의 소망" }, { ref: "고후 4:16-18", why: "영원한 관점" }] },
  { id: "new", label: "새가족", hint: "등록·환영", refs: [{ ref: "행 2:47", why: "공동체의 기쁨" }, { ref: "요 1:12", why: "자녀됨의 기쁨" }, { ref: "롬 12:9-15", why: "사랑의 계명" }] },
];

export default function PastoralPage() {
  const [selectedSituation, setSelectedSituation] = useState<"visit" | "sick" | "funeral" | "wedding" | "comfort" | "new">("visit");
  const [selectedTone, setSelectedTone] = useState<"warm" | "formal">("warm");
  const [prayer, setPrayer] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const current = situations.find((s) => s.id === selectedSituation)!;

  const generatePrayer = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/pastoral/generate-prayer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation: selectedSituation, tone: selectedTone }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "기도문 생성 실패");
      }

      const data = await response.json();
      setPrayer(data.prayer);
      setSuggestion(data.suggestion);
    } catch (err: any) {
      setError(err.message || "기도문 생성 중 오류 발생");
      setPrayer("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generatePrayer();
  }, [selectedSituation, selectedTone]);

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
            {situations.map((sit: any) => (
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

              {/* Error */}
              {error && (
                <div style={{ display: "flex", gap: theme.spacing.md, alignItems: "flex-start", padding: `12px 14px`, background: "#FEE2E2", border: `1px solid #FECACA`, borderRadius: theme.borderRadius.sm, color: "#991B1B", fontSize: "13px", lineHeight: 1.6 }}>
                  <AlertCircle size={18} style={{ flex: "none", marginTop: "1px" }} />
                  <p style={{ margin: 0 }}>{error}</p>
                </div>
              )}

              {/* Loading State */}
              {loading ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: theme.spacing.md, padding: `${theme.spacing.xl} ${theme.spacing.lg}`, background: theme.colors.surfaceSoft, borderRadius: theme.borderRadius.md }}>
                  <Loader2 size={28} style={{ color: theme.colors.primary, animation: "spin 1s linear infinite" }} />
                  <p style={{ margin: 0, fontSize: "14px", color: theme.colors.textMuted }}>기도문을 작성 중입니다...</p>
                </div>
              ) : (
                <>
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
                      minHeight: "80px",
                    }}
                  >
                    {prayer}
                  </p>

                  {/* Suggestion */}
                  {suggestion && (
                    <div style={{ fontSize: "12px", color: theme.colors.textMuted, fontStyle: "italic", paddingLeft: theme.spacing.md, borderLeft: `2px solid ${theme.colors.primary}`, paddingBottom: theme.spacing.sm }}>
                      💡 {suggestion}
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                    <button
                      onClick={handleCopy}
                      disabled={!prayer}
                      style={{
                        height: "40px",
                        padding: `0 16px`,
                        border: "none",
                        borderRadius: theme.borderRadius.md,
                        background: prayer ? theme.colors.primary : theme.colors.border,
                        color: theme.colors.surface,
                        font: "inherit",
                        fontSize: "13px",
                        fontWeight: 500,
                        cursor: prayer ? "pointer" : "not-allowed",
                        display: "flex",
                        alignItems: "center",
                        gap: theme.spacing.sm,
                        opacity: prayer ? 1 : 0.6,
                      }}
                    >
                      <Copy size={16} />
                      {copied ? "복사됨" : "복사하기"}
                    </button>
                    <button
                      onClick={generatePrayer}
                      disabled={loading}
                      style={{
                        height: "40px",
                        padding: `0 16px`,
                        border: `1px solid ${theme.colors.inputBorder}`,
                        borderRadius: theme.borderRadius.md,
                        background: theme.colors.surface,
                        color: theme.colors.text,
                        font: "inherit",
                        fontSize: "13px",
                        cursor: loading ? "not-allowed" : "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: theme.spacing.sm,
                        opacity: loading ? 0.6 : 1,
                      }}
                    >
                      <RefreshCw size={16} style={{ animation: loading ? "spin 1s linear infinite" : "none" }} />
                      다시 쓰기
                    </button>
                  </div>
                </>
              )}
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
