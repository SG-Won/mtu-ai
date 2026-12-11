import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

interface RefineRequest {
  mode: "shorter" | "easier" | "illustration" | "apply" | "children";
  intro: string;
  points: Array<{ heading: string; verseRef: string; body: string }>;
  conclusion: string;
  preacherSlot: string;
}

function buildRefinePrompt(mode: string, intro: string, points: any[], conclusion: string, preacherSlot: string): string {
  const contentStr = `서론: ${intro}\n\n대지들:\n${points.map(p => `${p.heading} (${p.verseRef})\n${p.body}`).join("\n\n")}\n\n결론: ${conclusion}\n\n설교자 몫: ${preacherSlot}`;

  const baseModes: { [key: string]: string } = {
    shorter: `다음 설교 본문을 핵심은 유지하면서 분량을 약 30% 줄여주세요. 반복과 군더더기를 제거하세요. "설교자 몫"은 절대 건드리지 마세요.`,
    easier: `다음 설교를 중학생도 이해할 수 있게 쉽게 작성해주세요. 신학 용어와 어려운 한자어를 일상 언어로 바꾸고, 문장을 짧게 나누세요. "설교자 몫"은 그대로 두세요.`,
    illustration: `다음 설교의 각 대지에 어울리는 짧은 예화나 일상 비유를 1개씩 추가해주세요. 실제 인물이나 개인정보는 쓰지 말고, 익명화된 일반적인 상황만 사용하세요. "설교자 몫"은 건드리지 마세요.`,
    apply: `다음 설교의 각 대지 끝에 "이번 한 주 실천할 것"을 구체적인 행동 1가지로 추가하고, 결론의 적용 부분을 보강해주세요. "설교자 몫"은 그대로 두세요.`,
    children: `다음 설교를 어린이도 함께 들을 수 있게 쉬운 말, 짧은 문장, 질문과 대답 형식으로 바꾸세요. 어린이 눈높이의 비유를 1개 넣으세요. "설교자 몫"은 절대 건드리지 마세요.`,
  };

  return `${baseModes[mode] || baseModes["shorter"]}

**원본:**
${contentStr}

**다음 JSON 형식으로만 반환하세요:**
{
  "intro": "수정된 서론",
  "points": [{"heading": "대지제목", "verseRef": "절", "body": "수정된 본문"}],
  "conclusion": "수정된 결론"
}

규칙:
- JSON만 반환 (다른 텍스트 없음)
- points는 최소 3개 이상
- "설교자 몫" 내용은 절대 포함하지 말 것`;
}

export async function POST(request: NextRequest) {
  try {
    const body: RefineRequest = await request.json();
    const { mode, intro, points, conclusion, preacherSlot } = body;

    if (!mode || !intro || !points || !conclusion) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const prompt = buildRefinePrompt(mode, intro, points, conclusion, preacherSlot);

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 2048,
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
      throw new Error("Could not extract JSON from response");
    }

    const jsonText = rawText.substring(startIdx, endIdx + 1);
    const result = JSON.parse(jsonText);

    if (!result.intro || !Array.isArray(result.points) || !result.conclusion) {
      throw new Error("Invalid response format");
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Refine error:", error);
    return NextResponse.json(
      { error: error.message || "설교 수정 실패" },
      { status: 500 }
    );
  }
}
