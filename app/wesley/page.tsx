"use client";

import { useState } from "react";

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
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">웨슬리 Q&A</h1>
        <p className="text-lg text-slate-600">
          존 웨슬리의 표준설교를 바탕으로 신학적 질문에 답변드립니다
        </p>
      </div>

      {/* Question Input */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <label className="block text-sm font-medium text-slate-700 mb-3">
          질문하기
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="웨슬리 신학에 대해 궁금한 점을 물어보세요..."
          rows={4}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 mb-4"
        />
        <button
          onClick={handleAsk}
          disabled={loading || !question.trim()}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white font-medium py-2 rounded-lg transition-colors"
        >
          {loading ? "답변 생성 중..." : "질문하기"}
        </button>
      </div>

      {/* Example Questions */}
      <div className="bg-green-50 rounded-lg border border-green-200 p-6">
        <h3 className="font-bold text-green-900 mb-3">예시 질문</h3>
        <div className="space-y-2">
          {exampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleExampleQuestion(q)}
              className="w-full text-left px-4 py-2 rounded-lg bg-white hover:bg-green-100 border border-green-200 text-slate-700 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Response */}
      {response && (
        <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
          <h3 className="font-bold text-slate-900">답변</h3>
          <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-wrap">
            {response}
          </div>

          {cacheStats && (
            <div className="text-xs text-slate-500 pt-4 border-t border-slate-200">
              <span className="font-mono">
                💾 캐시 읽기: {cacheStats.read.toLocaleString()} tokens
              </span>
            </div>
          )}
        </div>
      )}

      {!response && !loading && (
        <div className="text-center py-12 text-slate-500">
          위의 예시 질문 중 하나를 선택하거나, 직접 질문을 입력해보세요
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
        <strong>ℹ️ 참고:</strong> 답변은 존 웨슬리의 표준설교 문헌에 기반하며, 제공된 자료에 근거가 없는
        경우 그대로 표시됩니다.
      </div>
    </div>
  );
}
