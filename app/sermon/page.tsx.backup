"use client";

import { useState, useEffect } from "react";
import { ChevronRight, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { theme } from "@/lib/theme";

type Mode = "topic" | "verse" | "lect" | "event" | "memo" | "series";

interface Topic {
  title: string;
  verseRef: string;
  why: string;
  selected?: boolean;
}

interface DraftData {
  title: string;
  bigIdea: string;
  passage: string;
  estMinutes: number;
  intro: string;
  points: Array<{ heading: string; verseRef: string; body: string }>;
  conclusion: string;
  preacherSlots: string[];
  evidence: Array<{ type: string; label: string; note: string; ref?: string }>;
  guide: Array<{ kind: string; text: string }>;
  aiGenerated: boolean;
}

const modes: Array<{ id: Mode; no: number; label: string; desc: string }> = [
  { id: "topic", no: 1, label: "주제로 시작", desc: "한 줄 주제만 쓰면 본문·초안·근거·가이드까지" },
  { id: "verse", no: 2, label: "본문으로 시작", desc: "구절을 넣으면 주제를 제안하고, 고른 주제로 초안" },
  { id: "lect", no: 3, label: "이번 주일 본문", desc: "교회력·성서정과 본문으로 바로 시작" },
  { id: "event", no: 4, label: "절기·행사 설교", desc: "성탄, 송구영신, 어버이주일 등 특별 예배" },
  { id: "memo", no: 5, label: "묵상 메모 정리", desc: "메모·음성·지난 원고를 설교 구조로" },
  { id: "series", no: 6, label: "시리즈 설교 계획", desc: "한 권의 책이나 주제를 여러 주로 나누기" },
];

export default function SermonPage() {
  const [mode, setMode] = useState<Mode>("verse");
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 입력값
  const [topicInput, setTopicInput] = useState("");
  const [verseInput, setVerseInput] = useState("사 61:1-3");
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [eventSelected, setEventSelected] = useState("성탄절");
  const [eventNote, setEventNote] = useState("");
  const [memoInput, setMemoInput] = useState("");
  const [seriesBook, setSeriesBook] = useState("빌립보서");
  const [seriesWeeks, setSeriesWeeks] = useState("4");
  const [seriesStart, setSeriesStart] = useState("");

  // 결과
  const [draft, setDraft] = useState<DraftData | null>(null);
  const [seriesPlan, setSeriesPlan] = useState<any>(null);
  const [showExpandedView, setShowExpandedView] = useState(false);
  const [exporting, setExporting] = useState(false);

  // 설교자 몫 & 수정 기능
  const [preacherSlotInputs, setPreacherSlotInputs] = useState<{ [key: number]: string }>({});
  const [preacherSlotEditing, setPreacherSlotEditing] = useState<{ [key: number]: boolean }>({});
  const [draftHistory, setDraftHistory] = useState<DraftData[]>([]);
  const [refining, setRefining] = useState(false);
  const [refiningMode, setRefiningMode] = useState("");
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null);
  const [sharingMaterial, setSharingMaterial] = useState<any>(null);
  const [showSharingModal, setShowSharingModal] = useState(false);
  const [generatingSharing, setGeneratingSharing] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get("mode") as Mode;
    if (modeParam && modes.some((m) => m.id === modeParam)) {
      setMode(modeParam);
    }
  }, []);

  // localStorage 복원
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("sermon_draft");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setDraft(parsed);
      } catch (e) {
        console.error("Failed to restore draft:", e);
      }
    }
  }, []);

  // 설교 수정 핸들러
  const handleRefine = async (mode: "shorter" | "easier" | "illustration" | "apply" | "children") => {
    if (!draft) return;
    setRefining(true);
    setRefiningMode(mode);
    setError("");

    try {
      // 히스토리에 현재 상태 저장
      setDraftHistory((prev) => [...prev.slice(-4), draft]);

      const response = await fetch("/api/sermon/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          intro: draft.intro,
          points: draft.points,
          conclusion: draft.conclusion,
          preacherSlot: preacherSlotInputs[0] || draft.preacherSlots[0] || "",
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "수정 실패");
      }

      const refined = await response.json();
      setDraft((prev) => (prev ? { ...prev, intro: refined.intro, points: refined.points, conclusion: refined.conclusion } : null));
    } catch (err: any) {
      setError(err.message || "설교 수정 중 오류가 발생했습니다");
      setDraftHistory((prev) => prev.slice(0, -1)); // 히스토리 롤백
    } finally {
      setRefining(false);
      setRefiningMode("");
    }
  };

  // 되돌리기
  const handleUndo = () => {
    if (draftHistory.length > 0) {
      const previous = draftHistory[draftHistory.length - 1];
      setDraft(previous);
      setDraftHistory((prev) => prev.slice(0, -1));
    }
  };

  // localStorage 저장
  const handleSave = () => {
    if (!draft) return;
    localStorage.setItem("sermon_draft", JSON.stringify(draft));
    setLastSavedTime(new Date());
    setTimeout(() => setLastSavedTime(null), 2000);
  };

  // 나눔 자료 생성
  const handleGenerateSharing = async () => {
    if (!draft) return;
    setGeneratingSharing(true);
    setError("");

    try {
      const response = await fetch("/api/sermon/sharing-material", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: draft.title,
          bigIdea: draft.bigIdea,
          intro: draft.intro,
          points: draft.points,
          conclusion: draft.conclusion,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "나눔 자료 생성 실패");
      }

      const material = await response.json();
      setSharingMaterial(material);
      setShowSharingModal(true);
    } catch (err: any) {
      setError(err.message || "나눔 자료 생성 중 오류가 발생했습니다");
    } finally {
      setGeneratingSharing(false);
    }
  };

  const handleSuggestTopics = async () => {
    if (!verseInput.trim()) {
      setError("구절을 입력해주세요");
      return;
    }
    setLoading(true);
    setError("");
    setTopics([]);
    setSelectedTopics([]);

    try {
      const response = await fetch("/api/sermon/suggest-topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passage: verseInput }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "주제 제안을 가져올 수 없습니다");
      }

      const data = await response.json();
      if (!data.topics || !Array.isArray(data.topics)) {
        throw new Error("유효하지 않은 응답 형식입니다");
      }
      setTopics(data.topics.map((t: any) => ({ ...t, selected: false })));
    } catch (err: any) {
      setError(err.message || "주제 제안을 가져올 수 없습니다");
      console.error("suggest-topics error:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTopic = (title: string) => {
    if (selectedTopics.includes(title)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== title));
    } else if (selectedTopics.length < 2) {
      setSelectedTopics([...selectedTopics, title]);
    }
  };

  const handleMakeDraft = async () => {
    setLoading(true);
    setError("");
    setShowResults(false);

    try {
      const payload: any = { mode };

      if (mode === "topic" && !topicInput.trim()) {
        setError("주제를 입력해주세요");
        setLoading(false);
        return;
      }
      if (mode === "topic") payload.topic = topicInput;

      if (mode === "verse") {
        if (!verseInput.trim()) {
          setError("구절을 입력해주세요");
          setLoading(false);
          return;
        }
        if (selectedTopics.length === 0) {
          setError("주제를 선택해주세요");
          setLoading(false);
          return;
        }
        payload.passage = verseInput;
        payload.topics = selectedTopics;
      }

      if (mode === "lect" && !verseInput.trim()) {
        setError("본문을 선택해주세요");
        setLoading(false);
        return;
      }
      if (mode === "lect") payload.passage = verseInput;

      if (mode === "event") payload.event = eventSelected;
      if (mode === "event" && eventNote.trim()) payload.congregationNote = eventNote;

      if (mode === "memo" && !memoInput.trim()) {
        setError("메모를 입력해주세요");
        setLoading(false);
        return;
      }
      if (mode === "memo") payload.memo = memoInput;

      if (mode === "series") {
        if (mode === "series") {
          const response = await fetch("/api/sermon/series", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              bookOrTheme: seriesBook,
              weeks: parseInt(seriesWeeks),
              startDate: seriesStart,
            }),
          });
          const data = await response.json();
          setSeriesPlan(data);
          setDraft(null);
          setShowResults(true);
          return;
        }
      }

      const response = await fetch("/api/sermon/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok) {
        setDraft(data);
        setSeriesPlan(null);
        setShowResults(true);
      } else {
        setError(data.error || "초안을 생성할 수 없습니다");
      }
    } catch (err: any) {
      setError(err.message || "오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <PageBanner
        pageName="설교 도우미"
        title="설교 도우미"
        description="주제나 본문 한 줄로 설교 초안과 성경적 근거, 다듬기 가이드를 한 번에 받아 보세요"
        category="실천"
      />

      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {/* 1. 시작 방법 선택 */}
        <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600 }}>어떻게 시작할까요?</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: theme.spacing.md,
            }}
          >
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setMode(m.id);
                  setShowResults(false);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: theme.spacing.sm,
                  padding: "14px 16px",
                  minHeight: "84px",
                  border: `1px solid ${mode === m.id ? theme.colors.primary : theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  background: mode === m.id ? theme.colors.primary : theme.colors.surface,
                  color: mode === m.id ? theme.colors.surface : theme.colors.text,
                  cursor: "pointer",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (mode !== m.id) {
                    e.currentTarget.style.borderColor = theme.colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (mode !== m.id) {
                    e.currentTarget.style.borderColor = theme.colors.border;
                  }
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: theme.borderRadius.sm,
                    background: mode === m.id ? "rgba(255,255,255,0.3)" : theme.colors.primaryTint,
                    color: mode === m.id ? theme.colors.surface : theme.colors.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  {m.no}
                </div>
                <div>
                  <p style={{ margin: "0 0 3px", fontSize: "15px", fontWeight: 600 }}>{m.label}</p>
                  <p style={{ margin: 0, fontSize: "12px", opacity: 0.8, lineHeight: 1.4 }}>{m.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 2. 입력 패널 */}
        <section
          style={{
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.lg,
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing.md,
          }}
        >
          {/* topic 모드 */}
          {mode === "topic" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <label style={{ fontSize: "14px", fontWeight: 600 }}>어떤 이야기를 전하고 싶으신가요?</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                <input
                  type="text"
                  placeholder="예: 슬픔 속에서도 기뻐할 수 있는 이유"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  style={{
                    flex: "1 1 320px",
                    minWidth: 0,
                    height: "48px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    fontSize: "14px",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  onClick={handleMakeDraft}
                  disabled={loading}
                  style={{
                    height: "48px",
                    padding: `0 ${theme.spacing.lg}`,
                    border: 0,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.primary,
                    color: theme.colors.surface,
                    cursor: loading ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "inherit",
                    opacity: loading ? 0.6 : 1,
                  }}
                >
                  {loading ? "생성 중..." : "초안 만들기"}
                </button>
              </div>
            </div>
          )}

          {/* verse 모드 */}
          {mode === "verse" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <label style={{ fontSize: "14px", fontWeight: 600 }}>설교할 본문을 넣어 주세요</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                <input
                  type="text"
                  placeholder="예: 사 61:1-3"
                  value={verseInput}
                  onChange={(e) => setVerseInput(e.target.value)}
                  style={{
                    flex: "1 1 320px",
                    minWidth: 0,
                    height: "48px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    fontSize: "14px",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  onClick={handleSuggestTopics}
                  disabled={loading}
                  style={{
                    height: "48px",
                    padding: `0 ${theme.spacing.lg}`,
                    border: `1px solid ${theme.colors.primary}`,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.surface,
                    color: theme.colors.primary,
                    cursor: loading ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "inherit",
                    opacity: loading ? 0.6 : 1,
                  }}
                >
                  {loading ? "로딩 중..." : "주제 제안받기"}
                </button>
              </div>

              {topics.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>이 본문에서 나올 수 있는 주제 (최대 2개 선택)</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: theme.spacing.sm }}>
                    {topics.map((t) => (
                      <button
                        key={t.title}
                        onClick={() => toggleTopic(t.title)}
                        style={{
                          display: "flex",
                          gap: theme.spacing.md,
                          padding: theme.spacing.md,
                          border: `1px solid ${selectedTopics.includes(t.title) ? theme.colors.primary : theme.colors.inputBorder}`,
                          borderRadius: theme.borderRadius.md,
                          background: selectedTopics.includes(t.title) ? theme.colors.primaryTint : theme.colors.surface,
                          cursor: "pointer",
                          fontSize: "13px",
                          fontFamily: "inherit",
                          textAlign: "left",
                        }}
                      >
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            minWidth: "20px",
                            borderRadius: "50%",
                            border: selectedTopics.includes(t.title) ? "none" : `1.5px solid ${theme.colors.inputBorder}`,
                            background: selectedTopics.includes(t.title) ? theme.colors.primary : "transparent",
                            color: theme.colors.surface,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "12px",
                          }}
                        >
                          {selectedTopics.includes(t.title) && "✓"}
                        </div>
                        <div>
                          <p style={{ margin: 0, fontWeight: 600 }}>{t.title}</p>
                          <p style={{ margin: "3px 0 0", fontSize: "12px", opacity: 0.7 }}>{t.why}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleMakeDraft}
                disabled={loading || selectedTopics.length === 0}
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: `0 ${theme.spacing.lg}`,
                  border: 0,
                  borderRadius: theme.borderRadius.md,
                  background: theme.colors.primary,
                  color: theme.colors.surface,
                  cursor: loading || selectedTopics.length === 0 ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  opacity: loading || selectedTopics.length === 0 ? 0.6 : 1,
                }}
              >
                {loading ? "생성 중..." : "선택한 주제로 초안 만들기"}
              </button>
            </div>
          )}

          {/* lect 모드 */}
          {mode === "lect" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <div>
                <p style={{ margin: 0, fontSize: "12px", color: theme.colors.textMuted }}>이번 주일 성서정과 (RCL · B년)</p>
                <p style={{ margin: "2px 0 0", fontSize: "16px", fontWeight: 600 }}>대림절 셋째 주일 · 기쁨의 주일 · 12월 13일</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: theme.spacing.sm }}>
                {["구약: 사 61:1-4,8-11", "시편: 시 126", "서신: 살전 5:16-24", "복음서: 요 1:6-8,19-28"].map((text, i) => (
                  <button
                    key={i}
                    onClick={() => setVerseInput(text.split(": ")[1])}
                    style={{
                      textAlign: "left",
                      minHeight: "56px",
                      padding: `10px ${theme.spacing.md}`,
                      border: `1px solid ${i === 0 ? theme.colors.primary : theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.md,
                      background: i === 0 ? theme.colors.primaryTint : theme.colors.surface,
                      cursor: "pointer",
                      fontSize: "13px",
                      fontFamily: "inherit",
                    }}
                  >
                    <p style={{ margin: 0, fontSize: "11px", color: i === 0 ? theme.colors.primary : theme.colors.textMuted }}>
                      {text.split(": ")[0]}
                    </p>
                    <p style={{ margin: "3px 0 0", fontSize: "14px", fontWeight: i === 0 ? 600 : 500 }}>
                      {text.split(": ")[1]}
                    </p>
                  </button>
                ))}
              </div>
              <button
                onClick={handleMakeDraft}
                disabled={loading}
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: `0 ${theme.spacing.lg}`,
                  border: 0,
                  borderRadius: theme.borderRadius.md,
                  background: theme.colors.primary,
                  color: theme.colors.surface,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "생성 중..." : "이 본문으로 초안 만들기"}
              </button>
            </div>
          )}

          {/* event 모드 */}
          {mode === "event" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>어떤 절기·행사 설교인가요?</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                {["성탄절", "송구영신", "신년 주일", "부활절", "어버이주일", "추수감사주일", "임직·창립 기념"].map((event) => (
                  <button
                    key={event}
                    onClick={() => setEventSelected(event)}
                    style={{
                      minHeight: "40px",
                      padding: `0 ${theme.spacing.md}`,
                      border: `1px solid ${eventSelected === event ? theme.colors.primary : theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.md,
                      background: eventSelected === event ? theme.colors.primary : theme.colors.surface,
                      color: eventSelected === event ? theme.colors.surface : theme.colors.text,
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 500,
                      fontFamily: "inherit",
                    }}
                  >
                    {event}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: theme.colors.textMuted }}>회중 상황 (선택)</label>
                <input
                  type="text"
                  placeholder="예: 올해 새로 등록한 가정이 많음"
                  value={eventNote}
                  onChange={(e) => setEventNote(e.target.value)}
                  style={{
                    height: "44px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    fontSize: "14px",
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <button
                onClick={handleMakeDraft}
                disabled={loading}
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: `0 ${theme.spacing.lg}`,
                  border: 0,
                  borderRadius: theme.borderRadius.md,
                  background: theme.colors.primary,
                  color: theme.colors.surface,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "생성 중..." : "초안 만들기"}
              </button>
            </div>
          )}

          {/* memo 모드 */}
          {mode === "memo" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <label style={{ fontSize: "14px", fontWeight: 600 }}>묵상하며 적어 둔 메모를 그대로 붙여 넣으세요</label>
              <textarea
                placeholder="생각나는 대로 적은 문장, 떠오른 구절, 성도와 나눈 이야기"
                value={memoInput}
                onChange={(e) => setMemoInput(e.target.value)}
                rows={5}
                style={{
                  width: "100%",
                  padding: theme.spacing.md,
                  border: `1px solid ${theme.colors.inputBorder}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "14px",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
              />
              <button
                onClick={handleMakeDraft}
                disabled={loading}
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: `0 ${theme.spacing.lg}`,
                  border: 0,
                  borderRadius: theme.borderRadius.md,
                  background: theme.colors.primary,
                  color: theme.colors.surface,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "생성 중..." : "설교 구조로 정리하기"}
              </button>
            </div>
          )}

          {/* series 모드 */}
          {mode === "series" && (
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: theme.spacing.md }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 500, color: theme.colors.textMuted }}>책 또는 주제</label>
                  <input
                    type="text"
                    value={seriesBook}
                    onChange={(e) => setSeriesBook(e.target.value)}
                    style={{
                      height: "44px",
                      padding: `0 ${theme.spacing.md}`,
                      border: `1px solid ${theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.md,
                      fontSize: "14px",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 500, color: theme.colors.textMuted }}>기간</label>
                  <select
                    value={seriesWeeks}
                    onChange={(e) => setSeriesWeeks(e.target.value)}
                    style={{
                      height: "44px",
                      padding: `0 ${theme.spacing.md}`,
                      border: `1px solid ${theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.md,
                      fontSize: "14px",
                      fontFamily: "inherit",
                      background: theme.colors.surface,
                    }}
                  >
                    <option>4</option>
                    <option>6</option>
                    <option>8</option>
                    <option>12</option>
                  </select>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 500, color: theme.colors.textMuted }}>시작 주일</label>
                  <input
                    type="text"
                    placeholder="예: 1월 첫 주일"
                    value={seriesStart}
                    onChange={(e) => setSeriesStart(e.target.value)}
                    style={{
                      height: "44px",
                      padding: `0 ${theme.spacing.md}`,
                      border: `1px solid ${theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.md,
                      fontSize: "14px",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              </div>
              <button
                onClick={handleMakeDraft}
                disabled={loading}
                style={{
                  alignSelf: "flex-start",
                  height: "48px",
                  padding: `0 ${theme.spacing.lg}`,
                  border: 0,
                  borderRadius: theme.borderRadius.md,
                  background: theme.colors.primary,
                  color: theme.colors.surface,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "생성 중..." : "시리즈 계획 만들기"}
              </button>
            </div>
          )}
        </section>

        {/* 에러 메시지 */}
        {error && (
          <div
            style={{
              display: "flex",
              gap: theme.spacing.md,
              alignItems: "flex-start",
              padding: `14px 18px`,
              background: "#FEE2E2",
              border: `1px solid #FECACA`,
              borderRadius: theme.borderRadius.sm,
              color: "#991B1B",
            }}
          >
            <AlertCircle size={18} style={{ flex: "none", marginTop: "1px" }} />
            <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6 }}>{error}</p>
          </div>
        )}

        {/* 로딩 중 */}
        {loading && showResults === false && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: theme.spacing.md,
              padding: `48px ${theme.spacing.lg}`,
              background: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              color: theme.colors.textMuted,
            }}
          >
            <Loader2 size={32} style={{ animation: "spin 1s linear infinite" }} />
            <p style={{ margin: 0, fontSize: "14px" }}>설교 초안을 준비하는 중입니다...</p>
          </div>
        )}

        {/* 3. 결과 영역 - 초안 */}
        {showResults && draft && !seriesPlan && (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: theme.spacing.lg, alignItems: "flex-start" }} className="desktop-grid">
            {/* 왼쪽: 초안 */}
            <article
              style={{
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius.md,
                overflow: "hidden",
              }}
            >
              <div style={{ padding: `20px ${theme.spacing.lg}`, borderBottom: `1px solid ${theme.colors.border}` }}>
                <div style={{ display: "flex", gap: theme.spacing.sm, alignItems: "center", marginBottom: theme.spacing.sm }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 500,
                      color: "#9A5B00",
                      background: "#FEF3E0",
                      padding: "3px 8px",
                      borderRadius: theme.borderRadius.sm,
                    }}
                  >
                    AI 초안
                  </span>
                  <span style={{ fontSize: "12px", color: theme.colors.textMuted }}>
                    {draft.passage} · 주제: {selectedTopics[0] || "미정"} · 예상 약 {draft.estMinutes}분
                  </span>
                </div>
                <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 600, lineHeight: 1.3 }}>{draft.title}</h2>
                <p
                  style={{
                    margin: `12px 0 0`,
                    padding: "12px 14px",
                    background: theme.colors.primaryTint,
                    borderRadius: theme.borderRadius.sm,
                    fontSize: "14px",
                    lineHeight: 1.6,
                    color: theme.colors.primary,
                  }}
                >
                  <strong style={{ fontWeight: 600 }}>중심 메시지</strong> — {draft.bigIdea}
                </p>
              </div>

              <div style={{ padding: `20px ${theme.spacing.lg}`, display: "flex", flexDirection: "column", gap: "18px" }}>
                <section>
                  <h3 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>서론</h3>
                  <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.8 }}>{draft.intro}</p>
                </section>

                {draft.points.map((p, i) => (
                  <section key={i}>
                    <h3 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>
                      {p.heading}
                    </h3>
                    <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.8 }}>{p.body}</p>
                  </section>
                ))}

                <section>
                  <h3 style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>결론</h3>
                  <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.8 }}>{draft.conclusion}</p>
                </section>

                {draft.preacherSlots.length > 0 && (
                  <div
                    onClick={() => setPreacherSlotEditing((prev) => ({ ...prev, 0: !prev[0] }))}
                    style={{
                      padding: "14px 16px",
                      border: `1px ${preacherSlotEditing[0] ? "solid" : "dashed"} ${theme.colors.inputBorder}`,
                      borderRadius: theme.borderRadius.sm,
                      background: preacherSlotEditing[0] ? theme.colors.surface : theme.colors.surfaceSoft,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        color: preacherSlotInputs[0] ? "#157A38" : "#4B5263",
                        background: preacherSlotInputs[0] ? "#E7F6EC" : "#ECE7F0",
                        padding: "3px 8px",
                        borderRadius: theme.borderRadius.sm,
                        display: "inline-block",
                        marginBottom: "8px",
                      }}
                    >
                      {preacherSlotInputs[0] ? "✓ 작성 완료" : "설교자 몫"}
                    </span>
                    {preacherSlotEditing[0] ? (
                      <textarea
                        value={preacherSlotInputs[0] || draft.preacherSlots[0]}
                        onChange={(e) => setPreacherSlotInputs((prev) => ({ ...prev, 0: e.target.value }))}
                        onBlur={() => setPreacherSlotEditing((prev) => ({ ...prev, 0: false }))}
                        onClick={(e) => e.stopPropagation()}
                        autoFocus
                        style={{
                          width: "100%",
                          minHeight: "60px",
                          fontSize: "13px",
                          lineHeight: 1.6,
                          padding: "8px",
                          border: `1px solid ${theme.colors.primary}`,
                          borderRadius: theme.borderRadius.sm,
                          fontFamily: "inherit",
                          resize: "vertical",
                        }}
                      />
                    ) : (
                      <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, color: theme.colors.textMuted }}>
                        {preacherSlotInputs[0] || draft.preacherSlots[0]}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 한 번에 다듬기 칩 버튼 */}
              <div style={{ padding: "12px 24px 0", borderTop: `1px solid ${theme.colors.border}`, display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                <span style={{ fontSize: "12px", fontWeight: 600, color: theme.colors.textMuted, marginRight: "8px" }}>한 번에 다듬기</span>
                {[
                  { id: "shorter", label: "더 짧게" },
                  { id: "easier", label: "더 쉽게" },
                  { id: "illustration", label: "예화 넣기" },
                  { id: "apply", label: "적용 강화" },
                  { id: "children", label: "어린이와 함께" },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => handleRefine(btn.id as any)}
                    disabled={refining}
                    style={{
                      height: "32px",
                      padding: `0 12px`,
                      border: `1px solid ${theme.colors.primary}`,
                      borderRadius: theme.borderRadius.md,
                      background: refiningMode === btn.id ? theme.colors.primary : theme.colors.surface,
                      color: refiningMode === btn.id ? theme.colors.surface : theme.colors.primary,
                      cursor: refining ? "not-allowed" : "pointer",
                      fontSize: "12px",
                      fontWeight: 600,
                      fontFamily: "inherit",
                      opacity: refining && refiningMode !== btn.id ? 0.5 : 1,
                      transition: "all 0.2s",
                    }}
                  >
                    {refiningMode === btn.id ? "다듬는 중..." : btn.label}
                  </button>
                ))}
              </div>

              {/* 되돌리기 버튼 */}
              {draftHistory.length > 0 && (
                <div style={{ padding: "8px 24px", display: "flex", gap: "8px" }}>
                  <button
                    onClick={handleUndo}
                    style={{
                      height: "28px",
                      padding: `0 8px`,
                      fontSize: "11px",
                      border: `1px solid ${theme.colors.textMuted}`,
                      borderRadius: theme.borderRadius.sm,
                      background: theme.colors.surface,
                      color: theme.colors.textMuted,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ↶ 되돌리기
                  </button>
                </div>
              )}

              {/* 하단 주요 버튼 */}
              <div style={{ padding: "12px 24px", borderTop: `1px solid ${theme.colors.border}`, display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button
                  onClick={() => setShowExpandedView(!showExpandedView)}
                  style={{
                    height: "44px",
                    padding: `0 ${theme.spacing.lg}`,
                    border: 0,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.primary,
                    color: theme.colors.surface,
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "inherit",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.9")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
                >
                  {showExpandedView ? "닫기" : "전체 원고로 펼치기"}
                </button>

                <button
                  onClick={handleSave}
                  style={{
                    height: "44px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    background: lastSavedTime ? "#E7F6EC" : theme.colors.surface,
                    color: lastSavedTime ? "#157A38" : theme.colors.text,
                    cursor: "pointer",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => !lastSavedTime && ((e.currentTarget as HTMLButtonElement).style.borderColor = theme.colors.primary)}
                  onMouseLeave={(e) => !lastSavedTime && ((e.currentTarget as HTMLButtonElement).style.borderColor = theme.colors.inputBorder)}
                >
                  {lastSavedTime ? "✓ 저장됨 · 방금 전" : "저장"}
                </button>

                <button
                  onClick={handleGenerateSharing}
                  disabled={generatingSharing}
                  style={{
                    height: "44px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.surface,
                    color: theme.colors.text,
                    cursor: generatingSharing ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    opacity: generatingSharing ? 0.6 : 1,
                  }}
                >
                  {generatingSharing ? "생성 중..." : "나눔 자료 만들기"}
                </button>

                <button
                  onClick={async () => {
                    if (!draft) return;
                    setExporting(true);
                    try {
                      const response = await fetch("/api/sermon/export-word", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ ...draft, preacherSlot: preacherSlotInputs[0] || draft.preacherSlots[0] }),
                      });
                      if (!response.ok) throw new Error("내보내기 실패");
                      const blob = await response.blob();
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `설교원고_${draft.title}.docx`;
                      a.click();
                      window.URL.revokeObjectURL(url);
                    } catch (err: any) {
                      setError(err.message || "Word 문서 저장 실패");
                    } finally {
                      setExporting(false);
                    }
                  }}
                  disabled={exporting}
                  style={{
                    height: "44px",
                    padding: `0 ${theme.spacing.md}`,
                    border: `1px solid ${theme.colors.inputBorder}`,
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.surface,
                    cursor: exporting ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    opacity: exporting ? 0.6 : 1,
                  }}
                >
                  {exporting ? "내보내는 중..." : "워드로 내보내기"}
                </button>
              </div>
            </article>

            {/* 오른쪽: 근거 + 가이드 */}
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.lg }}>
              {/* 근거 */}
              <section
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                }}
              >
                <h2 style={{ margin: 0, padding: `14px 18px`, fontSize: "15px", fontWeight: 600, borderBottom: `1px solid ${theme.colors.border}` }}>
                  초안의 근거
                </h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {draft.evidence.map((e, i) => (
                    <li key={i} style={{ padding: "12px 18px", borderBottom: i < draft.evidence.length - 1 ? `1px solid ${theme.colors.border}` : "none" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 500,
                            color: e.type === "scripture" ? "#157A38" : theme.colors.primary,
                            background: e.type === "scripture" ? "#E7F6EC" : theme.colors.primaryTint,
                            padding: "2px 6px",
                            borderRadius: theme.borderRadius.sm,
                          }}
                        >
                          {e.label}
                        </span>
                        {e.ref && (
                          <a href={`/bible?q=${encodeURIComponent(e.ref)}`} style={{ fontSize: "14px", fontWeight: 600, textDecoration: "none", color: theme.colors.primary }}>
                            {e.ref}
                          </a>
                        )}
                      </div>
                      <p style={{ margin: 0, fontSize: "12px", lineHeight: 1.5, color: theme.colors.textMuted }}>{e.note}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 가이드 */}
              <section
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                }}
              >
                <h2 style={{ margin: 0, padding: `14px 18px`, fontSize: "15px", fontWeight: 600, borderBottom: `1px solid ${theme.colors.border}` }}>
                  설교자 가이드
                </h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {draft.guide.map((g, i) => (
                    <li key={i} style={{ display: "flex", gap: "10px", padding: "10px 18px", fontSize: "13px", lineHeight: 1.6 }}>
                      <span style={{ flex: "none", width: "56px", fontSize: "11px", fontWeight: 600, color: theme.colors.primary }}>
                        {g.kind === "meditate" ? "묵상" : g.kind === "improve" ? "보완" : g.kind === "caution" ? "주의" : "확인"}
                      </span>
                      {g.text}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 경고 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: theme.spacing.md,
                  padding: "16px 18px",
                  background: theme.colors.surface,
                  border: `1px solid #F5A623`,
                  borderRadius: theme.borderRadius.sm,
                }}
              >
                <div style={{ color: "#B26A00", marginTop: "1px" }}>⚠</div>
                <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.65 }}>
                  <strong style={{ fontWeight: 600, color: "#9A5B00" }}>AI 초안입니다</strong> — 설교자의 기도와 묵상, 연구로 완성해 주세요.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 전체 원고 펼침 */}
        {showExpandedView && draft && !seriesPlan && (
          <div style={{ background: theme.colors.surface, border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius.md, padding: theme.spacing.xl, marginTop: theme.spacing.lg }}>
            <h2 style={{ margin: "0 0 24px", fontSize: "20px", fontWeight: 600 }}>전체 원고</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px", lineHeight: 1.8 }}>
              {/* 제목 & 기본 정보 */}
              <div>
                <h3 style={{ margin: "0 0 12px", fontSize: "18px", fontWeight: 600 }}>{draft.title}</h3>
                <p style={{ margin: 0, fontSize: "14px", color: theme.colors.textMuted }}>
                  본문: {draft.passage} · 예상 시간: {draft.estMinutes}분
                </p>
              </div>

              {/* 핵심 메시지 */}
              <div style={{ padding: "14px 16px", background: theme.colors.primaryTint, borderRadius: theme.borderRadius.sm }}>
                <strong>중심 메시지:</strong> {draft.bigIdea}
              </div>

              {/* 서론 */}
              <div>
                <h4 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>서론</h4>
                <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{draft.intro}</p>
              </div>

              {/* 본론 */}
              {draft.points.map((point, i) => (
                <div key={i}>
                  <h4 style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>
                    {point.heading}
                  </h4>
                  <p style={{ margin: "4px 0 0", fontSize: "13px", color: theme.colors.textMuted }}>({point.verseRef})</p>
                  <p style={{ margin: "10px 0 0", whiteSpace: "pre-wrap" }}>{point.body}</p>
                </div>
              ))}

              {/* 결론 */}
              <div>
                <h4 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>결론</h4>
                <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{draft.conclusion}</p>
              </div>

              {/* 목사가 준비할 부분 */}
              {draft.preacherSlots.length > 0 && (
                <div>
                  <h4 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>목사가 준비할 부분</h4>
                  <ul style={{ margin: 0, paddingLeft: "20px" }}>
                    {draft.preacherSlots.map((slot, i) => (
                      <li key={i} style={{ marginBottom: "6px" }}>
                        {slot}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 근거 */}
              {draft.evidence.length > 0 && (
                <div>
                  <h4 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>성경적 근거</h4>
                  <ul style={{ margin: 0, paddingLeft: "20px" }}>
                    {draft.evidence.map((e, i) => (
                      <li key={i} style={{ marginBottom: "8px" }}>
                        <strong>{e.label}</strong> ({e.type}) — {e.note}
                        {e.ref && ` (${e.ref})`}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 준비 가이드 */}
              {draft.guide.length > 0 && (
                <div>
                  <h4 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 600, color: theme.colors.primary }}>준비 가이드</h4>
                  <ul style={{ margin: 0, paddingLeft: "20px" }}>
                    {draft.guide.map((g, i) => (
                      <li key={i} style={{ marginBottom: "8px" }}>
                        <strong>[{g.kind === "meditate" ? "묵상" : g.kind === "improve" ? "보완" : g.kind === "caution" ? "주의" : "확인"}]</strong> {g.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. 결과 영역 - 시리즈 */}
        {showResults && seriesPlan && !draft && (
          <section
            style={{
              background: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: theme.spacing.md, padding: `18px 24px`, borderBottom: `1px solid ${theme.colors.border}` }}>
              <div>
                <p style={{ margin: 0, fontSize: "12px", color: theme.colors.textMuted }}>4주 시리즈</p>
                <h2 style={{ margin: "2px 0 0", fontSize: "20px", fontWeight: 600 }}>{seriesPlan.seriesTitle}</h2>
              </div>
              <span style={{ fontSize: "11px", fontWeight: 500, color: "#9A5B00", background: "#FEF3E0", padding: "3px 8px", borderRadius: theme.borderRadius.sm }}>
                AI 초안
              </span>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {seriesPlan.weeks.map((week: any, i: number) => (
                <li key={i} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 16px", padding: "16px 24px", borderBottom: i < seriesPlan.weeks.length - 1 ? `1px solid ${theme.colors.border}` : "none" }}>
                  <span style={{ flex: "none", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>{week.no}주</span>
                  <div style={{ flex: "1 1 240px" }}>
                    <p style={{ margin: 0, fontSize: "15px", fontWeight: 600 }}>{week.title}</p>
                    <p style={{ margin: "2px 0 0", fontSize: "13px", color: theme.colors.textMuted }}>{week.passage}</p>
                  </div>
                  <button
                    style={{
                      height: "36px",
                      padding: `0 ${theme.spacing.md}`,
                      border: `1px solid ${theme.colors.primary}`,
                      borderRadius: theme.borderRadius.md,
                      background: theme.colors.surface,
                      color: theme.colors.primary,
                      cursor: "pointer",
                      fontSize: "13px",
                      fontFamily: "inherit",
                    }}
                  >
                    이 주 초안 만들기
                  </button>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 모바일에서 결과를 세로로 배열하기 위한 CSS */}
        {/* 나눔 자료 모달 */}
        {showSharingModal && sharingMaterial && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              padding: "20px",
            }}
            onClick={() => setShowSharingModal(false)}
          >
            <div
              style={{
                background: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.xl,
                maxWidth: "600px",
                width: "100%",
                maxHeight: "80vh",
                overflow: "auto",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.lg }}>
                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600 }}>소그룹 나눔 자료</h2>
                <button
                  onClick={() => setShowSharingModal(false)}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    color: theme.colors.textMuted,
                  }}
                >
                  ✕
                </button>
              </div>

              {/* 말씀 요약 */}
              <div style={{ marginBottom: theme.spacing.lg }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: theme.colors.primary }}>말씀 요약</h3>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sharingMaterial.summary);
                      alert("복사되었습니다");
                    }}
                    style={{
                      fontSize: "12px",
                      border: `1px solid ${theme.colors.inputBorder}`,
                      background: theme.colors.surface,
                      padding: "4px 8px",
                      borderRadius: theme.borderRadius.sm,
                      cursor: "pointer",
                    }}
                  >
                    복사
                  </button>
                </div>
                <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, whiteSpace: "pre-wrap", color: theme.colors.text }}>
                  {sharingMaterial.summary}
                </p>
              </div>

              {/* 나눔 질문 */}
              <div style={{ marginBottom: theme.spacing.lg }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: theme.colors.primary }}>나눔 질문</h3>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sharingMaterial.questions.join("\n"));
                      alert("복사되었습니다");
                    }}
                    style={{
                      fontSize: "12px",
                      border: `1px solid ${theme.colors.inputBorder}`,
                      background: theme.colors.surface,
                      padding: "4px 8px",
                      borderRadius: theme.borderRadius.sm,
                      cursor: "pointer",
                    }}
                  >
                    복사
                  </button>
                </div>
                <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", lineHeight: 1.6, color: theme.colors.text }}>
                  {sharingMaterial.questions.map((q: string, i: number) => (
                    <li key={i} style={{ marginBottom: "6px" }}>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 이번 주 실천 */}
              <div style={{ marginBottom: theme.spacing.lg }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: theme.colors.primary }}>이번 주 실천</h3>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sharingMaterial.practice);
                      alert("복사되었습니다");
                    }}
                    style={{
                      fontSize: "12px",
                      border: `1px solid ${theme.colors.inputBorder}`,
                      background: theme.colors.surface,
                      padding: "4px 8px",
                      borderRadius: theme.borderRadius.sm,
                      cursor: "pointer",
                    }}
                  >
                    복사
                  </button>
                </div>
                <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, color: theme.colors.text }}>
                  {sharingMaterial.practice}
                </p>
              </div>

              {/* 마무리 기도문 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: theme.colors.primary }}>마무리 기도문</h3>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sharingMaterial.prayer);
                      alert("복사되었습니다");
                    }}
                    style={{
                      fontSize: "12px",
                      border: `1px solid ${theme.colors.inputBorder}`,
                      background: theme.colors.surface,
                      padding: "4px 8px",
                      borderRadius: theme.borderRadius.sm,
                      cursor: "pointer",
                    }}
                  >
                    복사
                  </button>
                </div>
                <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.6, whiteSpace: "pre-wrap", color: theme.colors.text }}>
                  {sharingMaterial.prayer}
                </p>
              </div>
            </div>
          </div>
        )}

        <style>{`
          @media (max-width: 1023px) {
            .desktop-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
