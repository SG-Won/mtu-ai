import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface VersesRequest {
  scenario: "hospital" | "bereavement" | "counseling" | "research";
  situation: string;
}

interface VerseRecommendation {
  ref: string;
  why: string;
}

interface VersesResponse {
  verses: VerseRecommendation[];
}

function buildPrompt(request: VersesRequest): string {
  const { scenario, situation } = request;

  const scenarioMap = {
    hospital: "병원 심방",
    bereavement: "장례·상실 상황",
    counseling: "신앙 상담",
    research: "신학 연구"
  };

  return `당신은 성경 전문가입니다. 다음 목양 상황에 가장 적합한 성경 구절 3-4개를 추천해주세요.

시나리오: ${scenarioMap[scenario]}
구체적 상황: ${situation}

다음 JSON 형식으로 성경 구절을 추천하세요. 구절은 반드시 실제 존재하는 구절이어야 합니다:
{
  "verses": [
    {
      "ref": "성경 구절 (예: 요 3:16, 시 23:1-4, 롬 8:38-39)",
      "why": "이 상황에 적합한 이유 (한 문장)"
    }
  ]
}

JSON만 반환하세요.`;
}

export async function POST(request: NextRequest) {
  try {
    const body: VersesRequest = await request.json();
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

    if (!result.verses || !Array.isArray(result.verses)) {
      return NextResponse.json(
        { error: "Missing verses array" },
        { status: 400 }
      );
    }

    return NextResponse.json(result as VersesResponse);
  } catch (error: any) {
    console.error("Verses recommendation error:", error);
    return NextResponse.json(
      { error: error.message || "추천 실패" },
      { status: 500 }
    );
  }
}
