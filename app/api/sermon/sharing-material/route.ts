import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface SharingRequest {
  title: string;
  bigIdea: string;
  intro: string;
  points: Array<{ heading: string; body: string }>;
  conclusion: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: SharingRequest = await request.json();
    const { title, bigIdea, intro, points, conclusion } = body;

    if (!title || !intro || !points || !conclusion) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const contentStr = `제목: ${title}\n핵심: ${bigIdea}\n\n서론: ${intro}\n\n대지들:\n${points.map(p => `${p.heading}\n${p.body}`).join("\n\n")}\n\n결론: ${conclusion}`;

    const prompt = `다음 설교를 바탕으로 소그룹 나눔 자료를 만들어주세요.

**설교 내용:**
${contentStr}

**다음 JSON 형식으로만 반환하세요:**
{
  "summary": "말씀 요약 (3줄)",
  "questions": ["나눔질문1", "나눔질문2", "나눔질문3", "나눔질문4", "나눔질문5"],
  "practice": "이번 주 실천 과제 (구체적인 행동 1가지)",
  "prayer": "마무리 기도문 (2-3줄)"
}

규칙:
- JSON만 반환 (다른 텍스트 없음)
- 나눔 질문은 개방형 질문 (yes/no 아님)
- 질문은 3-5개
- 기도문은 감정있고 실천중심`;

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    // text 타입 블록 찾기 (thinking 블록 스킵)
    const textContent = response.content.find((c: any) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      console.error("No text content found. Response types:", response.content.map((c: any) => c.type));
      throw new Error("No text response from Claude");
    }

    const content = textContent;

    const rawText = content.text.trim();
    const startIdx = rawText.indexOf("{");
    const endIdx = rawText.lastIndexOf("}");

    if (startIdx === -1 || endIdx === -1) {
      throw new Error("Could not extract JSON");
    }

    const jsonText = rawText.substring(startIdx, endIdx + 1);
    const result = JSON.parse(jsonText);

    if (!result.summary || !Array.isArray(result.questions) || !result.practice || !result.prayer) {
      throw new Error("Invalid response format");
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Sharing material error:", error);
    return NextResponse.json(
      { error: error.message || "나눔 자료 생성 실패" },
      { status: 500 }
    );
  }
}
