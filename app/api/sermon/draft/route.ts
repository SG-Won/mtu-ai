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

  const basePrompt = `JSON 응답만. 다른 텍스트 없음. 반드시 유효한 JSON.

{"title":"제목","bigIdea":"핵심 한문장","passage":"본문","estMinutes":25,"intro":"서론 2-3문장","points":[{"heading":"첫번째","verseRef":"절","body":"설명"},{"heading":"두번째","verseRef":"절","body":"설명"},{"heading":"세번째","verseRef":"절","body":"설명"}],"conclusion":"결론 2문장","preacherSlots":["항목"],"evidence":[],"guide":[]}`;

  if (mode === "topic") {
    return `주제: ${topic}\n본문 선택하고 JSON으로 답변:\n${basePrompt}`;
  }

  if (mode === "verse") {
    return `본문: ${passage}\n주제: ${topics?.join(", ") || "미정"}\n위 본문과 주제로 JSON:\n${basePrompt}`;
  }

  if (mode === "lect") {
    return `성서정과 본문: ${passage}\nJSON:\n${basePrompt}`;
  }

  if (mode === "event") {
    return `절기: ${event}\n${congregationNote ? `상황: ${congregationNote}\n` : ""}JSON:\n${basePrompt}`;
  }

  if (mode === "memo") {
    return `메모:\n${memo}\n\n위 메모를 설교 구조(서론-3개 대지-결론)로 JSON:\n${basePrompt}`;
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
