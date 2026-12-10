"use client";

import { useState } from "react";

export default function SermonPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    reference: "",
    audience: "adult",
    duration: 25,
    season: "",
    emphasis: "",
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">설교 준비 도우미</h1>
        <p className="text-lg text-slate-600">
          단계별 마법사로 설교를 준비하세요 (시연용 프로토타입)
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex gap-2 mb-6">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className={`flex-1 h-2 rounded-full transition-colors ${
                idx <= step ? "bg-blue-600" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <div className="text-center mb-4">
          <div className="text-3xl mb-2">{steps[step].icon}</div>
          <h2 className="text-2xl font-bold text-slate-900">{steps[step].title}</h2>
          <p className="text-slate-600">{steps[step].description}</p>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
        {step === 0 && (
          <input
            type="text"
            placeholder='예: "요 3:16", "마 5:1-12"'
            value={data.reference}
            onChange={(e) => setData({ ...data, reference: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                설교 대상
              </label>
              <select
                value={data.audience}
                onChange={(e) => setData({ ...data, audience: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="adult">장년부</option>
                <option value="youth">청년부</option>
                <option value="school">교회학교</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                예상 소요 시간: {data.duration}분
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={data.duration}
                onChange={(e) => setData({ ...data, duration: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                교회력 절기
              </label>
              <input
                type="text"
                placeholder='예: "부활절", "성탄절" (선택사항)'
                value={data.season}
                onChange={(e) => setData({ ...data, season: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                강조점
              </label>
              <textarea
                placeholder='예: "은혜의 충분함", "믿음의 중요성" (선택사항)'
                value={data.emphasis}
                onChange={(e) => setData({ ...data, emphasis: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {step > 2 && (
          <div className="text-center py-8 text-slate-600">
            <p className="mb-2">🚧 이 단계는 아직 개발 중입니다</p>
            <p className="text-sm">전체 프로토타입이 완성되면 이용 가능합니다</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="px-6 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← 이전
        </button>
        <button
          onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
          disabled={step === steps.length - 1}
          className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          다음 →
        </button>
      </div>

      {/* Info Box */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
        <strong>⚠️ 주의:</strong> 이것은 시연용 프로토타입입니다. AI 초안은 설교자의 기도와 연구로 완성해
        주세요.
      </div>
    </div>
  );
}
