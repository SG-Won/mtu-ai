import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

// Sample Wesley sermon content (placeholder)
const WESLEY_CONTENT = `
존 웨슬리 표준설교 및 고급 신학 자료

1. 선행은총(Prevenient Grace)
웨슬리는 성화를 그리스도인이 거듭난 후에 성령의 사역을 통해 점진적으로 거룩해지는 과정으로 이해했습니다.
성화는 순간적인 사건이 아닌 평생의 과정이며, 완전한 성화는 이 땅에서 완성되지 않습니다.

2. 은총의 수단(The Means of Grace)
웨슬리는 은총의 수단을 하나님의 은총을 받는 주요 방법으로 제시했습니다:
- 기도 (Prayer)
- 성경 읽기 (Searching the Scriptures)
- 성찬 (Holy Communion)
- 금식 (Fasting)
- 기독교 교제 (Christian Conference)

3. 그리스도인의 완전성(Christian Perfection)
웨슬리의 완전성 개념은 도덕적 완벽함을 의미하지 않으며, 오직 완전한 사랑, 즉 하나님과 이웃을 온전히 사랑하는 상태를 의미합니다.
이러한 완전성은 이 생애에서 도달 가능하며, 성령의 사역과 그리스도인의 헌신을 통해 추구되어야 합니다.

4. 의지의 자유(Free Will)
웨슬리는 인간에게 도덕적 행위에 있어 의지의 자유가 있다고 주장했습니다.
선행도덕법에 의해 하나님의 뜻이 계시되며, 인간은 선택의 자유를 가집니다.

5. 보편적 구원(Universal Redemption)
웨슬리는 그리스도의 속죄가 모든 인류를 위한 것이라고 믿었으나, 모든 이가 구원받는 것은 아니며,
각자가 믿음으로 반응해야 한다고 강조했습니다.
`;

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { error: "질문을 입력해주세요" },
        { status: 400 }
      );
    }

    const systemPrompt = `당신은 존 웨슬리의 신학과 사상에 대한 전문가 조교입니다.
다음의 웨슬리 설교 자료를 바탕으로 사용자의 질문에 답변해주세요.

**웨슬리 설교 자료:**
${WESLEY_CONTENT}

**답변 규칙:**
1. 항상 한국어로 답변하세요
2. 답변할 때는 제공된 자료의 어느 설교에서 나온 내용인지 명시하세요
3. 자료에 근거가 없는 경우 "제공된 자료에서는 찾을 수 없습니다"라고 명확히 답변하세요
4. 웨슬리의 신학을 정확하고 균형잡게 설명하세요
5. 실질적이고 도움이 되는 답변을 제공하세요`;

    const response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 1024,
      system: [
        {
          type: "text",
          text: systemPrompt,
          cache_control: { type: "ephemeral" },
        },
      ] as any,
      messages: [
        {
          role: "user",
          content: question,
        },
      ],
    });

    const textContent = response.content.find(
      (block: any) => block.type === "text"
    ) as any;
    const answer = textContent?.text || "";

    // Extract cache statistics if available
    const cacheStats = {
      read: response.usage?.cache_read_input_tokens || 0,
      creation: response.usage?.cache_creation_input_tokens || 0,
    };

    return NextResponse.json({
      response: answer,
      cacheStats,
    });
  } catch (error: any) {
    console.error("Wesley API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
