import { NextRequest } from "next/server";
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
      return new Response(JSON.stringify({ error: "messages is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const anthropicMessages = messages.map((msg, index) => {
      if (index === messages.length - 1 && msg.role === "user" && currentHtml) {
        return {
          role: msg.role as "user" | "assistant",
          content: `${msg.content}\n\n[HTML actuel de la landing page à modifier :]\n\`\`\`html\n${currentHtml}\n\`\`\``,
        };
      }
      return { role: msg.role as "user" | "assistant", content: msg.content };
    });

    const encoder = new TextEncoder();

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          const stream = anthropic.messages.stream({
            model: "claude-sonnet-4-6",
            max_tokens: 8096,
            system: SYSTEM_PROMPT,
            messages: anthropicMessages,
          });

          let fullText = "";
          let htmlSent = false;

          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              fullText += event.delta.text;

              if (!htmlSent) {
                const htmlMatch = fullText.match(/```html\s*([\s\S]*?)```/);
                if (htmlMatch) {
                  htmlSent = true;
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({ type: "html", html: htmlMatch[1].trim() })}\n\n`
                    )
                  );
                }
              }
            }

            if (event.type === "message_stop") {
              if (!htmlSent) {
                const htmlMatch = fullText.match(/```html\s*([\s\S]*?)```/);
                if (htmlMatch) {
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({ type: "html", html: htmlMatch[1].trim() })}\n\n`
                    )
                  );
                }
              }

              const message = fullText.replace(/```html[\s\S]*?```/, "").trim();
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({
                    type: "done",
                    message: message || "Landing page générée avec succès.",
                  })}\n\n`
                )
              );
              controller.close();
            }
          }
        } catch {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ type: "error", message: "Erreur lors de la génération." })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
