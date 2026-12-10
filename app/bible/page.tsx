"use client";

import { useState } from "react";

interface VerseResult {
  reference: string;
  text: string;
  version: string;
}

interface RecommendationResult {
  reference: string;
  reason: string;
}

export default function BiblePage() {
  const [mode, setMode] = useState<"lookup" | "recommend">("lookup");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<VerseResult[] | RecommendationResult[]>([]);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    if (!input.trim()) {
      setError("구절 주소를 입력해주세요");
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
          mode: "lookup",
          input: input.trim(),
        }),
      });

      const data = await response.json();

      if (data.errors && data.errors.length > 0 && (!data.verses || data.verses.length === 0)) {
        setError(data.errors[0]);
      } else {
        setResults(data.verses || []);
      }
    } catch (err: any) {
      setError(err.message || "오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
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
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent mb-3">
          📖 성경 검색
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          구절을 검색하거나 상황에 맞는 말씀을 AI 추천받으세요
        </p>
      </div>

      {/* Mode Selector */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => {
              setMode("lookup");
              setResults([]);
              setError("");
            }}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              mode === "lookup"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            📍 구절 찾기
          </button>
          <button
            onClick={() => {
              setMode("recommend");
              setResults([]);
              setError("");
            }}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              mode === "recommend"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            💡 상황별 추천
          </button>
        </div>

        {/* Input Area */}
        <div className="space-y-3">
          {mode === "lookup" ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                구절 주소
              </label>
              <input
                type="text"
                placeholder='예: "요 3:16", "John 3:16-18", "시 23"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                상황이나 질문
              </label>
              <textarea
                placeholder='예: "기도하는 법을 알고 싶어요", "낙심한 청년에게 줄 말씀"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <button
            onClick={mode === "lookup" ? handleLookup : handleRecommend}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-medium py-2 rounded-lg transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⌛</span>
                구절 찾는 중...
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
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Results */}
      <div className="space-y-4">
        {results.length > 0 && (
          <div className="text-sm font-medium text-slate-600">
            {results.length}개의 결과
          </div>
        )}

        {results.map((result, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="font-bold text-blue-700 text-lg">
                {result.reference}
              </div>
              <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                ✓ 원문 검증됨
              </div>
            </div>

            <p className="text-slate-700 leading-relaxed mb-4">
              {"text" in result ? result.text : ""}
            </p>

            {"reason" in result && (
              <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded">
                <span className="font-medium">추천 이유:</span> {result.reason}
              </div>
            )}

            {!("reason" in result) && (
              <div className="text-xs text-slate-500">
                <span className="font-medium">버전:</span> {result.version}
              </div>
            )}
          </div>
        ))}

        {!loading && results.length === 0 && !error && (
          <div className="text-center text-slate-500 py-12">
            구절을 검색하거나 추천을 요청해보세요
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
        <strong>💡 팁:</strong> 구절 찾기에서는 "요 3:16", "시 23", "John 3:16-18" 등의 형식을
        사용하실 수 있습니다.
      </div>
    </div>
  );
}
