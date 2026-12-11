import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";

interface ExportRequest {
  title: string;
  bigIdea: string;
  passage: string;
  estMinutes: number;
  intro: string;
  points: Array<{ heading: string; verseRef: string; body: string }>;
  conclusion: string;
  preacherSlots?: string[];
  evidence?: Array<{ type: string; label: string; note: string; ref?: string }>;
  guide?: Array<{ kind: string; text: string }>;
  preacherSlot?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ExportRequest = await request.json();
    const { title, bigIdea, passage, estMinutes, intro, points, conclusion, preacherSlots, evidence, guide, preacherSlot } = body;

    const sections = [
      // 제목
      new Paragraph({
        children: [new TextRun({ text: title, bold: true, size: 32 })],
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 200 },
      }),

      // 기본 정보
      new Paragraph({
        text: `핵심 메시지: ${bigIdea}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `본문: ${passage}`,
        spacing: { after: 100 },
      }),
      new Paragraph({
        text: `예상 설교 시간: ${estMinutes}분`,
        spacing: { after: 300 },
      }),

      // 서론
      new Paragraph({
        children: [new TextRun({ text: "서론", bold: true })],
        spacing: { after: 100, before: 200 },
      }),
      new Paragraph({
        text: intro,
        spacing: { after: 200 },
      }),

      // 본론
      new Paragraph({
        children: [new TextRun({ text: "본론", bold: true })],
        spacing: { after: 100, before: 200 },
      }),
      ...points.flatMap((point) => [
        new Paragraph({
          children: [new TextRun({ text: point.heading, bold: true })],
          spacing: { before: 150, after: 50 },
        }),
        new Paragraph({
          children: [new TextRun({ text: `(${point.verseRef})`, italics: true })],
          spacing: { after: 100 },
        }),
        new Paragraph({
          text: point.body,
          spacing: { after: 150 },
        }),
      ]),

      // 결론
      new Paragraph({
        children: [new TextRun({ text: "결론", bold: true })],
        spacing: { after: 100, before: 200 },
      }),
      new Paragraph({
        text: conclusion,
        spacing: { after: 200 },
      }),

      // 목사 메모
      ...(preacherSlots && preacherSlots.length > 0
        ? [
            new Paragraph({
              children: [new TextRun({ text: "목사가 준비할 부분", bold: true })],
              spacing: { after: 100, before: 200 },
            }),
            ...(preacherSlot
              ? [
                  new Paragraph({
                    text: `✓ 작성 완료: ${preacherSlot}`,
                    spacing: { after: 100 },
                  }),
                ]
              : preacherSlots.map(
                  (slot) =>
                    new Paragraph({
                      text: `• ${slot}`,
                      spacing: { after: 100 },
                    })
                )),
          ]
        : preacherSlot
        ? [
            new Paragraph({
              children: [new TextRun({ text: "목사가 준비할 부분", bold: true })],
              spacing: { after: 100, before: 200 },
            }),
            new Paragraph({
              text: `✓ 작성 완료: ${preacherSlot}`,
              spacing: { after: 100 },
            }),
          ]
        : []),

      // 근거
      ...(evidence && evidence.length > 0
        ? [
            new Paragraph({
              children: [new TextRun({ text: "성경적 근거", bold: true })],
              spacing: { after: 100, before: 200 },
            }),
            ...evidence.map(
              (e) =>
                new Paragraph({
                  text: `${e.label} (${e.type}): ${e.note}${e.ref ? ` - ${e.ref}` : ""}`,
                  spacing: { after: 100 },
                })
            ),
          ]
        : []),

      // 가이드
      ...(guide && guide.length > 0
        ? [
            new Paragraph({
              children: [new TextRun({ text: "준비 가이드", bold: true })],
              spacing: { after: 100, before: 200 },
            }),
            ...guide.map(
              (g) =>
                new Paragraph({
                  text: `[${g.kind}] ${g.text}`,
                  spacing: { after: 100 },
                })
            ),
          ]
        : []),
    ];

    const doc = new Document({
      sections: [
        {
          children: sections,
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);
    const uint8Array = new Uint8Array(buffer);

    return new NextResponse(uint8Array, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(title)}.docx"`,
      },
    });
  } catch (error: any) {
    console.error("Export Word error:", error);
    return NextResponse.json(
      { error: error.message || "Word 문서 생성 실패" },
      { status: 500 }
    );
  }
}
