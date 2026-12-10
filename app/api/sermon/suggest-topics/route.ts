import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const { passage } = await request.json();

    if (!passage) {
      return NextResponse.json(
        { error: "passage is required" },
        { status: 400 }
      );
    }

    const prompt = `당신은 개신교 목사를 돕는 설교 보조 AI입니다. 웨슬리안 전통을 따릅니다.

주어진 성경 본문에서 설교 주제를 제안해주세요.

**본문:** ${passage}

다음 형식의 JSON 배열을 정확히 반환하세요. 다른 텍스트는 없어야 합니다:
[
  {
    "title": "설교 제목 (한두 문장)",
    "verseRef": "주요 절 (예: 사 61:3)",
    "why": "이 주제를 추천하는 이유"
  }
]

4개의 다양한 주제를 제안하세요. JSON만 반환하세요.`;

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 1024,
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
    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("Could not extract JSON from response");
    }

    const topics = JSON.parse(jsonMatch[0]);

    return NextResponse.json({ topics });
  } catch (error: any) {
    console.error("suggest-topics error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
