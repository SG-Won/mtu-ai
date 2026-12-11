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

    const prompt = `다음 성경 본문에 대해 설교 주제 4개를 JSON 배열로만 반환하세요. 설명이나 다른 텍스트는 금지입니다.

본문: ${passage}

응답 형식 (JSON 배열만):
[
  {"title": "주제 제목", "verseRef": "근거절주소", "why": "이유"}
]

응답 규칙:
- JSON 배열만 출력
- 각 객체는 title, verseRef, why 필드 필수
- 절대 다른 텍스트 추가 금지
- 절대 마크다운 블록 사용 금지`;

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
    console.log("Raw response (first 200 chars):", rawText.substring(0, 200));

    // JSON 배열 추출 (가장 긴 매치 사용)
    const jsonMatches = rawText.match(/\[[\s\S]*?\{[\s\S]*?\}[\s\S]*?\]/g);
    if (!jsonMatches || jsonMatches.length === 0) {
      console.error("Failed to extract JSON array. Response:", rawText);
      throw new Error("Could not find JSON array in response");
    }

    // 가장 긴 JSON 배열 사용 (실제 데이터가 더 길 가능성 높음)
    const jsonText = jsonMatches.reduce((a, b) => a.length > b.length ? a : b);

    let topics;
    try {
      topics = JSON.parse(jsonText);
      console.log("Parsed topics count:", topics.length);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      console.error("Attempted to parse:", jsonText.substring(0, 300));
      throw new Error(`Failed to parse JSON: ${(parseError as Error).message}`);
    }

    // 응답 검증
    if (!Array.isArray(topics) || topics.length === 0) {
      console.error("Invalid topics format - not an array or empty:", topics);
      throw new Error("No topics array in response");
    }

    // 각 주제 필드 검증
    const validTopics = topics.filter((t: any) => {
      const isValid = t && typeof t === "object" && t.title && t.verseRef && t.why;
      if (!isValid) {
        console.log("Filtered out invalid topic:", t);
      }
      return isValid;
    });

    if (validTopics.length === 0) {
      console.error("No topics passed validation:", topics);
      throw new Error("All topics missing required fields");
    }

    console.log("Successfully returned", validTopics.length, "valid topics");
    return NextResponse.json({ topics: validTopics });
  } catch (error: any) {
    console.error("suggest-topics error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
