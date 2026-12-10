import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface DraftRequest {
  mode: "topic" | "verse" | "lect" | "event" | "memo" | "series";
  topic?: string;
  passage?: string;
  topics?: string[];
  event?: string;
  congregationNote?: string;
  memo?: string;
  refine?: "shorter" | "simpler" | "illustration" | "application" | "kids";
}

interface DraftResponse {
  title: string;
  bigIdea: string;
  passage: string;
  estMinutes: number;
  intro: string;
  points: Array<{
    heading: string;
    verseRef: string;
    body: string;
  }>;
  conclusion: string;
  preacherSlots: string[];
  evidence: Array<{
    type: "scripture" | "liturgy" | "commentary";
    label: string;
    note: string;
    ref?: string;
  }>;
  guide: Array<{
    kind: "meditate" | "improve" | "caution" | "verify";
    text: string;
  }>;
  aiGenerated: true;
}

function buildPrompt(body: DraftRequest): string {
  const { mode, topic, passage, topics, event, congregationNote, memo } = body;

  const basePrompt = `설교 초안을 JSON으로만 반환하세요. 마크다운, 설명, 주석 금지. JSON만.

{
  "title": "설교 제목 (한두 문장)",
  "bigIdea": "핵심 메시지 한 문장",
  "passage": "본문 주소 (예: 사 61:1-3)",
  "estMinutes": 25,
  "intro": "서론 3-4문장",
  "points": [
    {"heading": "첫 번째 대지 제목", "verseRef": "근거 절주소", "body": "설명 3-4문장"},
    {"heading": "두 번째 대지 제목", "verseRef": "근거 절주소", "body": "설명 3-4문장"},
    {"heading": "세 번째 대지 제목", "verseRef": "근거 절주소", "body": "설명 3-4문장"}
  ],
  "conclusion": "결론 2-3문장",
  "preacherSlots": ["목사가 직접 추가할 부분 1", "목사가 직접 추가할 부분 2"],
  "evidence": [
    {"type": "scripture", "label": "본문", "note": "핵심 구절 설명", "ref": "절주소"},
    {"type": "commentary", "label": "신학", "note": "신학적 배경", "ref": ""}
  ],
  "guide": [
    {"kind": "meditate", "text": "묵상 질문 또는 적용"},
    {"kind": "improve", "text": "보완할 부분 또는 주제"}
  ]
}

필수 규칙:
1. 위 JSON만 반환 (다른 텍스트 없음)
2. points 배열은 정확히 3개 항목
3. 모든 문자열 값 사용 (숫자는 estMinutes만)
4. 큰따옴표 사용 (작은따옴표 금지)`;

  if (mode === "topic") {
    return `${basePrompt}

**모드:** 주제로 시작
**주제:** ${topic}

이 주제에 맞는 성경 본문을 선택하고, 초안을 작성하세요.`;
  }

  if (mode === "verse") {
    return `${basePrompt}

**모드:** 본문으로 시작
**본문:** ${passage}
**선택된 주제:** ${topics?.join(", ")}

이 본문과 선택된 주제를 바탕으로 초안을 작성하세요.`;
  }

  if (mode === "lect") {
    return `${basePrompt}

**모드:** 이번 주일 본문
**본문:** ${passage}

성서정과 본문을 중심으로 초안을 작성하세요.`;
  }

  if (mode === "event") {
    return `${basePrompt}

**모드:** 절기·행사 설교
**절기:** ${event}
${congregationNote ? `**회중 상황:** ${congregationNote}` : ""}

절기의 의미와 회중 상황을 고려한 초안을 작성하세요.`;
  }

  if (mode === "memo") {
    return `${basePrompt}

**모드:** 묵상 메모 정리
**메모:**
${memo}

메모를 정리하여 설교 구조(서론-대지-결론)로 재구성하세요. 메모의 핵심을 살리되, 신학적 균형을 맞추세요.`;
  }

  return basePrompt;
}

export async function POST(request: NextRequest) {
  try {
    const body: DraftRequest = await request.json();
    const { mode } = body;

    if (!mode) {
      return NextResponse.json(
        { error: "mode is required" },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(body);

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    // 응답 텍스트 정제
    let rawText = content.text.trim();
    console.log("Draft API raw response (first 500 chars):", rawText.substring(0, 500));

    // 마크다운 코드블록 제거
    rawText = rawText.replace(/^```json\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();

    // JSON 객체 추출 (한 번에)
    const jsonMatch = rawText.match(/^\{[\s\S]*\}$/);
    if (!jsonMatch) {
      // 혹은 첫 { 부터 마지막 }까지
      const startIdx = rawText.indexOf('{');
      const endIdx = rawText.lastIndexOf('}');
      if (startIdx === -1 || endIdx === -1 || startIdx >= endIdx) {
        console.error("Failed to extract JSON object. Full response:", rawText);
        throw new Error("Could not find JSON object in response");
      }
      rawText = rawText.substring(startIdx, endIdx + 1);
    }

    let draft;
    try {
      draft = JSON.parse(rawText);
      console.log("Parsed draft successfully");
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      console.error("Full response text:", rawText.substring(0, 1000));

      // 디버깅: 위치 정보 출력
      const err = parseError as any;
      if (err.message) {
        console.error("Position info from error:", err.message);
        const problemArea = rawText.substring(Math.max(0, err.message.match(/position (\d+)/)?.[1] - 50 || 0),
                                              Math.min(rawText.length, (err.message.match(/position (\d+)/)?.[1] || 0) + 50));
        console.error("Problem area:", problemArea);
      }

      throw new Error(`Failed to parse JSON: ${(parseError as Error).message}`);
    }

    // 응답 검증
    if (!draft || typeof draft !== "object") {
      console.error("Invalid draft format:", draft);
      throw new Error("Invalid draft response format");
    }

    if (!draft.title || !draft.bigIdea || !draft.passage || !Array.isArray(draft.points)) {
      console.error("Missing required fields. Draft:", JSON.stringify(draft).substring(0, 500));
      throw new Error("Draft missing required fields (title, bigIdea, passage, points)");
    }

    if (draft.points.length < 3) {
      console.warn("Draft has fewer than 3 points:", draft.points.length);
    }

    draft.aiGenerated = true;

    return NextResponse.json(draft);
  } catch (error: any) {
    console.error("draft error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
