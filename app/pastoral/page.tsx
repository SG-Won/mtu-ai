"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, RefreshCw, Loader2, AlertCircle } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Notice } from "@/components/ui/Notice";
import { Chip } from "@/components/ui/Chip";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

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
  const isInitialMount = useRef(true);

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
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    generatePrayer();
  }, [selectedSituation, selectedTone]);

  const handleCopy = () => {
    navigator.clipboard.writeText(prayer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.container}>
      <PageBanner
        pageName="목양 도우미"
        title="목양 도우미"
        description="심방, 병상, 장례, 결혼처럼 갑자기 필요한 순간에 맞는 말씀과 기도문 초안을 바로 준비하세요"
        category="실천"
      />

      <div className={styles.contentWrapper}>
        {/* Situation Selection */}
        <section className={styles.situationSection}>
          <h2 className={styles.situationTitle}>
            어떤 상황인가요?
          </h2>
          <div className={styles.situationGrid}>
            {situations.map((sit: any) => (
              <button
                key={sit.id}
                onClick={() => setSelectedSituation(sit.id)}
                className={`${styles.situationButton} ${selectedSituation === sit.id ? styles.situationButtonActive : ""}`}
              >
                <div className={styles.situationButtonLabel}>{sit.label}</div>
                <div
                  className={`${styles.situationButtonHint} ${selectedSituation === sit.id ? styles.situationButtonHintActive : ""}`}
                >
                  {sit.hint}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Recommended Verses */}
          <section className={styles.versesSection}>
            <div className={styles.versesSectionHeader}>
              <h2 className={styles.versesSectionTitle}>
                추천 본문 · {current.label}
              </h2>
              <SourceBadge type="본문" />
            </div>
            <ul className={styles.versesList}>
              {current.refs.map((r, idx) => (
                <li
                  key={idx}
                  className={styles.verseItem}
                  style={{
                    borderBottom: idx < current.refs.length - 1 ? `1px solid ${theme.colors.borderList}` : "none",
                  }}
                >
                  <span className={styles.verseReference}>
                    {r.ref}
                  </span>
                  <span className={styles.verseWhy}>
                    {r.why}
                  </span>
                  <a
                    href={`/bible?q=${encodeURIComponent(r.ref)}`}
                    className={styles.verseLink}
                  >
                    본문 보기 →
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Prayer Draft */}
          <section className={styles.prayerSection}>
            <div className={styles.prayerSectionHeader}>
              <h2 className={styles.prayerSectionTitle}>
                기도문 초안
              </h2>
              <SourceBadge type="AI 초안" />
            </div>

            <div className={styles.prayerContent}>
              {/* Tone Selection */}
              <div className={styles.toneRow}>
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
                <div className={styles.errorBox}>
                  <AlertCircle size={18} className={styles.errorIcon} />
                  <p className={styles.errorText}>{error}</p>
                </div>
              )}

              {/* Loading State */}
              {loading ? (
                <div className={styles.loadingBox}>
                  <Loader2 size={28} className={styles.loadingSpinner} />
                  <p className={styles.loadingText}>기도문을 작성 중입니다...</p>
                </div>
              ) : (
                <>
                  {/* Prayer Text */}
                  <p className={styles.prayerBox}>
                    {prayer}
                  </p>

                  {/* Suggestion */}
                  {suggestion && (
                    <div className={styles.suggestion}>
                      💡 {suggestion}
                    </div>
                  )}

                  {/* Actions */}
                  <div className={styles.prayerActions}>
                    <button
                      onClick={handleCopy}
                      disabled={!prayer}
                      className={`${styles.actionButton} ${!prayer ? styles.actionButtonDisabled : ""}`}
                    >
                      <Copy size={16} />
                      {copied ? "복사됨" : "복사하기"}
                    </button>
                    <button
                      onClick={generatePrayer}
                      disabled={loading}
                      className={`${styles.actionButtonSecondary} ${loading ? styles.actionButtonSecondaryDisabled : ""}`}
                    >
                      <RefreshCw size={16} className={loading ? styles.spinning : ""} />
                      다시 쓰기
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        {/* Privacy Notice */}
        <Notice variant="info" title="개인정보 보호">
          성도의 이름, 병명, 가정 형편 같은 정보는 입력하지 마세요. 기도문에는 [성도 이름] 자리로
          표시되니 기도하실 때 직접 채워 주세요.
        </Notice>
      </div>
    </div>
  );
}
