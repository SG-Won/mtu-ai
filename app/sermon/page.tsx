"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { theme } from "@/lib/theme";

export default function SermonPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    reference: "요 3:16",
    audience: "adult",
    duration: 25,
    season: "일반",
    emphasis: "은혜와 영생의 의미",
  });

  const [results, setResults] = useState({
    verses: null as any,
    research: "",
    messages: "",
    selectedMessage: "",
    outline: "",
    draft: "",
    application: "",
  });

  const steps = [
    { title: "본문 선택", description: "설교할 성경 구절을 입력하세요", icon: "📖" },
    { title: "대상 및 길이", description: "설교 대상과 예상 소요 시간을 선택하세요", icon: "👥" },
    { title: "절기 및 강조점", description: "교회력 절기와 강조할 부분을 선택하세요", icon: "⛪" },
    { title: "본문 연구", description: "AI가 본문의 역사적 배경과 핵심 단어를 분석합니다", icon: "🔍" },
    { title: "중심 메시지", description: "AI가 제안하는 핵심 명제 중 하나를 선택하세요", icon: "💡" },
    { title: "설교 개요", description: "서론-대지-결론의 구조를 작성합니다", icon: "📝" },
    { title: "설교 초안", description: "AI가 초안을 작성합니다", icon: "✍️" },
    { title: "적용과 기도", description: "적용과 기도문을 작성합니다", icon: "🙏" },
  ];

  const handleNext = async () => {
    setError("");

    if (currentStep === 0 && !formData.reference.trim()) {
      setError("구절을 입력해주세요");
      return;
    }

    if (currentStep < steps.length - 1) {
      if (currentStep === 2) await fetchResearch();
      else if (currentStep === 3) await fetchMessages();
      else if (currentStep === 4) await fetchOutline();
      else if (currentStep === 5) await fetchDraft();
      else if (currentStep === 6) await fetchApplication();

      setCurrentStep(currentStep + 1);
    }
  };

  const fetchResearch = async () => {
    setLoading(true);
    try {
      const verifyResponse = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 1,
          data: { reference: formData.reference },
        }),
      });

      const verifyData = await verifyResponse.json();
      if (!verifyData.success) {
        setError(verifyData.error);
        return;
      }

      setResults((prev) => ({ ...prev, verses: verifyData.verses }));

      const researchResponse = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 2,
          data: {
            reference: formData.reference,
            verses: verifyData.verses,
            audience: formData.audience,
            season: formData.season,
          },
        }),
      });

      const researchData = await researchResponse.json();
      setResults((prev) => ({ ...prev, research: researchData.research }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 3,
          data: {
            reference: formData.reference,
            research: results.research,
            audience: formData.audience,
          },
        }),
      });

      const data = await response.json();
      setResults((prev) => ({ ...prev, messages: data.messages }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchOutline = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 4,
          data: {
            reference: formData.reference,
            selectedMessage: results.selectedMessage,
            research: results.research,
          },
        }),
      });

      const data = await response.json();
      setResults((prev) => ({ ...prev, outline: data.outline }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchDraft = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 5,
          data: {
            reference: formData.reference,
            selectedMessage: results.selectedMessage,
            outline: results.outline,
            duration: formData.duration,
          },
        }),
      });

      const reader = response.body?.getReader();
      if (!reader) return;

      let draft = "";
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              draft += data.text;
              setResults((prev) => ({ ...prev, draft }));
            } catch (e) {}
          }
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplication = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 6,
          data: {
            selectedMessage: results.selectedMessage,
            draft: results.draft,
          },
        }),
      });

      const data = await response.json();
      setResults((prev) => ({ ...prev, application: data.application }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
      {/* Header */}
      <div>
        <h1 style={{ margin: 0, fontSize: "32px", fontWeight: 500, color: theme.colors.text }}>
          설교 준비 도우미
        </h1>
        <p
          style={{
            margin: `${theme.spacing.md} 0 0`,
            fontSize: "15px",
            color: theme.colors.textSecondary,
          }}
        >
          단계별 마법사로 AI의 도움을 받아 설교를 준비하세요
        </p>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <div style={{ display: "flex", gap: "4px", marginBottom: theme.spacing.xl }}>
          {steps.map((s, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: "8px",
                borderRadius: theme.borderRadius.sm,
                background: idx <= currentStep ? theme.colors.primary : theme.colors.border,
              }}
            />
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: theme.spacing.md }}>
            {steps[currentStep].icon}
          </div>
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 500, color: theme.colors.text }}>
            {steps[currentStep].title}
          </h2>
          <p
            style={{
              margin: `${theme.spacing.md} 0 0`,
              fontSize: "14px",
              color: theme.colors.textSecondary,
            }}
          >
            {steps[currentStep].description}
          </p>
          <p
            style={{
              margin: `${theme.spacing.md} 0 0`,
              fontSize: "12px",
              color: theme.colors.textTertiary,
            }}
          >
            {currentStep + 1} / {steps.length}
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          style={{
            padding: `14px 18px`,
            background: "#FEE2E2",
            border: `1px solid #FECACA`,
            borderRadius: theme.borderRadius.sm,
            color: "#991B1B",
            fontSize: "14px",
          }}
        >
          ❌ {error}
        </div>
      )}

      {/* Content */}
      <div
        style={{
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
          minHeight: "300px",
        }}
      >
        {currentStep === 0 && (
          <input
            type="text"
            placeholder='예: "요 3:16", "마 5:1-12"'
            value={formData.reference}
            onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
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
        )}

        {currentStep === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: theme.spacing.md }}>
                설교 대상
              </label>
              <select
                value={formData.audience}
                onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                style={{
                  width: "100%",
                  padding: `0 ${theme.spacing.md}`,
                  height: "44px",
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "14px",
                  boxSizing: "border-box",
                }}
              >
                <option value="adult">👨‍👩‍👧‍👦 장년부</option>
                <option value="youth">🎓 청년부</option>
                <option value="school">👧 교회학교</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: theme.spacing.md }}>
                예상 소요 시간: <span style={{ color: theme.colors.primary, fontSize: "16px" }}>{formData.duration}분</span>
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                style={{ width: "100%" }}
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
            <input
              type="text"
              placeholder='예: "부활절", "성탄절" (선택사항)'
              value={formData.season}
              onChange={(e) => setFormData({ ...formData, season: e.target.value })}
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
            <textarea
              placeholder='예: "은혜의 충분함", "믿음의 중요성" (선택사항)'
              value={formData.emphasis}
              onChange={(e) => setFormData({ ...formData, emphasis: e.target.value })}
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

        {currentStep > 2 && (
          <div
            style={{
              background: theme.colors.hoverBg,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.xl,
              maxHeight: "300px",
              overflowY: "auto",
              fontSize: "13px",
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
            }}
          >
            {loading ? (
              <div style={{ textAlign: "center", color: theme.colors.textSecondary }}>
                <div style={{ fontSize: "24px", marginBottom: theme.spacing.md }}>⏳</div>
                <p>처리 중입니다...</p>
              </div>
            ) : currentStep === 3 ? (
              results.research || "연구 중..."
            ) : currentStep === 4 ? (
              results.messages ? (
                <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
                  {results.messages.split("\n").map(
                    (msg: string, idx: number) =>
                      msg.trim() && (
                        <button
                          key={idx}
                          onClick={() => setResults({ ...results, selectedMessage: msg })}
                          style={{
                            textAlign: "left",
                            padding: theme.spacing.md,
                            borderRadius: theme.borderRadius.md,
                            border: `1px solid ${results.selectedMessage === msg ? theme.colors.primary : theme.colors.border}`,
                            background: results.selectedMessage === msg ? theme.colors.blue.light : theme.colors.cardBg,
                            cursor: "pointer",
                            color: theme.colors.text,
                            fontSize: "14px",
                          }}
                        >
                          {msg}
                        </button>
                      )
                  )}
                </div>
              ) : (
                "메시지 선택 중..."
              )
            ) : currentStep === 5 ? (
              results.outline || "개요 작성 중..."
            ) : currentStep === 6 ? (
              results.draft || "초안 작성 중..."
            ) : (
              results.application || "적용과 기도문 작성 중..."
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", gap: theme.spacing.md, justifyContent: "space-between" }}>
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0 || loading}
          style={{
            height: "44px",
            padding: "24px",
            borderRadius: theme.borderRadius.sm,
            border: `1px solid ${theme.colors.border}`,
            background: theme.colors.cardBg,
            color: theme.colors.text,
            fontSize: "14px",
            fontWeight: 500,
            cursor: currentStep === 0 || loading ? "not-allowed" : "pointer",
            opacity: currentStep === 0 || loading ? 0.5 : 1,
          }}
        >
          ← 이전
        </button>
        <button
          onClick={handleNext}
          disabled={loading || (currentStep === 4 && !results.selectedMessage)}
          style={{
            height: "44px",
            padding: "24px",
            borderRadius: theme.borderRadius.sm,
            border: 0,
            background: theme.colors.primary,
            color: theme.colors.cardBg,
            fontSize: "14px",
            fontWeight: 500,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
            display: "flex",
            alignItems: "center",
            gap: theme.spacing.md,
          }}
        >
          {loading ? "처리 중..." : currentStep === steps.length - 1 ? "완료 ✓" : "다음"}
          {!loading && currentStep < steps.length - 1 && <ChevronRight size={16} />}
        </button>
      </div>

      {/* Info */}
      <div
        style={{
          padding: `14px 18px`,
          background: theme.colors.hoverBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.sm,
          fontSize: "13px",
          lineHeight: 1.6,
        }}
      >
        <p style={{ margin: 0, marginBottom: "6px" }}>
          <strong style={{ fontWeight: 600 }}>💡 팁:</strong> 각 단계에서 AI가 생성한 내용을 수정하거나 개선할 수 있습니다.
        </p>
        <p style={{ margin: 0 }}>
          <strong style={{ fontWeight: 600 }}>⚠️ 주의:</strong> AI 초안은 설교자의 기도와 연구로 완성해야 합니다. 항상 성경을 꼼꼼히 확인하세요.
        </p>
      </div>
    </div>
  );
}
