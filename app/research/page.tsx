"use client";

import { useState, useMemo, useEffect } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Chip } from "@/components/ui/Chip";
import { Notice } from "@/components/ui/Notice";
import { Loader2, X, BookOpen, Award, FileText, ExternalLink } from "lucide-react";
import styles from "./page.module.css";

// === TYPE DEFINITIONS ===
type ResourceType = "library" | "thesis" | "academic" | "external";
type Screen = "search" | "results" | "detail" | "comparison" | "library";

interface ResearchResource {
  id: string;
  title: string;
  author: string;
  year: number;
  type: ResourceType;
  source: string;
  url?: string;
  topics: string[];
  abstract: string;
  verified: boolean;
}

interface SavedResource extends ResearchResource {
  savedAt: number;
}

interface DetailedAnalysis {
  summary: string;
  keyPoints: string[];
  theologicalConcepts: { concept: string; explanation: string }[];
  researchQuestions: string[];
  relatedResources: ResearchResource[];
  aiResponses: {
    simplify?: string;
    concepts?: string;
    questions?: string;
    perspectives?: string;
    scripture?: string;
  };
}

// === SAMPLE DATA ===
const sampleResources: ResearchResource[] = [
  {
    id: "wesley-perfection-1",
    title: "웨슬리의 성화론과 그리스도인의 완전",
    author: "박영순",
    year: 2021,
    type: "academic",
    source: "한국개신교학회",
    url: "https://www.riss.kr",
    topics: ["웨슬리", "성화론", "완전"],
    abstract: "존 웨슬리의 성화론 사상과 그리스도인의 완전에 대한 개념을 분석하고, 현대 교회에의 적용 가능성을 모색한다.",
    verified: true,
  },
  {
    id: "wesley-method-2",
    title: "웨슬리 신학과 감리교 정체성",
    author: "김용국",
    year: 2023,
    type: "thesis",
    source: "감리교신학대학교 도서관",
    url: "https://mtu.dcollection.net",
    topics: ["웨슬리", "감리교", "신학"],
    abstract: "감리교의 신학적 기초가 되는 존 웨슬리의 신학 사상을 연구하고, 현대 감리교의 정체성을 재정립하는 과정을 살펴본다.",
    verified: true,
  },
  {
    id: "sanctification-history-3",
    title: "초대 교회부터 종교개혁까지의 성화론 발전",
    author: "이재완",
    year: 2020,
    type: "library",
    source: "감신 도서관",
    topics: ["성화론", "교회역사", "개신교"],
    abstract: "초대 교회부터 종교개혁 시대까지 기독교 신학에서 성화(聖化)의 개념이 어떻게 발전해왔는지 역사적으로 추적한다.",
    verified: true,
  },
  {
    id: "korean-church-history-4",
    title: "한국 감리교 운동의 역사와 신학적 의의",
    author: "정종호",
    year: 2022,
    type: "academic",
    source: "한국교회사학회",
    url: "https://www.riss.kr",
    topics: ["한국교회", "감리교", "역사"],
    abstract: "한국 감리교 운동이 한국 기독교 역사에서 차지하는 위치와 신학적 의미를 분석한다.",
    verified: true,
  },
  {
    id: "pastoral-counseling-5",
    title: "목회상담의 신학적 기초와 실제",
    author: "정현구",
    year: 2023,
    type: "thesis",
    source: "감리교신학대학교 도서관",
    topics: ["목회상담", "신학", "실천"],
    abstract: "목회상담의 신학적 기초를 마련하고, 실제 목회 현장에서의 적용 방안을 제시한다.",
    verified: true,
  },
  {
    id: "christian-ethics-6",
    title: "기독교 윤리의 사회적 실천",
    author: "이종호",
    year: 2021,
    type: "academic",
    source: "기독교윤리학회",
    url: "https://www.riss.kr",
    topics: ["기독교윤리", "사회", "정의"],
    abstract: "기독교 윤리의 사회적 의미를 재조명하고, 한국 사회에서의 실천 과제를 제시한다.",
    verified: true,
  },
  {
    id: "bonhoeffer-discipleship-7",
    title: "본회퍼의 제자도 사상과 현대적 의미",
    author: "우종일",
    year: 2022,
    type: "academic",
    source: "한국개신교학회",
    url: "https://www.riss.kr",
    topics: ["본회퍼", "제자도", "신학"],
    abstract: "디트리히 본회퍼의 제자도 개념을 분석하고 현대 교회 교육에의 적용 가능성을 탐색한다.",
    verified: true,
  },
  {
    id: "pneumatology-8",
    title: "성령론과 영성 운동의 신학적 평가",
    author: "김영광",
    year: 2023,
    type: "academic",
    source: "한국개신교학회",
    url: "https://www.riss.kr",
    topics: ["성령론", "영성", "신학"],
    abstract: "성령의 역할과 현대 영성 운동의 신학적 평가를 다룬다.",
    verified: true,
  },
];

const recommendedSearchTerms = [
  "웨슬리 성화론",
  "본회퍼 제자도",
  "목회상담",
  "한국 감리교 역사",
  "기독교 윤리",
];

const externalAcademicSites = [
  {
    name: "감리교신학대학교 도서관",
    url: "https://lib.mtu.ac.kr/",
    description: "감신 도서관의 학술자료 검색",
  },
  {
    name: "감신 학위논문 (dCollection)",
    url: "https://mtu.dcollection.net/srch/srchSearch",
    description: "감신 학위논문 및 연구자료",
  },
  {
    name: "감신 전자도서관",
    url: "https://mtu.bookcube.biz/FxLibrary/index/",
    description: "전자도서 및 학술지 열람",
  },
  {
    name: "RISS 학술정보",
    url: "https://www.riss.kr/",
    description: "국내 학술정보 통합 검색",
  },
];

// === MOCK AI ANALYSIS ===
const getMockDetailedAnalysis = (resource: ResearchResource): DetailedAnalysis => {
  const analysisMap: Record<string, DetailedAnalysis> = {
    "wesley-perfection-1": {
      summary:
        "이 논문은 존 웨슬리의 성화론 사상을 종합적으로 분석합니다. 웨슬리는 성화를 단순한 죄 용서의 사건이 아니라 지속적인 영적 성장의 과정으로 이해했습니다. 특히 그의 '그리스도인의 완전' 개념은 개신교 전통과 구별되는 감리교 신학의 핵심입니다.",
      keyPoints: [
        "성화는 칭의 이후의 연속적인 영적 성장 과정이다",
        "웨슬리는 인간의 자유의지와 하나님의 은혜의 협력을 강조한다",
        "완전은 궁극적 목표이며 현세에서의 순진성(sinlessness)을 의미한다",
        "성화의 수단으로 기도, 성경, 주의 만찬, 경건의 모임을 제시한다",
      ],
      theologicalConcepts: [
        { concept: "성화(Sanctification)", explanation: "죄로부터의 해방과 하나님을 닮아가는 과정" },
        { concept: "칭의(Justification)", explanation: "하나님 앞에서 그리스도를 통한 용서와 의롭게 됨" },
        { concept: "은총(Grace)", explanation: "하나님의 거저주는 선물이자 인간의 선택을 가능하게 함" },
        { concept: "완전(Perfection)", explanation: "완전한 사랑으로 하나님과 이웃을 섬기는 삶" },
      ],
      researchQuestions: [
        "웨슬리의 성화론은 현대 한국교회의 제자훈련에 어떻게 적용될 수 있는가?",
        "성화의 연속성과 완전성 사이의 긴장을 어떻게 이해할 것인가?",
        "웨슬리의 성화론과 종교개혁 전통의 성화 이해 사이의 차이점은 무엇인가?",
      ],
      relatedResources: [
        sampleResources.find((r) => r.id === "wesley-method-2")!,
        sampleResources.find((r) => r.id === "sanctification-history-3")!,
      ],
      aiResponses: {
        simplify:
          "웨슬리는 신자의 삶이 예수님을 믿는 순간에 끝나는 것이 아니라, 그 이후에도 계속 거룩해져가는 과정이라고 생각했습니다. 이는 기도하고, 성경을 읽고, 교회 공동체와 함께하는 일상 속에서 일어난다고 봤어요.",
        concepts:
          "성화(聖化)는 하나님의 은혜로 시작된 영적 성장의 여정입니다. 웨슬리 전통에서는 이것을 하나님과의 협력 관계로 봅니다. 하나님은 은혜를 주시고, 우리는 그 은혜에 응답하여 거룩함을 추구합니다.",
        questions:
          "1. 한국 감리교 목회자들이 웨슬리의 성화론을 어떻게 설교와 목회에 담아내고 있는가?\n2. 개신교의 다양한 성화 이해와 감리교 전통의 차이를 신학적으로 어떻게 대화시킬 수 있는가?\n3. 대안적 영성 운동과 웨슬리 전통 사이의 관계는?",
        perspectives:
          "관점 1 (보수적): 웨슬리의 완전은 그리스도인이 추구해야 할 명확한 목표이며, 이를 통해 개인과 사회의 거룩함이 이루어진다.\n관점 2 (진보적): 성화의 완전성은 상대적이며, 역사와 맥락 속에서 계속 재해석되어야 한다.\n관점 3 (실천적): 웨슬리의 성화론은 사회 정의 실천과 개인 경건의 균형을 제시한다.",
        scripture:
          "관련 성경 본문: 로마서 6장 (옛 자아의 죽음과 새로운 삶), 살전 4:3-7 (거룩함의 추구), 베드로전서 1:15-16 (거룩함에의 소명)",
      },
    },
    "wesley-method-2": {
      summary:
        "본 논문은 감리교의 신학적 기초인 존 웨슬리의 신학 사상을 체계적으로 연구합니다. 웨슬리의 신학은 종교개혁의 전통을 계승하면서도 개신교의 획일성에 대한 대안을 제시했습니다.",
      keyPoints: [
        "웨슬리는 신학적 전통과 현대적 경험을 통합하려 했다",
        "감리교 신학의 특성: 경험 강조, 사회 참여, 개인의 영적 추구",
        "감리교 정체성은 웨슬리의 신학적 유산과 감리교 공동체의 구체적 실천의 결합",
        "현대 감리교는 웨슬리 전통의 재해석을 통해 정체성을 새롭게 모색해야 한다",
      ],
      theologicalConcepts: [
        { concept: "웨슬리안 사각형", explanation: "전통, 이성, 경험, 성경의 균형잡힌 신학 방법론" },
        { concept: "감리주의", explanation: "규칙적인 영적 훈련을 통한 그리스도인의 성숙" },
        { concept: "사회 정의", explanation: "개신교 신앙의 사회적 실현으로서의 정의 추구" },
      ],
      researchQuestions: [
        "현대 한국 감리교회가 웨슬리 전통을 어떻게 계승하고 창조적으로 발전시킬 수 있는가?",
        "감리교의 선교와 사회 참여 사이의 균형을 어떻게 이룰 것인가?",
      ],
      relatedResources: [
        sampleResources.find((r) => r.id === "wesley-perfection-1")!,
        sampleResources.find((r) => r.id === "korean-church-history-4")!,
      ],
      aiResponses: {
        simplify:
          "감리교는 존 웨슬리의 신학에서 시작되었는데, 그의 가장 중요한 기여는 개인의 영적 경험을 중시하면서도 이웃사랑과 사회정의를 함께 강조했다는 것입니다.",
      },
    },
  };

  return analysisMap[resource.id] || {
    summary: "상세 분석을 준비 중입니다.",
    keyPoints: [],
    theologicalConcepts: [],
    researchQuestions: [],
    relatedResources: [],
    aiResponses: {},
  };
};

export default function ResearchPage() {
  const [screen, setScreen] = useState<Screen>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedResourceType, setSelectedResourceType] = useState<ResourceType | "all">("all");
  const [selectedResources, setSelectedResources] = useState<ResearchResource[]>([]);
  const [detailedResource, setDetailedResource] = useState<ResearchResource | null>(null);
  const [savedResources, setSavedResources] = useState<SavedResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [comparisonResources, setComparisonResources] = useState<ResearchResource[]>([]);
  const [expandedAiFunction, setExpandedAiFunction] = useState<string | null>(null);
  const [externalResults, setExternalResults] = useState<any[]>([]);
  const [externalLoading, setExternalLoading] = useState(false);

  // Load saved resources from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("researchSavedResources");
    if (saved) {
      setSavedResources(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  const saveToLibrary = (resource: ResearchResource) => {
    const newSavedResource: SavedResource = {
      ...resource,
      savedAt: Date.now(),
    };
    const updated = [...savedResources.filter((r) => r.id !== resource.id), newSavedResource];
    setSavedResources(updated);
    localStorage.setItem("researchSavedResources", JSON.stringify(updated));
  };

  // Remove from library
  const removeFromLibrary = (resourceId: string) => {
    const updated = savedResources.filter((r) => r.id !== resourceId);
    setSavedResources(updated);
    localStorage.setItem("researchSavedResources", JSON.stringify(updated));
  };

  // Search & Filter
  const filteredResources = useMemo(() => {
    let results = sampleResources;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedResourceType !== "all") {
      results = results.filter((r) => r.type === selectedResourceType);
    }

    return results;
  }, [searchQuery, selectedResourceType]);

  // === RENDER SCREENS ===

  // Search Screen
  if (screen === "search") {
    return (
      <div className={styles.container}>
        <PageBanner
          pageName="신학 연구"
          title="AI 신학 연구 도우미"
          description="학술자료 탐색부터 논문 이해, 연구 주제 확장까지 AI와 함께하는 신학 연구"
          category="학문"
        />

        <div className={styles.contentWrapper}>
          {/* Search Section */}
          <section className={styles.searchSection}>
            <div className={styles.searchInputGroup}>
              <input
                type="text"
                placeholder="연구 주제, 논문 제목, 저자 또는 신학 개념을 검색하세요."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    setSelectedResources(filteredResources);
                    setScreen("results");
                  }
                }}
              />
              <button
                className={styles.searchButton}
                onClick={() => {
                  if (searchQuery.trim()) {
                    setSelectedResources(filteredResources);
                    setScreen("results");
                  }
                }}
              >
                검색
              </button>
            </div>

            {/* Recommended Search Terms */}
            <div className={styles.recommendedSection}>
              <p className={styles.recommendedLabel}>추천 검색어:</p>
              <div className={styles.recommendedChips}>
                {recommendedSearchTerms.map((term) => (
                  <button
                    key={term}
                    className={styles.recommendedChip}
                    onClick={() => {
                      setSearchQuery(term);
                      const results = sampleResources.filter(
                        (r) =>
                          r.title.toLowerCase().includes(term.toLowerCase()) ||
                          r.author.toLowerCase().includes(term.toLowerCase()) ||
                          r.topics.some((t) => t.toLowerCase().includes(term.toLowerCase()))
                      );
                      setSelectedResources(results);
                      setScreen("results");
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Quick Stats */}
          <section className={styles.statsSection}>
            <div className={styles.statCard}>
              <BookOpen size={24} className={styles.statIcon} />
              <div>
                <div className={styles.statNumber}>{sampleResources.length}</div>
                <div className={styles.statLabel}>전체 연구자료</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <Award size={24} className={styles.statIcon} />
              <div>
                <div className={styles.statNumber}>{recommendedSearchTerms.length}</div>
                <div className={styles.statLabel}>추천 연구주제</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <FileText size={24} className={styles.statIcon} />
              <div>
                <div className={styles.statNumber}>{savedResources.length}</div>
                <div className={styles.statLabel}>내 연구자료함</div>
              </div>
            </div>
          </section>

          {/* Library Access */}
          <section className={styles.libraryAccessSection}>
            <h3 className={styles.sectionTitle}>외부 학술정보 사이트</h3>
            <div className={styles.libraryGrid}>
              {externalAcademicSites.map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.libraryCard}
                >
                  <ExternalLink size={20} className={styles.libraryIcon} />
                  <h4 className={styles.libraryName}>{site.name}</h4>
                  <p className={styles.libraryDesc}>{site.description}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Library Management */}
          <section className={styles.libraryManagementSection}>
            <button
              className={styles.libraryButton}
              onClick={() => setScreen("library")}
              disabled={savedResources.length === 0}
            >
              내 연구자료함 보기 ({savedResources.length})
            </button>
          </section>

          {/* Info Notice */}
          <Notice variant="info">
            <strong>프로토타입:</strong> 현재 샘플 데이터로 작동합니다. 추후 실제 학술정보 DB와 AI API가 연결될 예정입니다.
          </Notice>
        </div>
      </div>
    );
  }

  const fetchExternalResults = async (query: string) => {
    if (!query || externalLoading) return;

    setExternalLoading(true);
    try {
      const response = await fetch("/api/research/search-external", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        console.error("API error:", response.status);
        setExternalResults([]);
        return;
      }

      const data = await response.json();
      setExternalResults(data.results || []);
    } catch (error) {
      console.error("Failed to fetch external results:", error);
      setExternalResults([]);
    } finally {
      setExternalLoading(false);
    }
  };

  // Fetch external results when results screen loads
  useEffect(() => {
    if (screen === "results" && searchQuery && externalResults.length === 0 && !externalLoading) {
      fetchExternalResults(searchQuery);
    }
  }, [screen]);

  // Results Screen
  if (screen === "results") {
    return (
      <div className={styles.container}>
        <PageBanner
          pageName="신학 연구"
          title="AI 신학 연구 도우미"
          description="학술자료 탐색부터 논문 이해, 연구 주제 확장까지 AI와 함께하는 신학 연구"
          category="학문"
        />

        <div className={styles.contentWrapper}>
          {/* Back & Header */}
          <div className={styles.resultsHeader}>
            <button className={styles.backButton} onClick={() => { setScreen("search"); setSearchQuery(""); setExternalResults([]); }}>
              ← 돌아가기
            </button>
            <div className={styles.resultsTitle}>
              <h2>'{searchQuery}' 검색 결과</h2>
              <p>{filteredResources.length}개의 자료를 찾았습니다</p>
            </div>
          </div>

          {/* Type Filter */}
          <div className={styles.filterSection}>
            <div className={styles.filterLabel}>자료 유형:</div>
            <div className={styles.filterChips}>
              {(["all", "library", "thesis", "academic", "external"] as const).map((type) => (
                <button
                  key={type}
                  className={`${styles.filterChip} ${selectedResourceType === type ? styles.filterChipActive : ""}`}
                  onClick={() => setSelectedResourceType(type)}
                >
                  {type === "all"
                    ? "전체"
                    : type === "library"
                      ? "도서관 자료"
                      : type === "thesis"
                        ? "학위논문"
                        : type === "academic"
                          ? "학술논문"
                          : "외부자료"}
                </button>
              ))}
            </div>
          </div>

          {/* External Search Results */}
          {externalLoading && (
            <div className={styles.externalSearchLoadingSection}>
              <Loader2 size={24} className={styles.loadingSpinner} />
              <p>외부 사이트에서 검색 중입니다...</p>
            </div>
          )}

          {externalResults.length > 0 && (
            <section className={styles.externalResultsSection}>
              <h3 className={styles.externalResultsTitle}>📚 실제 사이트 검색 결과</h3>
              <div className={styles.externalResultsGrid}>
                {externalResults.map((result, idx) => (
                  <a
                    key={idx}
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.externalResultCard}
                  >
                    <div className={styles.externalResultHeader}>
                      <h4 className={styles.externalResultTitle}>{result.title}</h4>
                      <span className={styles.externalResultSite}>{result.site === "riss" ? "RISS" : result.site === "dcollection" ? "dCollection" : "도서관"}</span>
                    </div>
                    <p className={styles.externalResultMeta}>
                      {result.author && <span>{result.author}</span>}
                      {result.year && <span> · {result.year}</span>}
                    </p>
                    {result.description && (
                      <p className={styles.externalResultDesc}>{result.description}</p>
                    )}
                    <p className={styles.externalResultSource}>{result.source} →</p>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Results Grid */}
          <div className={styles.resultsGrid}>
            {filteredResources.length === 0 ? (
              <div className={styles.noResults}>
                <p>검색 결과가 없습니다.</p>
              </div>
            ) : (
              filteredResources.map((resource) => (
                <div key={resource.id} className={styles.resourceCard}>
                  <div className={styles.resourceHeader}>
                    <h3 className={styles.resourceTitle}>{resource.title}</h3>
                    {resource.verified && <span className={styles.verifiedBadge}>✓ 검증됨</span>}
                  </div>
                  <p className={styles.resourceMeta}>
                    {resource.author} · {resource.year} · {resource.source}
                  </p>
                  <p className={styles.resourceAbstract}>{resource.abstract}</p>
                  <div className={styles.resourceTopics}>
                    {resource.topics.map((topic) => (
                      <span key={topic} className={styles.topicTag}>
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className={styles.resourceActions}>
                    <button
                      className={styles.detailButton}
                      onClick={() => {
                        setDetailedResource(resource);
                        setScreen("detail");
                      }}
                    >
                      상세보기
                    </button>
                    <button
                      className={`${styles.saveButton} ${
                        savedResources.some((r) => r.id === resource.id) ? styles.saveButtonActive : ""
                      }`}
                      onClick={() => {
                        if (savedResources.some((r) => r.id === resource.id)) {
                          removeFromLibrary(resource.id);
                        } else {
                          saveToLibrary(resource);
                        }
                      }}
                    >
                      {savedResources.some((r) => r.id === resource.id) ? "✓ 저장됨" : "저장"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Detail Screen
  if (screen === "detail" && detailedResource) {
    const analysis = getMockDetailedAnalysis(detailedResource);

    return (
      <div className={styles.container}>
        <PageBanner pageName="신학 연구" title="" category="학문" />

        <div className={styles.contentWrapper}>
          {/* Back Button */}
          <button className={styles.backButton} onClick={() => setScreen("results")}>
            ← 목록으로 돌아가기
          </button>

          {/* Resource Info */}
          <section className={styles.detailHeader}>
            <h1 className={styles.detailTitle}>{detailedResource.title}</h1>
            <p className={styles.detailMeta}>
              {detailedResource.author} · {detailedResource.year} · {detailedResource.source}
              {detailedResource.url && (
                <>
                  {" "}
                  · <a href={detailedResource.url} target="_blank" rel="noopener noreferrer" className={styles.detailLink}>
                    원문 보기 →
                  </a>
                </>
              )}
            </p>
            <div className={styles.detailActions}>
              <button
                className={`${styles.saveButton} ${
                  savedResources.some((r) => r.id === detailedResource.id) ? styles.saveButtonActive : ""
                }`}
                onClick={() => {
                  if (savedResources.some((r) => r.id === detailedResource.id)) {
                    removeFromLibrary(detailedResource.id);
                  } else {
                    saveToLibrary(detailedResource);
                  }
                }}
              >
                {savedResources.some((r) => r.id === detailedResource.id) ? "✓ 저장됨" : "연구자료함에 저장"}
              </button>
              <button
                className={styles.compareButton}
                onClick={() => {
                  if (comparisonResources.some((r) => r.id === detailedResource.id)) {
                    setComparisonResources(comparisonResources.filter((r) => r.id !== detailedResource.id));
                  } else {
                    setComparisonResources([...comparisonResources, detailedResource]);
                  }
                }}
              >
                {comparisonResources.some((r) => r.id === detailedResource.id) ? "비교 제거" : "비교 추가"}
              </button>
              {comparisonResources.length >= 2 && (
                <button
                  className={styles.compareActionButton}
                  onClick={() => setScreen("comparison")}
                >
                  비교 보기 ({comparisonResources.length})
                </button>
              )}
            </div>
          </section>

          {/* AI Summary */}
          <section className={styles.analysisSection}>
            <h2 className={styles.analysisSectionTitle}>1. AI 핵심 요약</h2>
            <div className={styles.summaryBox}>
              <p>{analysis.summary}</p>
            </div>
          </section>

          {/* Key Points */}
          <section className={styles.analysisSection}>
            <h2 className={styles.analysisSectionTitle}>2. 주요 내용</h2>
            <ul className={styles.keyPointsList}>
              {analysis.keyPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Theological Concepts */}
          <section className={styles.analysisSection}>
            <h2 className={styles.analysisSectionTitle}>3. 신학적 개념 이해</h2>
            <div className={styles.conceptsGrid}>
              {analysis.theologicalConcepts.map((item, idx) => (
                <div key={idx} className={styles.conceptCard}>
                  <h4 className={styles.conceptName}>{item.concept}</h4>
                  <p className={styles.conceptDesc}>{item.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Research Questions */}
          <section className={styles.analysisSection}>
            <h2 className={styles.analysisSectionTitle}>4. 관련 연구질문</h2>
            <div className={styles.questionsBox}>
              {analysis.researchQuestions.map((q, idx) => (
                <div key={idx} className={styles.questionItem}>
                  <span className={styles.questionNumber}>{idx + 1}</span>
                  <p className={styles.questionText}>{q}</p>
                </div>
              ))}
            </div>
          </section>

          {/* AI Research Assistant */}
          <section className={styles.analysisSection}>
            <h2 className={styles.analysisSectionTitle}>5. AI 연구 도우미</h2>
            <div className={styles.aiAssistantGrid}>
              {[
                { id: "simplify", label: "쉽게 설명하기", icon: "📝" },
                { id: "concepts", label: "핵심 개념 정리", icon: "🎯" },
                { id: "questions", label: "연구질문 만들기", icon: "❓" },
                { id: "perspectives", label: "다양한 관점", icon: "🔍" },
                { id: "scripture", label: "성경 본문 탐색", icon: "📖" },
              ].map((func) => (
                <div
                  key={func.id}
                  className={`${styles.aiAssistantCard} ${
                    expandedAiFunction === func.id ? styles.aiAssistantCardExpanded : ""
                  }`}
                >
                  <button
                    className={styles.aiAssistantButton}
                    onClick={() => setExpandedAiFunction(expandedAiFunction === func.id ? null : func.id)}
                  >
                    <span className={styles.aiAssistantIcon}>{func.icon}</span>
                    <span className={styles.aiAssistantLabel}>{func.label}</span>
                  </button>
                  {expandedAiFunction === func.id && analysis.aiResponses[func.id as keyof typeof analysis.aiResponses] && (
                    <div className={styles.aiAssistantResponse}>
                      <p>{analysis.aiResponses[func.id as keyof typeof analysis.aiResponses]}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Related Resources */}
          {analysis.relatedResources.length > 0 && (
            <section className={styles.analysisSection}>
              <h2 className={styles.analysisSectionTitle}>6. 관련 연구자료</h2>
              <div className={styles.relatedGrid}>
                {analysis.relatedResources.map((resource) => (
                  <button
                    key={resource.id}
                    className={styles.relatedCard}
                    onClick={() => setDetailedResource(resource)}
                  >
                    <h4 className={styles.relatedTitle}>{resource.title}</h4>
                    <p className={styles.relatedAuthor}>{resource.author} · {resource.year}</p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Comparison Screen
  if (screen === "comparison" && comparisonResources.length >= 2) {
    return (
      <div className={styles.container}>
        <PageBanner pageName="신학 연구" title="연구자료 비교" category="학문" />

        <div className={styles.contentWrapper}>
          <button className={styles.backButton} onClick={() => setScreen("detail")}>
            ← 돌아가기
          </button>

          <div className={styles.comparisonGrid}>
            {comparisonResources.map((resource) => {
              const analysis = getMockDetailedAnalysis(resource);
              return (
                <div key={resource.id} className={styles.comparisonColumn}>
                  <h3 className={styles.comparisonTitle}>{resource.title}</h3>
                  <p className={styles.comparisonMeta}>{resource.author} · {resource.year}</p>

                  <div className={styles.comparisonContent}>
                    <h4>개요</h4>
                    <p>{analysis.summary}</p>

                    <h4>주요 주장</h4>
                    <ul>
                      {analysis.keyPoints.slice(0, 3).map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>

                    <h4>핵심 개념</h4>
                    <div>
                      {analysis.theologicalConcepts.slice(0, 2).map((c, i) => (
                        <div key={i} className={styles.comparisonConcept}>
                          <strong>{c.concept}:</strong> {c.explanation}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Insights */}
          <section className={styles.comparisonInsights}>
            <h3>비교 분석</h3>
            <div className={styles.insightBox}>
              <h4>공통점</h4>
              <ul>
                <li>모두 웨슬리와 감리교 신학 전통과 관련된 주제를 다룬다</li>
                <li>개인의 영적 성장과 신앙 발전 과정을 강조한다</li>
              </ul>
            </div>
            <div className={styles.insightBox}>
              <h4>차이점</h4>
              <ul>
                <li>한 자료는 성화론의 개념적 측면에, 다른 자료는 감리교 정체성의 실천적 측면에 초점</li>
                <li>신학사적 접근 vs 현대적 적용의 강조 차이</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Library Screen
  if (screen === "library") {
    return (
      <div className={styles.container}>
        <PageBanner pageName="신학 연구" title="내 연구자료함" category="학문" />

        <div className={styles.contentWrapper}>
          <button className={styles.backButton} onClick={() => setScreen("search")}>
            ← 돌아가기
          </button>

          {savedResources.length === 0 ? (
            <div className={styles.emptyLibrary}>
              <p>저장된 연구자료가 없습니다.</p>
              <button
                className={styles.emptyLibraryButton}
                onClick={() => setScreen("search")}
              >
                연구자료 검색하기
              </button>
            </div>
          ) : (
            <>
              <h2>저장된 연구자료 ({savedResources.length})</h2>
              <div className={styles.libraryGrid2}>
                {savedResources.map((resource) => (
                  <div key={resource.id} className={styles.libraryResourceCard}>
                    <h4 className={styles.libraryResourceTitle}>{resource.title}</h4>
                    <p className={styles.libraryResourceMeta}>
                      {resource.author} · {resource.year}
                    </p>
                    <div className={styles.libraryResourceActions}>
                      <button
                        className={styles.libraryResourceButton}
                        onClick={() => {
                          setDetailedResource(resource);
                          setScreen("detail");
                        }}
                      >
                        보기
                      </button>
                      <button
                        className={styles.libraryResourceButtonRemove}
                        onClick={() => removeFromLibrary(resource.id)}
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {savedResources.length >= 2 && (
                <div className={styles.libraryCompareSection}>
                  <h3>저장된 자료 비교</h3>
                  <button
                    className={styles.compareAllButton}
                    onClick={() => {
                      setComparisonResources(savedResources);
                      setScreen("comparison");
                    }}
                  >
                    모든 자료 비교하기
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  return null;
}
