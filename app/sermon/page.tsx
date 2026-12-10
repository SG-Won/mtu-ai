"use client";

import { useState } from "react";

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
    {
      title: "본문 선택",
      description: "설교할 성경 구절을 입력하세요",
      icon: "📖",
    },
    {
      title: "대상 및 길이",
      description: "설교 대상과 예상 소요 시간을 선택하세요",
      icon: "👥",
    },
    {
      title: "절기 및 강조점",
      description: "교회력 절기와 강조할 부분을 선택하세요",
      icon: "⛪",
    },
    {
      title: "본문 연구",
      description: "AI가 본문의 역사적 배경과 핵심 단어를 분석합니다",
      icon: "🔍",
    },
    {
      title: "중심 메시지",
      description: "AI가 제안하는 핵심 명제 중 하나를 선택하세요",
      icon: "💡",
    },
    {
      title: "설교 개요",
      description: "서론-대지-결론의 구조를 작성합니다",
      icon: "📝",
    },
    {
      title: "설교 초안",
      description: "AI가 초안을 작성합니다",
      icon: "✍️",
    },
    {
      title: "적용과 기도",
      description: "적용과 기도문을 작성합니다",
      icon: "🙏",
    },
  ];

  const handleNext = async () => {
    setError("");

    // Validate current step
    if (currentStep === 0 && !formData.reference.trim()) {
      setError("구절을 입력해주세요");
      return;
    }

    // Move to next step
    if (currentStep < steps.length - 1) {
      // If moving to research step, fetch data
      if (currentStep === 2) {
        await fetchResearch();
      } else if (currentStep === 3) {
        await fetchMessages();
      } else if (currentStep === 4) {
        await fetchOutline();
      } else if (currentStep === 5) {
        await fetchDraft();
      } else if (currentStep === 6) {
        await fetchApplication();
      }

      setCurrentStep(currentStep + 1);
    }
  };

  const fetchResearch = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/sermon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: 1,
          data: { reference: formData.reference },
        }),
      });

      const verifyData = await response.json();
      if (!verifyData.success) {
        setError(verifyData.error);
        return;
      }

      setResults((prev) => ({ ...prev, verses: verifyData.verses }));

      // Fetch research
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
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent mb-3">
          ✝️ 설교 준비 도우미
        </h1>
        <p className="text-lg text-slate-600">
          단계별 마법사로 AI의 도움을 받아 설교를 준비하세요
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl border-2 border-blue-200 p-6">
        <div className="flex gap-1 mb-8">
          {steps.map((s, idx) => (
            <div key={idx} className="flex-1">
              <div
                className={`h-3 rounded-full transition-all ${
                  idx <= currentStep
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600"
                    : "bg-slate-200"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="text-center">
          <div className="text-5xl mb-3">{steps[currentStep].icon}</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {steps[currentStep].title}
          </h2>
          <p className="text-slate-600">{steps[currentStep].description}</p>
          <p className="text-xs text-slate-500 mt-2">
            {currentStep + 1} / {steps.length}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 text-red-700">
          ❌ {error}
        </div>
      )}

      {/* Step Content */}
      <div className="bg-white rounded-xl border-2 border-slate-200 p-8 space-y-6">
        {/* Step 0: Reference */}
        {currentStep === 0 && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder='예: "요 3:16", "마 5:1-12", "시 23"'
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )}

        {/* Step 1: Audience & Duration */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">
                설교 대상
              </label>
              <select
                value={formData.audience}
                onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="adult">👨‍👩‍👧‍👦 장년부</option>
                <option value="youth">🎓 청년부</option>
                <option value="school">👧 교회학교</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">
                예상 소요 시간: <span className="text-blue-600 text-lg">{formData.duration}분</span>
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>15분</span>
                <span>30분</span>
                <span>45분</span>
                <span>60분</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Season & Emphasis */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder='예: "부활절", "성탄절", "감사절" (선택사항)'
              value={formData.season}
              onChange={(e) => setFormData({ ...formData, season: e.target.value })}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder='예: "은혜의 충분함", "믿음의 중요성" (선택사항)'
              value={formData.emphasis}
              onChange={(e) => setFormData({ ...formData, emphasis: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {/* Step 3: Research */}
        {currentStep === 3 && (
          <div className="bg-blue-50 rounded-lg p-6 max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">⏳</div>
                <p className="text-slate-600 mt-2">본문을 연구 중입니다...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700">
                {results.research}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Messages */}
        {currentStep === 4 && (
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">⏳</div>
                <p className="text-slate-600 mt-2">메시지를 생성 중입니다...</p>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold text-slate-700">
                  다음 중 하나를 선택하세요:
                </p>
                {results.messages.split("\n").map(
                  (msg: string, idx: number) =>
                    msg.trim() && (
                      <button
                        key={idx}
                        onClick={() => setResults({ ...results, selectedMessage: msg })}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          results.selectedMessage === msg
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-slate-900 border-slate-300 hover:border-blue-500"
                        }`}
                      >
                        {msg}
                      </button>
                    )
                )}
              </>
            )}
          </div>
        )}

        {/* Step 5: Outline */}
        {currentStep === 5 && (
          <div className="bg-green-50 rounded-lg p-6 max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">⏳</div>
                <p className="text-slate-600 mt-2">개요를 작성 중입니다...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700">
                {results.outline}
              </div>
            )}
          </div>
        )}

        {/* Step 6: Draft */}
        {currentStep === 6 && (
          <div className="bg-amber-50 rounded-lg p-6 max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">⏳</div>
                <p className="text-slate-600 mt-2">설교 초안을 작성 중입니다...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700">
                {results.draft || "초안이 작성될 때까지 기다려주세요..."}
              </div>
            )}
          </div>
        )}

        {/* Step 7: Application */}
        {currentStep === 7 && (
          <div className="bg-purple-50 rounded-lg p-6 max-h-96 overflow-y-auto">
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">⏳</div>
                <p className="text-slate-600 mt-2">적용과 기도문을 작성 중입니다...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700">
                {results.application}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0 || loading}
          className="px-6 py-3 rounded-lg border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← 이전
        </button>
        <button
          onClick={handleNext}
          disabled={loading || (currentStep === 4 && !results.selectedMessage)}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span>
              처리 중...
            </span>
          ) : currentStep === steps.length - 1 ? (
            "완료 ✓"
          ) : (
            "다음 →"
          )}
        </button>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 text-sm text-blue-900">
        <p className="mb-2">
          <strong>💡 팁:</strong> 각 단계에서 AI가 생성한 내용을 수정하거나 개선할 수 있습니다.
        </p>
        <p>
          <strong>⚠️ 주의:</strong> AI 초안은 설교자의 기도와 연구로 완성해야 합니다. 항상 성경을
          꼼꼼히 확인하세요.
        </p>
      </div>
    </div>
  );
}
