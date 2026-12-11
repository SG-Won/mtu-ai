import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface PrayerRequest {
  situation: "visit" | "sick" | "funeral" | "wedding" | "comfort" | "new";
  tone: "warm" | "formal";
  customContext?: string;
}

interface PrayerResponse {
  prayer: string;
  suggestion: string;
}

const situationDescriptions = {
  visit: "가정이나 직장 방문",
  sick: "병원 입원 또는 투병 중",
  funeral: "임종, 입관, 발인 상황",
  wedding: "결혼식 예식 및 축복",
  comfort: "상실, 낙심, 고난 위로",
  new: "새로운 성도 환영 및 등록",
};

function buildPrompt(request: PrayerRequest): string {
  const { situation, tone, customContext } = request;
  const desc = situationDescriptions[situation];
  const toneDesc = tone === "warm" ? "따뜻하고 개인적인" : "정중하고 형식적인";

  return `당신은 감리교 목사입니다. 다음 상황에 맞는 기도문을 작성하세요.

상황: ${customContext || desc}
톤: ${toneDesc} 톤

기도문은 2-3줄의 짧은 기도문입니다.

다음 JSON 형식으로만 반환하세요:
{
  "prayer": "2-3줄의 기도문",
  "suggestion": "이 기도문의 핵심 주제를 한 문장으로"
}

JSON만 반환하세요.`;
}

export async function POST(request: NextRequest) {
  try {
    const body: PrayerRequest = await request.json();
    const { situation, tone } = body;

    if (!situation || !tone) {
      return NextResponse.json(
        { error: "situation and tone are required" },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(body);

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 512,
      messages: [{ role: "user", content: prompt }],
    });

    const textContent = response.content.find((c: any) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("No text response from Claude");
    }

    const rawText = textContent.text.trim();
    const startIdx = rawText.indexOf("{");
    const endIdx = rawText.lastIndexOf("}");

    if (startIdx === -1 || endIdx === -1) {
      return NextResponse.json(
        { error: `No JSON in response: ${rawText.substring(0, 200)}` },
        { status: 400 }
      );
    }

    const jsonText = rawText.substring(startIdx, endIdx + 1);
    let result;

    try {
      result = JSON.parse(jsonText);
    } catch (parseError: any) {
      return NextResponse.json(
        { error: `JSON parse failed: ${parseError.message}` },
        { status: 400 }
      );
    }

    if (!result.prayer || !result.suggestion) {
      return NextResponse.json(
        { error: "Missing prayer or suggestion fields" },
        { status: 400 }
      );
    }

    return NextResponse.json(result as PrayerResponse);
  } catch (error: any) {
    console.error("Prayer generation error:", error);
    return NextResponse.json(
      { error: error.message || "기도문 생성 실패" },
      { status: 500 }
    );
  }
}
