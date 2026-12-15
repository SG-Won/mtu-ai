"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { PageBanner } from "@/components/layout/PageBanner";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

interface ExampleQuestion {
  text: string;
  tags: string[];
}

const exampleQuestions: ExampleQuestion[] = [
  {
    text: "웨슬리의 선행은총 개념은 아우구스티누스의 은총론 및 칼뱅의 예정론과 어떤 신학적 차이를 가지는가?",
    tags: ["은총론", "예정론"],
  },
  {
    text: "웨슬리의 그리스도인의 완전은 점진적 성화와 순간적 성화의 관계를 어떻게 설명하는가?",
    tags: ["성화론", "완전성"],
  },
  {
    text: "웨슬리의 칭의와 성화의 관계는 루터의 이신칭의론과 어떤 차이가 있는가?",
    tags: ["칭의론", "성화론"],
  },
  {
    text: "웨슬리의 성령의 증거 교리는 구원의 확신을 개인의 종교적 경험과 어떻게 연결하는가?",
    tags: ["성령론", "구원론"],
  },
  {
    text: "웨슬리 신학에서 성경·전통·이성·경험의 관계는 어떻게 이해되어야 하는가?",
    tags: ["웨슬리안 사변형"],
  },
  {
    text: "웨슬리의 개인적 성화와 사회적 성화는 어떤 신학적 관계를 가지는가?",
    tags: ["성화론", "사회윤리"],
  },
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

  const handleTagClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.container}>
      <PageBanner
        pageName="웨슬리 Q&A"
        title="웨슬리 Q&A"
        description="존 웨슬리의 표준설교를 바탕으로 신학적 질문에 근거 있는 답변을 드립니다"
        category="학문"
      />
      <div className={styles.contentWrapper}>

      {/* Question Input */}
      <div className={styles.questionCard}>
        <label className={styles.questionLabel}>
          질문하기
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="웨슬리 신학에 대해 궁금한 점을 물어보세요..."
          rows={4}
          className={styles.questionTextarea}
        />
        <button
          onClick={handleAsk}
          disabled={loading || !question.trim()}
          className={styles.questionButton}
        >
          {loading ? "답변 생성 중..." : "질문하기"}
        </button>
      </div>

      {/* Example Questions */}
      <div className={styles.examplesCard}>
        <h3 className={styles.examplesTitle}>
          예시 질문
        </h3>
        <div className={styles.examplesList}>
          {exampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleExampleQuestion(q.text)}
              className={styles.exampleButton}
            >
              <div className={styles.exampleTagsContainer}>
                {q.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className={styles.exampleTag}
                    onClick={handleTagClick}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className={styles.exampleButtonText}>{q.text}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Response */}
      {response && (
        <div className={styles.responseCard}>
          <h3 className={styles.responseTitle}>답변</h3>
          <div className={`${styles.responseContent} ${styles.markdown}`}>
            <ReactMarkdown>{response}</ReactMarkdown>
          </div>

          {cacheStats && (
            <div className={styles.cacheStats}>
              <span className={styles.cacheStatsMonospace}>
                💾 캐시 읽기: {cacheStats.read.toLocaleString()} tokens
              </span>
            </div>
          )}
        </div>
      )}

      {!response && !loading && (
        <div className={styles.emptyState}>
          위의 예시 질문 중 하나를 선택하거나, 직접 질문을 입력해보세요
        </div>
      )}

      {/* Info Box */}
      <div className={styles.infoBox}>
        <span className={styles.infoIcon}>ℹ️</span>
        <p className={styles.infoText}>
          <strong className={styles.infoBold}>참고:</strong> 답변은 존 웨슬리의 표준설교 문헌에 기반하며, 제공된 자료에 근거가 없는 경우 그대로 표시됩니다.
        </p>
      </div>
      </div>
    </div>
  );
}
