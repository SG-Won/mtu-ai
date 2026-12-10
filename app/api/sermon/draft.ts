import { NextRequest, NextResponse } from "next/server";

// TODO(API): 실제 AI 연결 전에는 목업으로 동작합니다
// 모드별 입력을 받아서 설교 초안을 생성합니다

interface DraftRequest {
  mode: "topic" | "verse" | "lect" | "event" | "memo" | "series";
  topic?: string;
  passage?: string;
  topics?: string[];
  event?: string;
  congregationNote?: string;
  memo?: string;
  refine?: "shorter" | "simpler" | "illustration" | "application" | "kids";
}

interface DraftResponse {
  title: string;
  bigIdea: string;
  passage: string;
  estMinutes: number;
  intro: string;
  points: Array<{
    heading: string;
    verseRef: string;
    body: string;
  }>;
  conclusion: string;
  preacherSlots: string[];
  evidence: Array<{
    type: "scripture" | "liturgy" | "commentary";
    label: string;
    note: string;
    ref?: string;
  }>;
  guide: Array<{
    kind: "meditate" | "improve" | "caution" | "verify";
    text: string;
  }>;
  aiGenerated: true;
}

export async function POST(request: NextRequest) {
  try {
    const body: DraftRequest = await request.json();
    const { mode } = body;

    if (!mode) {
      return NextResponse.json(
        { error: "mode is required" },
        { status: 400 }
      );
    }

    // TODO(API): 실제 AI 호출 로직으로 교체
    // const response = await client.messages.create({ ... })

    // 목업 응답 (사 61:1-3 기반 예시 설교)
    const mockDraft: DraftResponse = {
      title: "재 대신 화관을",
      bigIdea: "하나님은 우리의 슬픔을 외면하지 않으시고 기쁨으로 바꾸시는 분입니다.",
      passage: "사 61:1-3",
      estMinutes: 20,
      intro:
        "대림절 셋째 주일은 '기쁨의 주일'입니다. 그러나 올해를 돌아보면 기뻐하기 어려운 자리에 있는 분들도 계십니다. 오늘 본문은 바로 그런 이들에게 주시는 말씀입니다.",
      points: [
        {
          heading: "1. 슬픔의 자리에 찾아오시는 하나님",
          verseRef: "사 61:1",
          body: "주의 영은 가난한 자, 마음이 상한 자, 포로 된 자에게 보내심을 받습니다. 하나님의 기쁜 소식은 가장 낮은 자리에서 먼저 시작됩니다.",
        },
        {
          heading: "2. 바꾸시는 은혜 — 재 대신 화관",
          verseRef: "사 61:3",
          body: "재는 애통의 표시였습니다. 하나님은 그 재를 걷어 내시고 화관을 씌우십니다. 슬픔을 없던 일로 만드시는 것이 아니라, 그 자리를 기쁨의 자리로 바꾸십니다.",
        },
        {
          heading: "3. 기쁨을 전하는 공동체",
          verseRef: "사 61:4, 살전 5:16-18",
          body: "회복을 경험한 사람들이 무너진 곳을 다시 세웁니다. 교회는 받은 위로를 이웃에게 흘려보내는 공동체입니다.",
        },
      ],
      conclusion:
        "성탄을 기다리는 이 주간, 우리의 재를 주님께 내어 드리고, 받은 기쁨을 한 사람에게 나누는 한 주가 되기를 바랍니다.",
      preacherSlots: [
        "2대지 뒤에 [우리 교회 공동체가 슬픔을 함께 지난 이야기]를 직접 넣어 주세요.",
      ],
      evidence: [
        {
          type: "scripture",
          label: "본문",
          note: "설교의 중심 본문",
          ref: "사 61:1-3",
        },
        {
          type: "scripture",
          label: "본문",
          note: "예수께서 나사렛 회당에서 이 본문을 읽으심",
          ref: "눅 4:18-19",
        },
        {
          type: "scripture",
          label: "본문",
          note: "같은 주일 서신 본문 · 항상 기뻐하라",
          ref: "살전 5:16-18",
        },
        {
          type: "liturgy",
          label: "교회력",
          note: "기쁨의 주일 (Gaudete) · 대림절 셋째 주일의 전통적 주제",
        },
      ],
      guide: [
        {
          kind: "meditate",
          text: "올해 우리 공동체가 지나온 '재'의 자리는 어디였나요?",
        },
        {
          kind: "improve",
          text: "2대지에 설교자의 경험 예화를 하나 넣으면 전달력이 커집니다.",
        },
        {
          kind: "caution",
          text: "최근 상을 당한 성도가 있다면 슬픔을 서둘러 덮는 표현은 피해 주세요.",
        },
        {
          kind: "verify",
          text: "본문 인용은 교회에서 쓰는 번역본으로 다시 확인해 주세요.",
        },
      ],
      aiGenerated: true,
    };

    return NextResponse.json(mockDraft);
  } catch (error: any) {
    console.error("draft error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
