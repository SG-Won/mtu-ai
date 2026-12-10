import { NextRequest, NextResponse } from "next/server";
import { client, MODEL_ID } from "@/lib/claude";
import { getVerses, searchKeyword, BibleData } from "@/lib/bible";
import sampleData from "@/data/bible/sample.json";
import krvData from "@/data/bible/krv.json";
import kjvData from "@/data/bible/kjv.json";

// Tool definitions for Claude
const tools: any[] = [
  {
    name: "lookup_verse",
    description:
      "Look up a specific Bible verse using a reference like '요 3:16', 'John 3:16-18', or '시 23:1-4'. Returns the full text.",
    input_schema: {
      type: "object",
      properties: {
        reference: {
          type: "string",
          description:
            "Bible reference (e.g., '요 3:16', 'John 3:16', '시 23')",
        },
      },
      required: ["reference"],
    },
  },
  {
    name: "search_bible",
    description:
      "Search Bible text for keywords like '사랑', 'love', '구원', 'salvation'",
    input_schema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keyword",
        },
        limit: {
          type: "number",
          description: "Maximum number of results (default: 10)",
          default: 10,
        },
      },
      required: ["query"],
    },
  },
];

function processToolCall(
  toolName: string,
  toolInput: Record<string, any>,
  version: "krv" | "kjv" | "sample" = "sample"
): string {
  const selectedData = getBibleData(version);
  if (toolName === "lookup_verse") {
    const result = getVerses(toolInput.reference, selectedData, version);
    return JSON.stringify(result);
  } else if (toolName === "search_bible") {
    const results = searchKeyword(
      toolInput.query,
      selectedData,
      toolInput.limit || 10
    );
    return JSON.stringify(results);
  }
  return JSON.stringify({ error: "Unknown tool" });
}

function getBibleData(version: "krv" | "kjv" | "sample" = "sample"): BibleData {
  switch (version) {
    case "krv":
      return krvData as BibleData;
    case "kjv":
      return kjvData as BibleData;
    default:
      return sampleData as BibleData;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { mode, input, version = "sample" } = await request.json();

    // Mode 1: Direct lookup
    if (mode === "lookup") {
      const selectedData = getBibleData(version);
      const result = getVerses(input, selectedData, version);
      return NextResponse.json(result);
    }

    // Mode 2: AI recommendation with tool use
    if (mode === "recommend") {
      const systemPrompt = `You are a helpful Bible assistant. When the user asks for Bible verses or recommendations, use the provided tools to look up verses or search the Bible. Never make up Bible verses or references - always use the tools to verify them.

After gathering the verses, provide a structured JSON response with the format:
[
  {
    "reference": "구절주소",
    "reason": "왜 이 구절을 추천하는지"
  }
]

Provide 3-5 recommendations. Always cite exact verse references.`;

      const messages: any[] = [
        {
          role: "user",
          content: input,
        },
      ];

      // Tool use loop
      let response = await client.messages.create({
        model: MODEL_ID,
        max_tokens: 1024,
        system: systemPrompt,
        tools,
        messages,
      });

      while (response.stop_reason === "tool_use") {
        const toolUseBlocks = response.content.filter(
          (block: any) => block.type === "tool_use"
        );

        const toolResults = toolUseBlocks.map((block: any) => ({
          type: "tool_result",
          tool_use_id: block.id,
          content: processToolCall(block.name, block.input, version),
        }));

        messages.push({
          role: "assistant",
          content: response.content,
        });

        messages.push({
          role: "user",
          content: toolResults,
        });

        response = await client.messages.create({
          model: MODEL_ID,
          max_tokens: 1024,
          system: systemPrompt,
          tools,
          messages,
        });
      }

      // Extract final text response
      const textContent = response.content.find((block: any) => block.type === "text") as any;
      let result = [];

      if (textContent && textContent.text) {
        try {
          // Try to parse JSON from response
          const jsonMatch = textContent.text.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            result = JSON.parse(jsonMatch[0]);
          }
        } catch (e) {
          // If parsing fails, return the text
          return NextResponse.json({ error: "Failed to parse response", raw: textContent.text });
        }
      }

      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
  } catch (error: any) {
    console.error("Bible API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
