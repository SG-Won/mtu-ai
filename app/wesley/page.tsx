"use client";

import { useState } from "react";
import { theme } from "@/lib/theme";

const exampleQuestions = [
  "웨슬리가 말한 성화란?",
  "은총의 수단은 무엇인가?",
  "그리스도인의 완전이란?",
];

export default function WesleyPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [cacheStats, setCacheStats] = useState<{ read: number; creation: number } | null>(null);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setResponse("");
    setCacheStats(null);

    try {
      const res = await fetch("/api/wesley", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
      });

      const data = await res.json();
      setResponse(data.response || "");
      setCacheStats(data.cacheStats || null);
    } catch (err) {
      setResponse("오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleExampleQuestion = (q: string) => {
    setQuestion(q);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
      {/* Header */}
      <div>
        <h1 style={{ margin: 0, fontSize: "32px", fontWeight: 500, color: theme.colors.text }}>
          웨슬리 Q&A
        </h1>
        <p
          style={{
            margin: `${theme.spacing.md} 0 0`,
            fontSize: "15px",
            color: theme.colors.textSecondary,
          }}
        >
          존 웨슬리의 표준설교를 바탕으로 신학적 질문에 답변드립니다
        </p>
      </div>

      {/* Question Input */}
      <div
        style={{
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: theme.spacing.md }}>
          질문하기
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="웨슬리 신학에 대해 궁금한 점을 물어보세요..."
          rows={4}
          style={{
            width: "100%",
            padding: theme.spacing.md,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            fontSize: "14px",
            boxSizing: "border-box",
            fontFamily: "inherit",
            marginBottom: theme.spacing.md,
          }}
        />
        <button
          onClick={handleAsk}
          disabled={loading || !question.trim()}
          style={{
            width: "100%",
            height: "44px",
            background: theme.colors.primary,
            color: theme.colors.cardBg,
            border: 0,
            borderRadius: theme.borderRadius.md,
            fontSize: "14px",
            fontWeight: 500,
            cursor: loading || !question.trim() ? "not-allowed" : "pointer",
            opacity: loading || !question.trim() ? 0.6 : 1,
          }}
        >
          {loading ? "답변 생성 중..." : "질문하기"}
        </button>
      </div>

      {/* Example Questions */}
      <div
        style={{
          background: theme.colors.orange.light,
          border: `1px solid #FFD4A3`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <h3 style={{ margin: "0 0 12px", fontSize: "16px", fontWeight: 500, color: theme.colors.text }}>
          예시 질문
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          {exampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleExampleQuestion(q)}
              style={{
                textAlign: "left",
                padding: `12px 16px`,
                borderRadius: theme.borderRadius.md,
                background: theme.colors.cardBg,
                border: `1px solid ${theme.colors.orange.primary}`,
                color: theme.colors.text,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Response */}
      {response && (
        <div
          style={{
            background: theme.colors.cardBg,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.xl,
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing.md,
          }}
        >
          <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>답변</h3>
          <div
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: theme.colors.text,
              whiteSpace: "pre-wrap",
              maxHeight: "400px",
              overflowY: "auto",
            }}
          >
            {response}
          </div>

          {cacheStats && (
            <div
              style={{
                fontSize: "12px",
                color: theme.colors.textSecondary,
                paddingTop: theme.spacing.md,
                borderTop: `1px solid ${theme.colors.border}`,
              }}
            >
              <span style={{ fontFamily: "monospace" }}>
                💾 캐시 읽기: {cacheStats.read.toLocaleString()} tokens
              </span>
            </div>
          )}
        </div>
      )}

      {!response && !loading && (
        <div style={{ textAlign: "center", padding: "48px", color: theme.colors.textSecondary }}>
          위의 예시 질문 중 하나를 선택하거나, 직접 질문을 입력해보세요
        </div>
      )}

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
          lineHeight: 1.6,
        }}
      >
        <span style={{ flex: "none" }}>ℹ️</span>
        <p style={{ margin: 0 }}>
          <strong style={{ fontWeight: 600 }}>참고:</strong> 답변은 존 웨슬리의 표준설교 문헌에 기반하며, 제공된 자료에 근거가 없는 경우 그대로 표시됩니다.
        </p>
      </div>
    </div>
  );
}
