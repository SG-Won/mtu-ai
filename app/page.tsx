import Link from "next/link";

export default function Home() {
  const modules = [
    {
      title: "성경 검색·구절 추천",
      icon: "📖",
      description:
        "구절 주소로 검색하거나 상황에 맞는 성경 말씀을 AI 추천받으세요.",
      href: "/bible",
      axis: "경건",
      axisBg: "bg-blue-50",
      axisColor: "text-blue-700",
    },
    {
      title: "설교 준비 도우미",
      icon: "✝️",
      description:
        "본문 선택부터 초안 작성까지 단계별로 설교를 준비할 수 있습니다.",
      href: "/sermon",
      axis: "실천",
      axisBg: "bg-amber-50",
      axisColor: "text-amber-700",
    },
    {
      title: "웨슬리 Q&A",
      icon: "🤔",
      description:
        "존 웨슬리의 표준설교를 바탕으로 신학적 질문에 답변드립니다.",
      href: "/wesley",
      axis: "학문",
      axisBg: "bg-green-50",
      axisColor: "text-green-700",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          경건·학문·실천
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          감리교신학대학교의 교육이념을 담은 AI 목회·연구 도우미입니다.
        </p>
      </section>

      {/* Modules Grid */}
      <section className="grid md:grid-cols-3 gap-6">
        {modules.map((module) => (
          <Link
            key={module.href}
            href={module.href}
            className="group block h-full"
          >
            <div
              className={`${module.axisBg} border border-slate-200 rounded-lg p-6 h-full hover:shadow-lg hover:border-slate-300 transition-all duration-200`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{module.icon}</div>
                <span
                  className={`${module.axisColor} ${module.axisBg} px-3 py-1 rounded-full text-sm font-semibold`}
                >
                  {module.axis}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
                {module.title}
              </h3>

              <p className="text-slate-600 mb-4">{module.description}</p>

              <div className="text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                시작하기 →
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Features Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">특징</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="text-lg font-semibold text-slate-900 mb-2">
              ✓ 성경 검증
            </div>
            <p className="text-slate-600">
              모든 구절을 내장 데이터로 검증한 후 표시합니다.
            </p>
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-900 mb-2">
              ✓ 출처 명시
            </div>
            <p className="text-slate-600">
              웨슬리 설교 등 답변의 근거를 명확히 표시합니다.
            </p>
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-900 mb-2">
              ✓ 신학적 균형
            </div>
            <p className="text-slate-600">
              해석이 갈리는 주제는 여러 견해를 제시합니다.
            </p>
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-900 mb-2">
              ✓ 보조 도구
            </div>
            <p className="text-slate-600">
              설교자의 묵상과 준비를 돕는 도우미입니다.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-lg p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-4">시작할 준비가 되셨나요?</h3>
        <p className="mb-6 text-slate-200">
          위의 모듈 중 하나를 선택하여 시작하세요.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/bible"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            성경 검색 시작
          </Link>
          <Link
            href="/sermon"
            className="bg-amber-600 hover:bg-amber-700 px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            설교 준비
          </Link>
        </div>
      </section>
    </div>
  );
}
