"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { theme } from "@/lib/theme";
import { normalizeBibleReference } from "@/lib/bible-parser";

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
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <PageBanner
        pageName="성경 검색"
        title="성경 검색"
        description="구절을 검색하고 번역본, 원어, 관련 구절, 해석과 웨슬리 주해까지 한 화면에서 살펴보세요"
        category="경건"
      />
      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {/* Content */}

      {/* Mode & Version Selector */}
      <div
        style={{
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <div style={{ display: "flex", gap: theme.spacing.md, marginBottom: theme.spacing.xl, flexWrap: "wrap", alignItems: "center" }}>
          <button
            onClick={() => {
              setMode("lookup");
              setResults([]);
              setError("");
            }}
            style={{
              padding: `0 ${theme.spacing.lg}`,
              height: "44px",
              borderRadius: theme.borderRadius.sm,
              border: 0,
              background: mode === "lookup" ? theme.colors.primary : theme.colors.border,
              color: mode === "lookup" ? theme.colors.cardBg : theme.colors.text,
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
            }}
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
            style={{
              padding: `0 ${theme.spacing.lg}`,
              height: "44px",
              borderRadius: theme.borderRadius.sm,
              border: 0,
              background: mode === "recommend" ? theme.colors.primary : theme.colors.border,
              color: mode === "recommend" ? theme.colors.cardBg : theme.colors.text,
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
            }}
          >
            <span>💡</span>
            <span>상황별 추천</span>
          </button>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: theme.spacing.md }}>
            <label style={{ fontSize: "14px", fontWeight: 500, color: theme.colors.text }}>번역본:</label>
            <select
              value={version}
              onChange={(e) => setVersion(e.target.value as "sample" | "krv" | "kjv")}
              style={{
                padding: `8px ${theme.spacing.md}`,
                borderRadius: theme.borderRadius.sm,
                border: `1px solid ${theme.colors.border}`,
                fontSize: "14px",
                background: theme.colors.cardBg,
                color: theme.colors.text,
                cursor: "pointer",
              }}
            >
              <option value="krv">개역한글 (KRV)</option>
              <option value="kjv">King James Version (KJV)</option>
              <option value="sample">샘플 (테스트용)</option>
            </select>
          </div>
        </div>

        {/* Input Area */}
        <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          {mode === "lookup" ? (
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: theme.spacing.md }}>
                구절 주소
              </label>
              <input
                type="text"
                placeholder='예: "요 3:16", "John 3:16-18", "시 23"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                style={{
                  width: "100%",
                  padding: `0 ${theme.spacing.md}`,
                  height: "44px",
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "14px",
                  boxSizing: "border-box",
                }}
              />
            </div>
          ) : (
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: theme.spacing.md }}>
                상황이나 질문
              </label>
              <textarea
                placeholder='예: "기도하는 법을 알고 싶어요", "낙심한 청년에게 줄 말씀"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={3}
                style={{
                  width: "100%",
                  padding: theme.spacing.md,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "14px",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                }}
              />
            </div>
          )}

          <button
            onClick={mode === "lookup" ? handleLookup : handleRecommend}
            disabled={loading}
            style={{
              width: "100%",
              height: "44px",
              background: theme.colors.primary,
              color: theme.colors.cardBg,
              border: 0,
              borderRadius: theme.borderRadius.md,
              fontSize: "14px",
              fontWeight: 500,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: theme.spacing.md }}>
                <span>⏳</span> 구절 찾는 중...
              </span>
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
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: theme.spacing.md,
            padding: `14px 18px`,
            background: "#FEE2E2",
            border: `1px solid #FECACA`,
            borderRadius: theme.borderRadius.sm,
            color: "#991B1B",
          }}
        >
          <AlertCircle size={18} style={{ flex: "none", marginTop: "1px" }} />
          <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6 }}>
            {error}
          </p>
        </div>
      )}

      {/* Results */}
      <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
        {results.length > 0 && (
          <p style={{ margin: 0, fontSize: "14px", fontWeight: 500, color: theme.colors.textSecondary }}>
            {results.length}개의 결과
          </p>
        )}

        {results.map((result, idx) => (
          <div
            key={idx}
            style={{
              background: theme.colors.cardBg,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.xl,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: theme.spacing.md,
              }}
            >
              <div
                style={{
                  fontWeight: 500,
                  fontSize: "16px",
                  color: theme.colors.primary,
                }}
              >
                {result.reference}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  background: theme.colors.success,
                  color: theme.colors.cardBg,
                  padding: "4px 8px",
                  borderRadius: theme.borderRadius.sm,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <CheckCircle size={12} />
                원문 검증됨
              </div>
            </div>

            <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.7, color: theme.colors.text, marginBottom: theme.spacing.md }}>
              {"text" in result ? result.text : ""}
            </p>

            {"reason" in result && (
              <div
                style={{
                  fontSize: "13px",
                  color: theme.colors.textSecondary,
                  background: theme.colors.hoverBg,
                  padding: theme.spacing.md,
                  borderRadius: theme.borderRadius.sm,
                }}
              >
                <span style={{ fontWeight: 500 }}>추천 이유:</span> {result.reason}
              </div>
            )}

            {!("reason" in result) && (
              <div style={{ fontSize: "12px", color: theme.colors.textSecondary }}>
                <span style={{ fontWeight: 500 }}>버전:</span> {result.version}
              </div>
            )}
          </div>
        ))}

        {!loading && results.length === 0 && !error && (
          <div style={{ textAlign: "center", padding: "48px", color: theme.colors.textSecondary }}>
            구절을 검색하거나 추천을 요청해보세요
          </div>
        )}
      </div>

      {/* Info Box */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: theme.spacing.md,
          padding: `14px 18px`,
          background: theme.colors.hoverBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.sm,
          fontSize: "13px",
          color: theme.colors.text,
          lineHeight: 1.6,
        }}
      >
        <span style={{ flex: "none" }}>💡</span>
        <p style={{ margin: 0 }}>
          <strong style={{ fontWeight: 600 }}>팁:</strong> 구절 찾기에서는 "요 3:16", "시 23", "John 3:16-18" 등의 형식을 사용하실 수 있습니다.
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
