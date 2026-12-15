"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Notice } from "@/components/ui/Notice";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

type ScenarioId = "hospital" | "bereavement" | "counseling" | "research";
type Screen = "home" | "workspace";

const scenarios: Array<{ id: ScenarioId; no: number; name: string; description: string; defaultPrompt: string; guide: { approach: string; question: string; avoid: string }; bible: Array<{ ref: string; why: string }>; theology: { title: string; description: string }; draft: string; follow: string; }> = [
  { id: "hospital", no: 1, name: "병원 심방", description: "심방 준비 · 위로의 말씀 · 기도", defaultPrompt: "치료 중인 성도를 병원에서 심방하려고 합니다. 위로의 말씀과 기도를 준비하고 싶습니다.", guide: { approach: "상태를 단정하거나 치유를 약속하지 않고, 현재 가장 힘든 점을 경청합니다.", question: "오늘 제가 어떤 마음으로 함께해 드리면 좋을까요?", avoid: "믿음이 좋으면 반드시 나으실 겁니다." }, bible: [ { ref: "시 23:4", why: "동행과 돌봄의 이미지" }, { ref: "사 43:1-2", why: "어려움 가운데 함께하심" }, { ref: "롬 8:38-39", why: "하나님의 사랑의 보장" } ], theology: { title: "웨슬리 신학 연결", description: "은총과 공동체적 돌봄이라는 관점에서 심방의 의미를 성찰합니다." }, draft: "하나님, 치료의 시간을 지나고 있는 이 성도와 함께하여 주옵소서. 두려움 속에서도 홀로 있지 않음을 느끼게 하시고, 가족과 의료진에게 지혜와 힘을 더하여 주옵소서. 아멘.", follow: "심방 직후 목회자가 직접 후속 돌봄 필요 여부를 판단합니다. 성도의 의사를 확인하고 적절한 시점에 연락합니다." },
  { id: "bereavement", no: 2, name: "장례·상실", description: "애도 · 위로 · 장례예식", defaultPrompt: "갑작스럽게 가족을 잃은 성도 가정을 방문하려고 합니다.", guide: { approach: "슬픔을 성급하게 설명하지 않고 침묵과 경청의 시간을 허용합니다.", question: "고인과 함께한 시간 중 기억하고 싶은 순간이 있으신가요?", avoid: "모든 일에는 다 이유가 있습니다." }, bible: [ { ref: "시 34:18", why: "상한 마음을 품으시는 하나님" }, { ref: "요 11:33-35", why: "슬픔에 함께하시는 예수님" }, { ref: "계 21:4", why: "눈물이 사라질 소망" } ], theology: { title: "웨슬리 신학 연결", description: "공동체의 사랑과 실제적인 자비의 실천을 중심으로 돌봄을 구성합니다." }, draft: "위로의 하나님, 사랑하는 이를 떠나보낸 가족의 슬픔을 품어 주옵소서. 쉽게 답할 수 없는 아픔 속에서도 함께 울고 서로 돌볼 힘을 허락하여 주옵소서. 아멘.", follow: "유가족의 의사를 존중하여 연락 가능 여부를 확인합니다. 필요시 추모와 애도의 시간을 지원합니다." },
  { id: "counseling", no: 3, name: "신앙 상담", description: "경청 · 신앙 질문 · 영적 지도", defaultPrompt: "신앙에 회의를 느끼는 청년과 대화를 준비하고 있습니다.", guide: { approach: "의심을 신앙 부족으로 규정하지 않고 안전하게 질문할 공간을 마련합니다.", question: "그런 생각을 갖게 된 경험을 조금 더 들려줄 수 있을까요?", avoid: "그런 의심을 하면 안 됩니다." }, bible: [ { ref: "막 9:24", why: "믿음과 의심이 공존하는 인간의 모습" }, { ref: "요 20:24-29", why: "도마의 질문과 예수님의 응답" }, { ref: "시 13", why: "탄식과 신뢰의 긴장" } ], theology: { title: "웨슬리 신학 연결", description: "선행은총과 성화의 여정을 통해 신앙의 성장 과정을 살펴봅니다." }, draft: "하나님, 질문하고 고민하는 마음을 외면하지 않게 하시고, 서로 정직하게 이야기할 수 있는 용기를 주옵소서. 답을 서두르기보다 함께 걸어갈 지혜를 허락하옵소서. 아멘.", follow: "청년이 원할 경우 다음 대화 시간을 제안합니다. 필요에 따라 신뢰할 만한 공동체와 전문 지원을 연결합니다." },
  { id: "research", no: 4, name: "신학 연구", description: "원전 · 신학 문헌 · 연구 검토", defaultPrompt: "웨슬리의 선행은총과 현대 목회상담의 연결점을 연구하고 싶습니다.", guide: { approach: "웨슬리 원전과 관련 학술논문, 현대 이론을 구분합니다.", question: "웨슬리의 선행은총은 목회상담에서 인간의 존엄성과 변화 가능성을 어떻게 설명하는가?", avoid: "임의의 해석으로 근거 없이 주장하지 않기" }, bible: [ { ref: "롬 5:8", why: "은총에 관한 신학적 논의" }, { ref: "엡 2:8-10", why: "은혜와 행위의 관계" }, { ref: "빌 2:12-13", why: "인간 응답과 하나님 역사의 관계" } ], theology: { title: "1차·2차 자료 검토", description: "웨슬리 표준설교와 감신대 학술자료 및 관련 논문의 서지를 확인합니다." }, draft: "연구 활용 초안: 선행은총의 개념, 인간 이해, 목회적 경청의 의미를 각각 정리한 뒤 학술 근거를 검증하고 교육 자료로 전환합니다.", follow: "검증된 연구 결과를 신앙 상담 시나리오의 참고자료로 연결합니다. 신학적 명제와 상담 실천을 구분하고 검증 가능한 연결점을 도출합니다." },
];

interface AIAnalysis {
  guide?: { approach: string; question: string; avoid: string };
  theology?: { title: string; description: string };
  draft?: string;
  verses?: Array<{ ref: string; why: string }>;
}

// 마크다운을 JSX로 변환 (굵은 텍스트 처리)
function renderMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function PastoralPage() {
  const inputPanelRef = useRef<HTMLDivElement>(null);

  const [screen, setScreen] = useState<Screen>("home");
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>("hospital");
  const [situationInput, setSituationInput] = useState(scenarios[0].defaultPrompt);
  const [currentTab, setCurrentTab] = useState(0);
  const [draftText, setDraftText] = useState(scenarios[0].draft);
  const [pastoralCard, setPastoralCard] = useState<Array<{ id: string; title: string; content: string }>>([]);
  const [copied, setCopied] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scenario = scenarios.find(s => s.id === selectedScenario)!;
  const tabs = ["목양 가이드", "성경 말씀", "신학적 근거", "기도·연구 초안", "후속 돌봄"];

  const handleScenarioSelect = (id: ScenarioId) => {
    setSelectedScenario(id);
    const scen = scenarios.find(s => s.id === id)!;
    setSituationInput(scen.defaultPrompt);
    setDraftText(scen.draft);

    // 모바일에서만 입력 패널로 스크롤
    if (typeof window !== "undefined" && window.innerWidth <= 767) {
      setTimeout(() => {
        inputPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  const handleStartWorkspace = async () => {
    if (situationInput.trim()) {
      setScreen("workspace");
      setCurrentTab(0);
      setLoading(true);
      setError("");

      try {
        // AI 분석 병렬 요청
        const [guideRes, theologyRes, draftRes, versesRes] = await Promise.all([
          fetch("/api/pastoral/analyze-guidance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scenario: selectedScenario, situation: situationInput }),
          }),
          fetch("/api/pastoral/analyze-theology", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scenario: selectedScenario, situation: situationInput }),
          }),
          fetch("/api/pastoral/generate-draft", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scenario: selectedScenario, situation: situationInput }),
          }),
          fetch("/api/pastoral/recommend-verses", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scenario: selectedScenario, situation: situationInput }),
          }),
        ]);

        const analysis: AIAnalysis = {};

        if (guideRes.ok) {
          analysis.guide = await guideRes.json();
        }
        if (theologyRes.ok) {
          analysis.theology = await theologyRes.json();
        }
        if (draftRes.ok) {
          const draftData = await draftRes.json();
          analysis.draft = draftData.content;
          setDraftText(draftData.content);
        }
        if (versesRes.ok) {
          const versesData = await versesRes.json();
          analysis.verses = versesData.verses;
        }

        setAiAnalysis(analysis);
      } catch (err: any) {
        console.error("AI 분석 오류:", err);
        setError("AI 분석 중 오류가 발생했습니다. 기본값을 사용합니다.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAddToCard = () => {
    const tabTitle = tabs[currentTab];
    let content = "";

    switch (currentTab) {
      case 0:
        content = `목회적 접근: ${scenario.guide.approach}\n대화 질문: ${scenario.guide.question}\n피해야 할 표현: ${scenario.guide.avoid}`;
        break;
      case 1:
        content = scenario.bible.map(b => `${b.ref} - ${b.why}`).join("\n");
        break;
      case 2:
        content = `${scenario.theology.title}\n${scenario.theology.description}`;
        break;
      case 3:
        content = draftText;
        break;
      case 4:
        content = scenario.follow;
        break;
    }

    if (content) {
      setPastoralCard([...pastoralCard, {
        id: `${Date.now()}`,
        title: `${scenario.name} - ${tabTitle}`,
        content
      }]);
    }
  };

  const handleRemoveFromCard = (id: string) => {
    setPastoralCard(pastoralCard.filter(item => item.id !== id));
  };

  const handleClearCard = () => {
    setPastoralCard([]);
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(draftText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTabChange = (direction: "prev" | "next") => {
    if (direction === "prev" && currentTab > 0) {
      setCurrentTab(currentTab - 1);
    } else if (direction === "next") {
      setCurrentTab((currentTab + 1) % tabs.length);
    }
  };

  if (screen === "home") {
    return (
      <div className={styles.container}>
        <PageBanner
          pageName="목양 도우미"
          title="AI 목양 워크스페이스"
          description="말씀의 깊이와 사람을 향한 돌봄을 연결합니다."
          category="실천"
        />

        <div className={styles.contentWrapper}>
          <section className={styles.modeSection}>
            <h2 className={styles.modeSectionTitle}>오늘 어떤 목회적 도움이 필요하신가요?</h2>

            <div className={styles.modeGrid}>
              {scenarios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleScenarioSelect(s.id)}
                  className={`${styles.modeButton} ${selectedScenario === s.id ? styles.modeButtonActive : ""}`}
                >
                  <div className={styles.modeButtonLabel}>{s.name}</div>
                  <p className={styles.modeButtonDescription}>{s.description}</p>
                </button>
              ))}
            </div>
          </section>

          <div className={styles.inputPanel} ref={inputPanelRef}>
            <label className={styles.inputLabel}>목양 상황을 구체적으로 알려주세요.</label>
            <textarea
              className={styles.situationTextarea}
              value={situationInput}
              onChange={(e) => setSituationInput(e.target.value)}
              rows={5}
            />
            <p className={styles.privacyWarning}>실제 성도 이름, 질병 정보 등 민감한 개인정보는 입력하지 마세요.</p>
            <button
              className={styles.inputButton}
              onClick={handleStartWorkspace}
              disabled={!situationInput.trim()}
            >
              목양 준비 시작 →
            </button>
          </div>

          <Notice variant="info" title="개인정보 보호">
            성도의 이름, 병명, 가정 형편 같은 정보는 입력하지 마세요. 결과 텍스트에 [성도 이름] 자리로
            표시되니 실제 사용 시 직접 채워 주세요.
          </Notice>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <PageBanner
        pageName="목양 도우미"
        title="AI 목양 워크스페이스"
        description={scenario.name}
        category="실천"
      />

      <div className={styles.contentWrapper}>
        {/* Workspace Header */}
        <section className={styles.workspaceHeader}>
          <div className={styles.workspaceHeaderInfo}>
            <h2 className={styles.workspaceTitle}>{scenario.name}</h2>
            <p className={styles.workspaceSituation}>{situationInput}</p>
          </div>
          <button
            className={styles.inputButton}
            onClick={() => { setScreen("home"); setCurrentTab(0); setPastoralCard([]); }}
          >
            ← 다른 상황 선택
          </button>
        </section>

        {/* Tabs */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabsList}>
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                className={`${styles.tabButton} ${currentTab === idx ? styles.tabButtonActive : ""}`}
                onClick={() => setCurrentTab(idx)}
              >
                {idx + 1}. {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {currentTab === 0 && (
            <section className={styles.tabPane}>
              <h3 className={styles.tabTitle}>목양 가이드</h3>
              {loading && (
                <div className={styles.loadingBox}>
                  <Loader2 size={24} className={styles.loadingSpinner} />
                  <span>AI가 목양 가이드를 분석 중입니다...</span>
                </div>
              )}
              {error && <p style={{ color: "#dc2626", fontSize: "12px" }}>⚠️ {error}</p>}
              {!loading && aiAnalysis.guide && (
                <div className={styles.guideContent}>
                  <div className={styles.guideItem}>
                    <div className={styles.guideLabel}>목회적 접근</div>
                    <p className={styles.guideText}>{aiAnalysis.guide.approach}</p>
                  </div>
                  <div className={styles.guideItem}>
                    <div className={styles.guideLabel}>대화 질문</div>
                    <p className={styles.guideText}>{aiAnalysis.guide.question}</p>
                  </div>
                  <div className={styles.guideItem}>
                    <div className={styles.guideLabel}>피해야 할 표현</div>
                    <p className={styles.guideText}>{aiAnalysis.guide.avoid}</p>
                  </div>
                </div>
              )}
            </section>
          )}

          {currentTab === 1 && (
            <section className={styles.tabPane}>
              <h3 className={styles.tabTitle}>성경 말씀</h3>
              {loading && (
                <div className={styles.loadingBox}>
                  <Loader2 size={24} className={styles.loadingSpinner} />
                  <span>상황에 맞는 성경 말씀을 추천 중입니다...</span>
                </div>
              )}
              {!loading && aiAnalysis.verses && (
                <ul className={styles.versesList}>
                  {aiAnalysis.verses.map((b, idx) => (
                    <li key={idx} className={styles.verseItem}>
                      <span className={styles.verseRef}>{b.ref}</span>
                      <span className={styles.verseDesc}>{b.why}</span>
                      <a href={`/bible?q=${encodeURIComponent(b.ref)}`} className={styles.verseLink}>
                        본문 보기 →
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {currentTab === 2 && (
            <section className={styles.tabPane}>
              <h3 className={styles.tabTitle}>신학적 근거</h3>
              {loading && (
                <div className={styles.loadingBox}>
                  <Loader2 size={24} className={styles.loadingSpinner} />
                  <span>AI가 신학적 근거를 분석 중입니다...</span>
                </div>
              )}
              {!loading && aiAnalysis.theology && (
                <div className={styles.theologyContent}>
                  <div className={styles.theologyItem}>
                    <div className={styles.theologyLabel}>{aiAnalysis.theology.title}</div>
                    <p className={styles.theologyText}>{aiAnalysis.theology.description}</p>
                  </div>
                </div>
              )}
            </section>
          )}

          {currentTab === 3 && (
            <section className={styles.tabPane}>
              <h3 className={styles.tabTitle}>기도·연구 초안</h3>
              {loading && (
                <div className={styles.loadingBox}>
                  <Loader2 size={24} className={styles.loadingSpinner} />
                  <span>AI가 기도문/초안을 생성 중입니다...</span>
                </div>
              )}
              {!loading && aiAnalysis.draft && (
                <>
                  <div className={styles.draftDisplay}>
                    {renderMarkdown(draftText)}
                  </div>
                  <div className={styles.draftActions}>
                    <button
                      className={styles.copyButton}
                      onClick={handleCopyDraft}
                    >
                      <Copy size={16} />
                      {copied ? "복사됨" : "복사하기"}
                    </button>
                  </div>
                </>
              )}
            </section>
          )}

          {currentTab === 4 && (
            <section className={styles.tabPane}>
              <h3 className={styles.tabTitle}>후속 돌봄</h3>
              <div className={styles.followContent}>
                <p className={styles.followText}>{scenario.follow}</p>
              </div>
            </section>
          )}
        </div>

        {/* Tab Navigation & Card Button */}
        <div className={styles.tabNavigation}>
          <div className={styles.tabNav}>
            <button
              className={styles.navButton}
              onClick={() => handleTabChange("prev")}
              disabled={currentTab === 0}
            >
              <ChevronLeft size={18} /> 이전 단계
            </button>
            <button
              className={styles.navButton}
              onClick={() => handleTabChange("next")}
            >
              다음 단계 <ChevronRight size={18} />
            </button>
          </div>
          <button className={styles.cardButton} onClick={handleAddToCard}>
            목양 카드에 담기
          </button>
        </div>

        {/* Pastoral Card */}
        <section className={styles.cardSection}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>나의 목양 카드</h3>
            <span className={styles.cardCount}>{pastoralCard.length}개</span>
          </div>

          {pastoralCard.length === 0 ? (
            <p className={styles.cardEmpty}>각 단계에서 필요한 내용을 담아보세요.</p>
          ) : (
            <>
              <ul className={styles.cardList}>
                {pastoralCard.map((item) => (
                  <li key={item.id} className={styles.cardItem}>
                    <div className={styles.cardItemHeader}>
                      <div className={styles.cardItemTitle}>{item.title}</div>
                      <button
                        className={styles.cardItemDelete}
                        onClick={() => handleRemoveFromCard(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                    <p className={styles.cardItemContent}>{item.content.substring(0, 100)}...</p>
                  </li>
                ))}
              </ul>
              <button className={styles.clearButton} onClick={handleClearCard}>
                비우기
              </button>
            </>
          )}
        </section>

        <Notice variant="info" title="안내">
          이 서비스는 조사·학습·준비를 돕는 보조 도구입니다. AI 답변은 묵상과 연구를 통해 검증한 후 사용하시기 바랍니다.
        </Notice>
      </div>
    </div>
  );
}