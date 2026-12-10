import { NextRequest, NextResponse } from "next/server";

// TODO(API): 실제 AI 연결 전에는 목업으로 동작합니다
// 사 61:1-3을 입력받으면 4개의 주제 제안을 반환합니다

export async function POST(request: NextRequest) {
  try {
    const { passage } = await request.json();

    if (!passage) {
      return NextResponse.json(
        { error: "passage is required" },
        { status: 400 }
      );
    }

    // TODO(API): 실제 AI 호출 로직으로 교체
    // const response = await client.messages.create({ ... })

    // 목업 응답 (사 61:1-3을 입력했을 때의 예시 주제)
    const mockTopics = [
      {
        title: "재 대신 화관을",
        verseRef: "사 61:3",
        why: "슬픔을 기쁨으로 바꾸시는 하나님의 은혜",
      },
      {
        title: "주의 영이 나를 보내셨으니",
        verseRef: "사 61:1",
        why: "가난한 자, 마음 상한 자를 돌보는 소명",
      },
      {
        title: "무너진 곳을 다시 세우는 백성",
        verseRef: "사 61:4",
        why: "회복과 갱신의 사명",
      },
      {
        title: "기쁨으로 더해지는 의의 옷",
        verseRef: "사 61:3",
        why: "하나님이 주시는 의와 찬양의 옷",
      },
    ];

    return NextResponse.json({ topics: mockTopics });
  } catch (error: any) {
    console.error("suggest-topics error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
