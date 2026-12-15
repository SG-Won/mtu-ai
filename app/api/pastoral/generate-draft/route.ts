import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface DraftRequest {
  scenario: "hospital" | "bereavement" | "counseling" | "research";
  situation: string;
}

interface DraftResponse {
  content: string;
}

function buildPrompt(request: DraftRequest): string {
  const { scenario, situation } = request;

  const prompts = {
    hospital: `당신은 감리교 목사입니다. 병원에서 심방하는 상황에서 드릴 수 있는 2-3줄의 짧은 기도문을 작성하세요.

상황: ${situation}

기도문은 환자의 치유, 가족의 힘, 함께하시는 하나님의 임재에 대한 내용을 포함해주세요. 너무 길지 않되 따뜻하고 위로가 되는 기도문을 원합니다.`,

    bereavement: `당신은 감리교 목사입니다. 상실과 애도의 상황에서 드릴 수 있는 2-3줄의 짧은 기도문을 작성하세요.

상황: ${situation}

기도문은 고인을 추모하고, 남겨진 가족의 슬픔을 함께하며, 소망을 제시하는 내용을 포함해주세요.`,

    counseling: `당신은 감리교 목사이자 영적 상담자입니다. 신앙의 의심과 질문 속에 있는 사람과 함께하는 2-3줄의 기도문을 작성하세요.

상황: ${situation}

기도문은 질문하는 마음을 존중하고, 함께 걸어가겠다는 약속, 그리고 영적 성장의 과정을 담아주세요.`,

    research: `당신은 감리교 신학 연구자입니다. 다음 신학 연구 주제에 대한 1-2줄의 연구 방향을 제시해주세요.

연구 주제: ${situation}

연구의 목적, 주요 검토 대상(원전/학술지), 그리고 목양 현장에의 적용 가능성을 함축적으로 담은 텍스트를 원합니다.`
  };

  return prompts[scenario];
}

export async function POST(request: NextRequest) {
  try {
    const body: DraftRequest = await request.json();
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

    const content = textContent.text.trim();

    return NextResponse.json({ content } as DraftResponse);
  } catch (error: any) {
    console.error("Draft generation error:", error);
    return NextResponse.json(
      { error: error.message || "생성 실패" },
      { status: 500 }
    );
  }
}
