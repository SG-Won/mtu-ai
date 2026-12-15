import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";

// Wesley comprehensive theological content
const WESLEY_CONTENT = `
존 웨슬리 표준설교 및 고급 신학 자료

1. 선행은총(Prevenient Grace) - 웨슬리 신학의 핵심
정의: 모든 인간에게 그들의 행위나 신앙 이전에 주어지는 하나님의 은총. 이는 인간에게 도덕적 능력과 선택의 자유를 회복시킨다.

전적 타락(Total Depravity)에 대한 웨슬리의 입장:
- 웨슬리는 인간이 타락했다는 것을 인정합니다.
- 그러나 그는 "전적 타락"을 절대적 무능을 의미하는 것으로 보지 않습니다.
- 대신 웨슬리는 모든 인간이 선행은총의 범위 안에 있다고 봅니다.

아우구스티누스의 은총론과의 비교:
- 아우구스티누스: 특정인만 하나님에 의해 선택되는 특별한 은총(Irresistible Grace)
- 웨슬리: 모든 인류에게 주어지는 보편적 선행은총
- 웨슬리의 비판적 수용: 아우구스티누스의 은총 개념은 존경하나, 그것의 배타성을 거부합니다.

개혁주의 예정론과의 대립:
- 칼뱅/개혁주의: 하나님의 절대 주권과 이중 예정설(electing grace and reprobating grace)
- 웨슬리: 보편적 선행은총이 모든 인간에게 선택의 자유를 제공
- 웨슬리의 비판: 예정론이 인간의 자유를 과도하게 제한하며, 이는 도덕적 책임성을 훼손한다고 봅니다.

웨슬리의 비판적 수용과 재구성:
- 하나님의 주권을 인정하면서도(아우구스티누스 전통), 인간의 자유를 보존
- 모든 인류가 은총의 범위에 포함되며(보편성), 개인의 응답이 구원에 결정적 역할
- 이것이 웨슬리의 독특한 입장: "한정적 보편주의"(Conditional Universalism)

2. 점진적 성화와 순간적 성화의 관계
점진적 성화(Gradual Sanctification):
- 거듭난 순간부터 죽음까지 계속되는 영적 성장 과정
- 대다수 그리스도인의 경험
- 성령의 인내하는 사역을 통한 변화

순간적 성화/완전한 헌신(Entire Sanctification):
- 완전한 사랑으로의 순간적 전향 경험
- 웨슬리는 이것을 가능하다고 믿었으나, 필수적이라고 하지 않습니다.
- "Full salvation" 또는 "Perfect love"라고도 표현

두 개념의 양립성:
- 대부분의 성화는 점진적 과정 속에서 일어남
- 그러나 완전한 헌신의 순간이 그 과정 중에 체험될 수 있음
- 이 둘은 모순되지 않고 보완관계

3. 칭의와 성화: 루터와의 대비
루터의 입장(종교개혁 전통):
- 칭의(Justification by Faith)를 중심: "오직 믿음으로 의롭게 됨"
- 성화는 칭의의 열매로 이해
- "동시에 의인이면서 죄인"(Simul justus et peccator)

웨슬리의 입장:
- 칭의와 성화를 명확히 구분하면서도 함께 추구
- 칭의는 법적 선언(divine forensic), 성화는 실질적 변화(actual transformation)
- 웨슬리는 성화의 현실성과 중요성을 더욱 강조

웨슬리의 비판과 발전:
- 루터의 "계속된 죄인" 개념이 그리스도인의 성화를 너무 과소평가한다고 봄
- 성화를 통한 실제적 거룩함의 추구가 가능하고 필요하다고 주장
- 이것이 종교개혁의 발전으로서 웨슬리 신학의 독자성

4. 성령의 증거(Witness of the Spirit)
정의: 성령이 우리 영에게 직접 우리가 하나님의 자녀임을 증언하는 경험

구원의 확신과 종교적 경험:
- 웨슬리는 주관적 경험을 중시합니다.
- 그러나 이를 감정주의로 보지 않습니다.
- 성령의 증거는 항상 객관적 증거(성경, 도덕적 행실, 열매)와 함께 나타나야 합니다.

주관주의 비판에 대한 대응:
- 성령의 증거만으로는 불충분합니다.
- 성경과의 일치, 그리스도인의 행실, 사랑의 열매가 함께 확인되어야 합니다.
- 이를 통해 거짓 영(False Spirit)으로부터 구분합니다.

5. 웨슬리안 사변형(Quadrilateral)
네 가지 요소의 상호작용:
1) 성경 - 최고의 권위
2) 전통 - 역사적 신학 전승
3) 이성 - 신학적 성찰 능력
4) 경험 - 종교적 경험과 증언

웨슬리 자신의 방법론:
- 웨슬리는 이 용어를 직접 사용하지 않았으나, 그의 신학 실천이 이를 반영합니다.
- 이것은 단순한 구조가 아닌 역동적 상호작용입니다.

6. 사회적 성화(Social Holiness)
핵심 주장: "그 종교가 사회적이지 않으면 종교가 아니다"

개인적 성화와 사회적 성화의 불가분성:
- 개인의 거룩함 추구와 사회정의 추구는 함께 가야 합니다.
- 웨슬리는 메소디스트 운동을 통해 가난한 자들의 교육과 돌봄을 강조했습니다.

현대적 적용:
- 구조적 불평등과 사회정의는 개인 경건만큼 중요합니다.
- 웨슬리의 전통은 사회 개혁과 영적 성장을 함께 추구합니다.

7. 종말론(Eschatology)
그리스도인의 완전성의 시간적 차원:
- 현재적 차원: 이 생애에서 완전한 사랑의 추구가 가능
- 미래적 차원: 궁극적 완성은 종말 때 완성됨

현재와 미래의 긴장:
- 웨슬리는 현재적 성화의 가능성을 주장합니다.
- 그러나 완전성이 이 세상에서 완전히 실현되지는 않음을 인정합니다.
- 따라서 그리스도인의 완전은 현세의 성화 과정이면서 동시에 종말론적 완성을 지향합니다.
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
2. 답변할 때는 제공된 자료의 어느 주제에서 나온 내용인지 명시하세요
3. 자료에 근거가 없는 경우 "제공된 자료에서는 찾을 수 없습니다"라고 명확히 답변하세요
4. 웨슬리의 신학을 정확하고 균형잡게 설명하세요
5. 비판적 평가가 필요한 경우 웨슬리의 입장과 타 전통의 입장을 명확히 구분하세요`;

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
