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
  body: string;
  conclusion: string;
  preacherSlots: string[];
  evidence: string[];
  guide: string[];
  aiGenerated: true;
}

function buildPrompt(body: DraftRequest): string {
  const { mode, topic, passage, topics, event, congregationNote, memo } = body;

  const example = {
    title: "Title",
    bigIdea: "Main message",
    passage: "John 3:16",
    estMinutes: 25,
    intro: "Introduction",
    body: "1. First point\nJohn 3:16\nExplanation\n\n2. Second point\nJohn 3:17\nExplanation\n\n3. Third point\nJohn 3:18\nExplanation",
    conclusion: "Conclusion",
    preacherSlots: [],
    evidence: ["Evidence 1", "Evidence 2"],
    guide: ["Guidance 1", "Guidance 2"]
  };

  const jsonStr = JSON.stringify(example, null, 2);

  let task = "";
  if (mode === "topic") {
    task = `Topic: ${topic}`;
  } else if (mode === "verse") {
    task = `Passage: ${passage}\nTopics: ${topics?.join(", ") || "none"}`;
  } else if (mode === "lect") {
    task = `Lectionary: ${passage}`;
  } else if (mode === "event") {
    task = `Festival: ${event}${congregationNote ? `\nContext: ${congregationNote}` : ""}`;
  } else if (mode === "memo") {
    task = `Memo:\n${memo}`;
  }

  return `YOU MUST RETURN ONLY VALID JSON. NO OTHER TEXT.

Fill in this JSON object based on the task below:

${jsonStr}

TASK:
${task}

RESPONSE (JSON ONLY):`;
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
      max_tokens: 4096,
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
      return NextResponse.json(
        { error: `Claude response had no JSON. Response: ${rawText.substring(0, 500)}` },
        { status: 400 }
      );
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

    if (!draft.title || !draft.bigIdea || !draft.passage || !draft.body || typeof draft.body !== "string") {
      console.error("Missing required fields. Draft:", JSON.stringify(draft).substring(0, 500));
      throw new Error("Draft missing required fields (title, bigIdea, passage, body)");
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
