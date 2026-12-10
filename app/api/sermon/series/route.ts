import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface SeriesRequest {
  bookOrTheme: string;
  weeks: 4 | 6 | 8 | 12;
  startDate?: string;
}

interface SeriesResponse {
  seriesTitle: string;
  weeks: Array<{
    no: number;
    title: string;
    passage: string;
    date?: string;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: SeriesRequest = await request.json();
    const { bookOrTheme, weeks, startDate } = body;

    if (!bookOrTheme || !weeks) {
      return NextResponse.json(
        { error: "bookOrTheme and weeks are required" },
        { status: 400 }
      );
    }

    const prompt = `당신은 개신교 목사를 돕는 설교 보조 AI입니다. 웨슬리안 전통을 따릅니다.

${weeks}주 시리즈 설교 계획을 만드세요.

**책 또는 주제:** ${bookOrTheme}
**주 수:** ${weeks}주
${startDate ? `**시작 주일:** ${startDate}` : ""}

다음 JSON 형식으로 반환하세요:
{
  "seriesTitle": "시리즈 제목 (예: 빌립보서 — 기쁨의 편지)",
  "weeks": [
    {"no": 1, "title": "1주 제목", "passage": "본문 범위 (예: 빌립보서 1장)", "date": "날짜(선택)"},
    {"no": 2, "title": "2주 제목", "passage": "본문 범위", "date": "날짜(선택)"}
  ]
}

JSON만 반환하세요. 다른 텍스트는 없어야 합니다.`;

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
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("Failed to extract JSON. Response:", content.text.substring(0, 500));
      throw new Error("Could not extract JSON from response");
    }

    let series;
    try {
      series = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error("JSON parse error:", parseError, "Text:", jsonMatch[0].substring(0, 500));
      throw new Error("Failed to parse JSON response");
    }

    // 응답 검증
    if (!series || typeof series !== "object") {
      console.error("Invalid series format:", series);
      throw new Error("Invalid series response");
    }

    if (!series.seriesTitle || !Array.isArray(series.weeks) || series.weeks.length === 0) {
      console.error("Missing required series fields:", series);
      throw new Error("Series missing required fields");
    }

    return NextResponse.json(series);
  } catch (error: any) {
    console.error("series error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
