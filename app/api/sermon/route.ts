import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";
import { getVerses, BibleData } from "@/lib/bible";
import bibleData from "@/data/bible/sample.json";

export async function POST(request: NextRequest) {
  try {
    const { stage, data } = await request.json();

    // Stage 1: Verify Bible reference
    if (stage === 1) {
      const result = getVerses(data.reference, bibleData as BibleData);

      if (!result.verses || result.verses.length === 0) {
        return NextResponse.json(
          { error: "구절을 찾을 수 없습니다", details: result.errors },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        verses: result.verses,
        reference: data.reference,
      });
    }

    // Stage 2: Scripture Research (본문 연구)
    if (stage === 2) {
      const { reference, verses, audience, season } = data;

      const systemPrompt = `당신은 성경 주석가이자 설교자입니다.
주어진 성경 구절에 대해 다음 항목을 연구 형식으로 분석해주세요:

1. **문맥**: 이 구절 앞뒤의 맥락
2. **역사적 배경**: 당시 사회·문화적 배경
3. **핵심 단어**: 원어의 뜻과 의미 (약간의 음역과 함께)
4. **해석상 쟁점**: 여러 신학자들의 견해 (다양한 해석)

대상: ${audience === "adult" ? "장년부" : audience === "youth" ? "청년부" : "교회학교"}
절기: ${season || "일반"}

한국어로 간결하고 목사님이 준비할 때 직접 사용할 수 있는 형식으로 작성해주세요.`;

      const verseText = verses.map((v: any) => `${v.reference}: ${v.text}`).join("\n\n");

      const response = await client.messages.create({
        model: MODEL_ID,
        max_tokens: 2000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `다음 구절을 연구해주세요:\n\n${verseText}`,
          },
        ],
      });

      const textContent = response.content.find(
        (block: any) => block.type === "text"
      ) as any;

      return NextResponse.json({
        success: true,
        research: textContent?.text || "",
      });
    }

    // Stage 3: Core Message (중심 메시지 제안)
    if (stage === 3) {
      const { reference, research, audience } = data;

      const systemPrompt = `당신은 설교 구성 전문가입니다.
다음 본문 연구를 바탕으로, 이 설교의 핵심 메시지 후보 3개를 제시해주세요.

각 메시지는:
- 한 문장 (15자 이내)
- 명확한 신학적 주제
- 청중에게 실질적인 영향력

형식:
1. [메시지 1]
2. [메시지 2]
3. [메시지 3]`;

      const response = await client.messages.create({
        model: MODEL_ID,
        max_tokens: 500,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `본문: ${reference}\n\n연구:\n${research}`,
          },
        ],
      });

      const textContent = response.content.find(
        (block: any) => block.type === "text"
      ) as any;

      return NextResponse.json({
        success: true,
        messages: textContent?.text || "",
      });
    }

    // Stage 4: Outline (설교 개요)
    if (stage === 4) {
      const { reference, selectedMessage, research } = data;

      const systemPrompt = `당신은 설교 구성 전문가입니다.
주어진 중심 메시지를 바탕으로 설교 개요를 작성해주세요.

형식:
서론: [청중의 관심을 끌 질문이나 상황]

대지 1: [소제목]
- 근거: [성경 구절/근거]
- 설명: [간단한 설명]

대지 2: [소제목]
- 근거: [성경 구절/근거]
- 설명: [간단한 설명]

대지 3 (선택): [소제목]
- 근거: [성경 구절/근거]
- 설명: [간단한 설명]

결론: [청중의 결단을 촉구하는 메시지]`;

      const response = await client.messages.create({
        model: MODEL_ID,
        max_tokens: 1500,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `본문: ${reference}\n중심 메시지: ${selectedMessage}\n\n본문 연구:\n${research}`,
          },
        ],
      });

      const textContent = response.content.find(
        (block: any) => block.type === "text"
      ) as any;

      return NextResponse.json({
        success: true,
        outline: textContent?.text || "",
      });
    }

    // Stage 5: Draft (설교 초안) - Streaming
    if (stage === 5) {
      const { reference, selectedMessage, outline, duration } = data;

      const systemPrompt = `당신은 개신교 목사이자 설교 작가입니다.
주어진 개요를 바탕으로 ${duration}분 길이의 설교 초안을 작성해주세요.

규칙:
1. 본문 인용은 [[구절주소]] 형식으로 (예: [[요 3:16]])
2. 예화는 "✨ [예화 제안]" 형식으로 표시
3. 청중이 따라갈 수 있게 명확하고 단순하게
4. 감정과 논리의 균형
5. 적용으로 마무리

형식:
[서론]

[대지 1]

[대지 2]

[대지 3 - 있으면]

[결론 및 적용]`;

      const readableStream = await client.messages.stream({
        model: MODEL_ID,
        max_tokens: 3000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `본문: ${reference}
중심 메시지: ${selectedMessage}

설교 개요:
${outline}`,
          },
        ],
      });

      const encoder = new TextEncoder();
      const transformStream = new TransformStream({
        async transform(chunk: any, controller) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`)
            );
          }
        },
      });

      return new Response(readableStream.toReadableStream().pipeThrough(transformStream), {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    // Stage 6: Application and Prayer
    if (stage === 6) {
      const { selectedMessage, draft } = data;

      const systemPrompt = `당신은 목회상담 전문가입니다.
주어진 설교 초안을 바탕으로 "적용과 기도문"을 작성해주세요.

형식:
**오늘의 적용**
- 적용 1: [실천 방법]
- 적용 2: [실천 방법]
- 적용 3: [실천 방법]

**함께 하는 기도문**
[설교 내용과 연결된 기도문 - 1분 정도 분량]`;

      const response = await client.messages.create({
        model: MODEL_ID,
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `중심 메시지: ${selectedMessage}\n\n설교 초안:\n${draft}`,
          },
        ],
      });

      const textContent = response.content.find(
        (block: any) => block.type === "text"
      ) as any;

      return NextResponse.json({
        success: true,
        application: textContent?.text || "",
      });
    }

    return NextResponse.json(
      { error: "Invalid stage" },
      { status: 400 }
    );
  } catch (error: any) {
    console.error("Sermon API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
