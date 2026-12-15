import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface GuidanceRequest {
  scenario: "hospital" | "bereavement" | "counseling" | "research";
  situation: string;
}

interface GuidanceResponse {
  approach: string;
  question: string;
  avoid: string;
}

function buildPrompt(request: GuidanceRequest): string {
  const { scenario, situation } = request;

  const scenarioMap = {
    hospital: "병원 심방",
    bereavement: "장례·상실 상황",
    counseling: "신앙 상담",
    research: "신학 연구"
  };

  return `당신은 감리교 목사이자 목양 전문가입니다. 다음 목양 상황에 대해 목회적 접근법을 제시해주세요.

시나리오: ${scenarioMap[scenario]}
구체적 상황: ${situation}

다음 JSON 형식으로 목회적 지침을 제시하세요:
{
  "approach": "이 상황에 맞는 목회적 접근 방식 (1-2문장)",
  "question": "대화를 나눌 때 묻기 좋은 열린 질문 한 가지",
  "avoid": "피해야 할 표현이나 태도 (1-2가지)"
}

JSON만 반환하세요.`;
}

export async function POST(request: NextRequest) {
  try {
    const body: GuidanceRequest = await request.json();
    const { scenario, situation } = body;

    if (!scenario || !situation) {
      return NextResponse.json(
        { error: "scenario and situation are required" },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(body);

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 1024,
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

    if (!result.approach || !result.question || !result.avoid) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    return NextResponse.json(result as GuidanceResponse);
  } catch (error: any) {
    console.error("Guidance analysis error:", error);
    return NextResponse.json(
      { error: error.message || "분석 실패" },
      { status: 500 }
    );
  }
}
