import Anthropic from "@anthropic-ai/sdk";

export const MODEL_ID = "claude-sonnet-5-5";

export const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
