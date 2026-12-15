import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface TheologyRequest {
  scenario: "hospital" | "bereavement" | "counseling" | "research";
  situation: string;
}

interface TheologyResponse {
  title: string;
  description: string;
}

function buildPrompt(request: TheologyRequest): string {
  const { scenario, situation } = request;

  const scenarioMap = {
    hospital: "병원 심방",
    bereavement: "장례·상실 상황",
    counseling: "신앙 상담",
    research: "신학 연구"
  };

  return `당신은 감리교 신학 전문가입니다. 웨슬리 신학과 감리교 신학 관점에서 다음 목양 상황을 분석해주세요.

시나리오: ${scenarioMap[scenario]}
구체적 상황: ${situation}

다음 JSON 형식으로 신학적 근거를 제시하세요:
{
  "title": "웨슬리/감리교 신학의 핵심 개념 (5-10자)",
  "description": "이 상황과 관련된 신학적 성찰과 목회적 적용 (100-150자)"
}

JSON만 반환하세요.`;
}

export async function POST(request: NextRequest) {
  try {
    const body: TheologyRequest = await request.json();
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

    if (!result.title || !result.description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    return NextResponse.json(result as TheologyResponse);
  } catch (error: any) {
    console.error("Theology analysis error:", error);
    return NextResponse.json(
      { error: error.message || "분석 실패" },
      { status: 500 }
    );
  }
}
