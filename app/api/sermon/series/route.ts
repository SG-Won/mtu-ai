import { NextRequest, NextResponse } from "next/server";

// TODO(API): 실제 AI 연결 전에는 목업으로 동작합니다
// 시리즈 계획을 생성합니다

interface SeriesRequest {
  bookOrTheme: string;
  weeks: 4 | 6 | 8 | 12;
  startDate?: string;
}

interface SeriesResponse {
  seriesTitle: string;
  weeks: Array<{
    no: number;
    title: string;
    passage: string;
    date?: string;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: SeriesRequest = await request.json();
    const { bookOrTheme, weeks } = body;

    if (!bookOrTheme || !weeks) {
      return NextResponse.json(
        { error: "bookOrTheme and weeks are required" },
        { status: 400 }
      );
    }

    // TODO(API): 실제 AI 호출 로직으로 교체
    // const response = await client.messages.create({ ... })

    // 목업 응답 (빌립보서 4주 예시)
    const mockSeries: SeriesResponse = {
      seriesTitle: "빌립보서 — 기쁨의 편지",
      weeks: [
        {
          no: 1,
          title: "매인 중에도 전해지는 복음",
          passage: "빌립보서 1장",
          date: "1월 첫 주일",
        },
        {
          no: 2,
          title: "그리스도의 마음을 품으라",
          passage: "빌립보서 2장",
          date: "1월 둘째 주일",
        },
        {
          no: 3,
          title: "푯대를 향하여 달려가는 삶",
          passage: "빌립보서 3장",
          date: "1월 셋째 주일",
        },
        {
          no: 4,
          title: "주 안에서 항상 기뻐하라",
          passage: "빌립보서 4장",
          date: "1월 넷째 주일",
        },
      ],
    };

    return NextResponse.json(mockSeries);
  } catch (error: any) {
    console.error("series error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
