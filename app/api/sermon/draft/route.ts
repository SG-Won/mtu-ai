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

  const example = JSON.stringify({
    title: "제목",
    bigIdea: "핵심",
    passage: "본문",
    estMinutes: 25,
    intro: "서론",
    points: [
      { heading: "첫번째", verseRef: "절", body: "설명" },
      { heading: "두번째", verseRef: "절", body: "설명" },
      { heading: "세번째", verseRef: "절", body: "설명" }
    ],
    conclusion: "결론",
    preacherSlots: [],
    evidence: [],
    guide: []
  }, null, 2);

  const basePrompt = `Return ONLY valid JSON. No text before or after.

Example:
${example}`;

  if (mode === "topic") {
    return `Topic: ${topic}\nSelect a Bible passage and create sermon outline in JSON format:\n${basePrompt}`;
  }

  if (mode === "verse") {
    return `Passage: ${passage}\nTopics: ${topics?.join(", ") || "none"}\n\nCreate sermon outline in JSON format:\n${basePrompt}`;
  }

  if (mode === "lect") {
    return `Lectionary passage: ${passage}\n\nCreate sermon outline in JSON format:\n${basePrompt}`;
  }

  if (mode === "event") {
    return `Festival: ${event}\n${congregationNote ? `Situation: ${congregationNote}` : ""}\n\nCreate sermon outline in JSON format:\n${basePrompt}`;
  }

  if (mode === "memo") {
    return `Memo:\n${memo}\n\nStructure memo into sermon outline (intro-3points-conclusion) in JSON format:\n${basePrompt}`;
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

    // text 타입 블록 찾기 (thinking 블록 스킵)
    const textContent = response.content.find((c: any) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      console.error("No text content found. Response types:", response.content.map((c: any) => c.type));
      throw new Error("No text response from Claude");
    }

    const content = textContent;

    // 응답 정제
    let rawText = content.text.trim();
    console.log("Draft API raw response:", rawText.substring(0, 500));

    // 마크다운 코드 블록 제거
    rawText = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();

    // 첫 { 부터 마지막 } 추출 (여러 줄 JSON 지원)
    const startIdx = rawText.indexOf('{');
    const endIdx = rawText.lastIndexOf('}');

    if (startIdx === -1 || endIdx === -1 || startIdx >= endIdx) {
      console.error("Failed to find JSON braces. Response:", rawText);
      throw new Error("No JSON found in response");
    }

    const jsonText = rawText.substring(startIdx, endIdx + 1);
    console.log("Extracted JSON (first 300 chars):", jsonText.substring(0, 300));
    console.log("JSON length:", jsonText.length);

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
