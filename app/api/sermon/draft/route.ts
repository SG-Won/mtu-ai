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

  const basePrompt = `오직 JSON만 반환하세요. 도구 사용 금지. 텍스트 금지. JSON만.

이 JSON 한 줄을 반환하되, 필드만 채우세요:
{"title":"제목","bigIdea":"핵심","passage":"본문","estMinutes":25,"intro":"서론","points":[{"heading":"1","verseRef":"절","body":"설명"},{"heading":"2","verseRef":"절","body":"설명"},{"heading":"3","verseRef":"절","body":"설명"}],"conclusion":"결론","preacherSlots":["항목1","항목2"],"evidence":[{"type":"scripture","label":"라","note":"설명","ref":"절"}],"guide":[{"kind":"meditate","text":"텍스트"},{"kind":"improve","text":"텍스트"}]}

의무사항:
1. 위 JSON 구조 그대로 사용
2. 도구 호출 금지
3. 한 줄만
4. 줄바꿈 금지
5. 다른 텍스트 없음`;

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
    console.log("Response type:", content.type);
    console.log("Full response:", JSON.stringify(response).substring(0, 500));

    if (content.type !== "text") {
      console.error("Expected text, got:", content.type, "Full content:", JSON.stringify(content));
      throw new Error(`Unexpected response type: ${content.type}`);
    }

    // 응답 정제
    let rawText = content.text.trim();
    console.log("Draft API raw response (first 300 chars):", rawText.substring(0, 300));

    // 마크다운 블록 제거
    rawText = rawText.replace(/^```[\w]*\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();

    // 첫 { 부터 마지막 } 추출
    const startIdx = rawText.indexOf('{');
    const endIdx = rawText.lastIndexOf('}');

    if (startIdx === -1 || endIdx === -1 || startIdx >= endIdx) {
      console.error("No JSON object found in response:", rawText);
      throw new Error("Could not find JSON object in response");
    }

    const jsonText = rawText.substring(startIdx, endIdx + 1);
    console.log("Extracted JSON (first 200 chars):", jsonText.substring(0, 200));

    let draft;
    try {
      draft = JSON.parse(jsonText);
      console.log("✓ Parsed draft successfully, fields:", Object.keys(draft).join(","));
    } catch (parseError) {
      const err = parseError as any;
      const posMatch = err.message?.match(/position (\d+)/);
      const position = posMatch ? parseInt(posMatch[1]) : 0;

      // 문제 영역 출력
      const start = Math.max(0, position - 80);
      const end = Math.min(jsonText.length, position + 80);
      const problemArea = jsonText.substring(start, end);

      console.error("JSON parse error at position", position);
      console.error("Problem area:", problemArea);
      console.error("Full error:", err.message);

      throw new Error(`JSON 파싱 실패 위치 ${position}: ${err.message}`);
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
