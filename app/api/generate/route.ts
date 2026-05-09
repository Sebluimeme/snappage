import { NextRequest, NextResponse } from "next/server";
import { anthropic, SYSTEM_PROMPT } from "@/lib/anthropic";

export const runtime = "nodejs";
export const maxDuration = 60;

interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, currentHtml } = body as {
      messages: Message[];
      currentHtml?: string;
    };

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "messages is required" },
        { status: 400 }
      );
    }

    // Build the messages array for Claude
    // If there's an existing HTML, prepend context to the last user message
    const anthropicMessages = messages.map((msg, index) => {
      if (index === messages.length - 1 && msg.role === "user" && currentHtml) {
        return {
          role: msg.role as "user" | "assistant",
          content: `${msg.content}\n\n[HTML actuel de la landing page à modifier :]\n\`\`\`html\n${currentHtml}\n\`\`\``,
        };
      }
      return {
        role: msg.role as "user" | "assistant",
        content: msg.content,
      };
    });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8096,
      system: SYSTEM_PROMPT,
      messages: anthropicMessages,
    });

    const content = response.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response type" },
        { status: 500 }
      );
    }

    const rawText = content.text;

    // Extract HTML from the response
    const htmlMatch = rawText.match(/```html\s*([\s\S]*?)```/);
    let html = currentHtml || "";
    if (htmlMatch) {
      html = htmlMatch[1].trim();
    }

    // Extract the message (text after the html block)
    const messageText = rawText
      .replace(/```html[\s\S]*?```/, "")
      .trim();

    return NextResponse.json({
      html,
      message: messageText || "Landing page générée avec succès.",
    });
  } catch (error) {
    console.error("Error generating landing page:", error);
    return NextResponse.json(
      { error: "Failed to generate landing page" },
      { status: 500 }
    );
  }
}
