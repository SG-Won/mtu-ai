"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { theme } from "@/lib/theme";
import { normalizeBibleReference } from "@/lib/bible-parser";
import styles from "./page.module.css";

interface VerseResult {
  reference: string;
  text: string;
  version: string;
}

interface RecommendationResult {
  reference: string;
  reason: string;
}

function BiblePageContent() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"lookup" | "recommend">("lookup");
  const [version, setVersion] = useState<"sample" | "krv" | "kjv">("krv");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<VerseResult[] | RecommendationResult[]>([]);
  const [error, setError] = useState("");

  // Handle initial query from URL
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setInput(q);
      setMode("lookup");
      // Trigger search after state is set
      performLookup(q);
    }
  }, [searchParams]);

  const performLookup = async (queryInput: string) => {
    if (!queryInput.trim()) {
      setError("구절 주소를 입력해주세요");
      return;
    }

    // 성경 참조 정규화
    const normalized = normalizeBibleReference(queryInput.trim());

    setError("");
    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("/api/bible", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "lookup",
          input: normalized,
          version,
        }),
      });

      const data = await response.json();

      if (data.errors && data.errors.length > 0 && (!data.verses || data.verses.length === 0)) {
        // 더 친절한 에러 메시지로 변환
        const errorMsg = `검색하신 구절 ${normalized}는 성경에 없습니다. 구절을 다시한번 확인해 주세요`;
        setError(errorMsg);
      } else {
        setResults(data.verses || []);
      }
    } catch (err: any) {
      setError(err.message || "오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = async () => {
    performLookup(input);
  };

  const handleRecommend = async () => {
    if (!input.trim()) {
      setError("상황이나 질문을 입력해주세요");
      return;
    }

    setError("");
    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("/api/bible", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "recommend",
          input: input.trim(),
          version,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResults(data);
      }
    } catch (err: any) {
      setError(err.message || "오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (mode === "lookup") {
        handleLookup();
      } else {
        handleRecommend();
      }
    }
  };

  return (
    <div className={styles.container}>
      <PageBanner
        pageName="성경 검색"
        title="성경 검색"
        description="구절을 검색하고 번역본, 원어, 관련 구절, 해석과 웨슬리 주해까지 한 화면에서 살펴보세요"
        category="경건"
      />
      <div className={styles.contentWrapper}>
        {/* Mode & Version Selector */}
        <div className={styles.selectorCard}>
          <div className={styles.selectorRow}>
            <button
              onClick={() => {
                setMode("lookup");
                setResults([]);
                setError("");
              }}
              className={`${styles.modeButton} ${mode === "lookup" ? styles.modeButtonActive : styles.modeButtonInactive}`}
            >
              <span>📍</span>
              <span>구절 찾기</span>
            </button>
            <button
              onClick={() => {
                setMode("recommend");
                setResults([]);
                setError("");
              }}
              className={`${styles.modeButton} ${mode === "recommend" ? styles.modeButtonActive : styles.modeButtonInactive}`}
            >
              <span>💡</span>
              <span>상황별 추천</span>
            </button>
            <div className={styles.versionSelector}>
              <label className={styles.versionLabel}>번역본:</label>
              <select
                value={version}
                onChange={(e) => setVersion(e.target.value as "sample" | "krv" | "kjv")}
                className={styles.versionSelect}
              >
                <option value="krv">개역한글 (KRV)</option>
                <option value="kjv">King James Version (KJV)</option>
                <option value="sample">샘플 (테스트용)</option>
              </select>
            </div>
          </div>

          {/* Input Area */}
          <div className={styles.inputArea}>
            {mode === "lookup" ? (
              <div>
                <label className={styles.inputLabel}>
                  구절 주소
                </label>
                <input
                  type="text"
                  placeholder='예: "요 3:16", "John 3:16-18", "시 23"'
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className={styles.inputField}
                />
              </div>
            ) : (
              <div>
                <label className={styles.inputLabel}>
                  상황이나 질문
                </label>
                <textarea
                  placeholder='예: "기도하는 법을 알고 싶어요", "낙심한 청년에게 줄 말씀"'
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={3}
                  className={styles.textareaField}
                />
              </div>
            )}

            <button
              onClick={mode === "lookup" ? handleLookup : handleRecommend}
              disabled={loading}
              className={styles.submitButton}
            >
              {loading ? (
                <>
                  <span>⏳</span> 구절 찾는 중...
                </>
              ) : mode === "lookup" ? (
                "검색하기"
              ) : (
                "추천 받기"
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className={styles.errorBox}>
            <AlertCircle size={18} className={styles.errorIcon} />
            <p className={styles.errorText}>
              {error}
            </p>
          </div>
        )}

        {/* Results */}
        <div className={styles.resultsContainer}>
          {results.length > 0 && (
            <p className={styles.resultCount}>
              {results.length}개의 결과
            </p>
          )}

          {results.map((result, idx) => (
            <div
              key={idx}
              className={styles.resultCard}
            >
              <div className={styles.resultCardHeader}>
                <div className={styles.resultReference}>
                  {result.reference}
                </div>
                <div className={styles.resultBadge}>
                  <CheckCircle size={12} />
                  원문 검증됨
                </div>
              </div>

              <p className={styles.resultText}>
                {"text" in result ? result.text : ""}
              </p>

              {"reason" in result && (
                <div className={styles.resultReason}>
                  <span style={{ fontWeight: 500 }}>추천 이유:</span> {result.reason}
                </div>
              )}

              {!("reason" in result) && (
                <div className={styles.resultVersion}>
                  <span style={{ fontWeight: 500 }}>버전:</span> {result.version}
                </div>
              )}
            </div>
          ))}

          {!loading && results.length === 0 && !error && (
            <div className={styles.emptyState}>
              구절을 검색하거나 추천을 요청해보세요
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className={styles.infoBox}>
          <span className={styles.infoIcon}>💡</span>
          <p className={styles.infoText}>
            <strong className={styles.infoBold}>팁:</strong> 구절 찾기에서는 "요 3:16", "시 23", "John 3:16-18" 등의 형식을 사용하실 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BiblePage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <BiblePageContent />
    </Suspense>
  );
}
