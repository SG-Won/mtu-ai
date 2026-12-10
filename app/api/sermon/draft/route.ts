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

  const basePrompt = `당신은 개신교 목사를 돕는 설교 보조 AI입니다. 웨슬리안 전통을 따릅니다.

설교 초안을 생성하세요. 다음 JSON 형식으로 반환하세요:
{
  "title": "설교 제목",
  "bigIdea": "핵심 메시지 한 문장",
  "passage": "주요 본문 (예: 사 61:1-3)",
  "estMinutes": 20,
  "intro": "서론 (3-4문장)",
  "points": [
    {"heading": "1. 대지 제목", "verseRef": "근거절", "body": "설명 (3-4문장)"},
    {"heading": "2. 대지 제목", "verseRef": "근거절", "body": "설명 (3-4문장)"},
    {"heading": "3. 대지 제목", "verseRef": "근거절", "body": "설명 (3-4문장)"}
  ],
  "conclusion": "결론 (2-3문장)",
  "preacherSlots": ["설교자가 직접 추가할 부분 1-2개"],
  "evidence": [
    {"type": "scripture", "label": "본문", "note": "설명", "ref": "절주소"},
    {"type": "liturgy", "label": "교회력", "note": "설명"}
  ],
  "guide": [
    {"kind": "meditate", "text": "묵상 질문"},
    {"kind": "improve", "text": "보완할 부분"},
    {"kind": "caution", "text": "주의할 표현"},
    {"kind": "verify", "text": "확인할 사항"}
  ]
}

JSON만 반환하세요. 다른 텍스트는 없어야 합니다.`;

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

    // JSON 파싱
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("Failed to extract JSON. Response:", content.text.substring(0, 500));
      throw new Error("Could not extract JSON from response");
    }

    let draft;
    try {
      draft = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error("JSON parse error:", parseError, "Text:", jsonMatch[0].substring(0, 500));
      throw new Error("Failed to parse JSON response");
    }

    // 응답 검증
    if (!draft || typeof draft !== "object") {
      console.error("Invalid draft format:", draft);
      throw new Error("Invalid draft response");
    }

    if (!draft.title || !draft.bigIdea || !draft.passage || !Array.isArray(draft.points)) {
      console.error("Missing required draft fields:", draft);
      throw new Error("Draft missing required fields");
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
