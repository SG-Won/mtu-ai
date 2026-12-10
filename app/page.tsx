import Link from "next/link";

export default function Home() {
  const modules = [
    {
      title: "성경 검색·구절 추천",
      icon: "📖",
      description:
        "구절 주소로 검색하거나 상황에 맞는 성경 말씀을 AI 추천받으세요. 여러 번역본을 한눈에 비교할 수 있습니다.",
      href: "/bible",
      axis: "경건",
      axisBg: "bg-blue-50 hover:bg-blue-100",
      axisColor: "text-blue-700",
      gradientFrom: "from-blue-500",
      gradientTo: "to-blue-600",
    },
    {
      title: "설교 준비 도우미",
      icon: "✝️",
      description:
        "본문 선택부터 초안 작성까지 단계별 마법사로 설교를 체계적으로 준비할 수 있습니다.",
      href: "/sermon",
      axis: "실천",
      axisBg: "bg-amber-50 hover:bg-amber-100",
      axisColor: "text-amber-700",
      gradientFrom: "from-amber-500",
      gradientTo: "to-orange-600",
    },
    {
      title: "웨슬리 Q&A",
      icon: "🤔",
      description:
        "존 웨슬리의 표준설교를 바탕으로 신학적 질문에 근거 있는 답변을 드립니다.",
      href: "/wesley",
      axis: "학문",
      axisBg: "bg-green-50 hover:bg-green-100",
      axisColor: "text-green-700",
      gradientFrom: "from-green-500",
      gradientTo: "to-emerald-600",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-8">
        <div className="mb-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent mb-4">
            경건 · 학문 · 실천
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            감리교신학대학교의 교육이념을 담은<br />
            <span className="font-semibold text-blue-900">AI 목회·연구 도우미</span>
          </p>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        {modules.map((module) => (
          <Link
            key={module.href}
            href={module.href}
            className="group block h-full transform transition-all duration-300 hover:scale-105"
          >
            <div
              className={`${module.axisBg} border-2 border-slate-200 rounded-xl p-8 h-full shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
            >
              {/* Gradient background */}
              <div
                className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${module.gradientFrom} ${module.gradientTo} opacity-10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500`}
              ></div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl">{module.icon}</div>
                  <span
                    className={`${module.axisColor} bg-white border-2 ${module.axisColor === "text-blue-700" ? "border-blue-200" : module.axisColor === "text-amber-700" ? "border-amber-200" : "border-green-200"} px-4 py-1 rounded-full text-sm font-bold`}
                  >
                    {module.axis}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition-colors">
                  {module.title}
                </h3>

                <p className="text-slate-700 mb-6 leading-relaxed text-sm">
                  {module.description}
                </p>

                <div className="flex items-center gap-2 text-blue-700 font-semibold group-hover:gap-3 transition-all">
                  <span>시작하기</span>
                  <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200 p-12">
        <h2 className="text-3xl font-bold text-blue-900 mb-10 text-center">
          핵심 원칙
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-2xl font-bold text-blue-700 mb-2">✓</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              성경 검증
            </h4>
            <p className="text-slate-700">
              모든 구절을 내장 데이터로 검증한 후 표시하므로 신뢰할 수 있습니다.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-indigo-600 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-2xl font-bold text-indigo-700 mb-2">✓</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              출처 명시
            </h4>
            <p className="text-slate-700">
              웨슬리 설교 등 모든 답변의 근거를 명확히 표시합니다.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-2xl font-bold text-blue-700 mb-2">✓</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              신학적 균형
            </h4>
            <p className="text-slate-700">
              해석이 갈리는 주제는 여러 견해를 균형 있게 제시합니다.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-indigo-600 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-2xl font-bold text-indigo-700 mb-2">✓</div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              보조 도구
            </h4>
            <p className="text-slate-700">
              AI는 조력자일 뿐 설교자의 묵상과 준비를 돕습니다.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-12 text-white text-center shadow-xl">
        <h2 className="text-4xl font-bold mb-4">지금 시작하세요</h2>
        <p className="mb-8 text-blue-100 text-lg">
          감신 AI 목회·연구 도우미와 함께 더 나은 설교를 준비하세요.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/bible"
            className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg transform hover:scale-105"
          >
            📖 성경 검색 시작
          </Link>
          <Link
            href="/sermon"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg transform hover:scale-105"
          >
            ✝️ 설교 준비 시작
          </Link>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 text-center text-blue-900">
        <p className="text-sm mb-2">
          <strong>🎓 프로토타입 단계:</strong> 이 서비스는 감리교신학대학교에 제안하기 위한
          프로토타입입니다.
        </p>
        <p className="text-xs text-blue-700">
          피드백과 제안은 대학 AI 연구팀으로 보내주세요.
        </p>
      </section>
    </div>
  );
}
