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

    const prompt = `${weeks}주 시리즈 설교 계획을 JSON으로만 반환하세요. 설명 금지.

책/주제: ${bookOrTheme}
주수: ${weeks}주
${startDate ? `시작: ${startDate}` : ""}

응답 형식 (JSON 객체만):
{
  "seriesTitle": "제목",
  "weeks": [
    {"no": 1, "title": "주제", "passage": "본문", "date": "날짜(선택)"}
  ]
}

규칙:
- JSON 객체만 출력 (마크다운 블록 금지)
- 설명이나 다른 텍스트 금지
- weeks 배열은 정확히 ${weeks}개 항목`;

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

    // text 타입 블록 찾기 (thinking 블록 스킵)
    const textContent = response.content.find((c: any) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      console.error("No text content found. Response types:", response.content.map((c: any) => c.type));
      throw new Error("No text response from Claude");
    }

    const content = textContent;

    // 응답 텍스트 정제
    const rawText = content.text.trim();
    console.log("Series API raw response (first 300 chars):", rawText.substring(0, 300));

    // JSON 객체 추출 (가장 긴 매치)
    const jsonMatches = rawText.match(/\{[\s\S]*?\}/g);
    if (!jsonMatches || jsonMatches.length === 0) {
      console.error("Failed to extract JSON object. Full response:", rawText);
      throw new Error("Could not find JSON object in response");
    }

    // 가장 긴 JSON 객체 사용
    const jsonText = jsonMatches.reduce((a, b) => a.length > b.length ? a : b);

    let series;
    try {
      series = JSON.parse(jsonText);
      console.log("Parsed series successfully, weeks count:", series.weeks?.length);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      console.error("Attempted to parse:", jsonText.substring(0, 500));
      throw new Error(`Failed to parse JSON: ${(parseError as Error).message}`);
    }

    // 응답 검증
    if (!series || typeof series !== "object") {
      console.error("Invalid series format:", series);
      throw new Error("Invalid series response format");
    }

    if (!series.seriesTitle || !Array.isArray(series.weeks) || series.weeks.length === 0) {
      console.error("Missing required fields. Series:", JSON.stringify(series).substring(0, 500));
      throw new Error("Series missing seriesTitle or weeks");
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
