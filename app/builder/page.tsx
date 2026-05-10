"use client";

import { useState, useCallback } from "react";
import { ChatPanel, ChatMessage } from "@/components/chat-panel";
import { PreviewPanel } from "@/components/preview-panel";

export default function BuilderPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentHtml, setCurrentHtml] = useState("");
  const [htmlHistory, setHtmlHistory] = useState<string[]>([]);

  const handleUndo = useCallback(() => {
    if (htmlHistory.length === 0) return;
    const newHistory = [...htmlHistory];
    const previousHtml = newHistory.pop()!;
    setHtmlHistory(newHistory);
    setCurrentHtml(previousHtml);
  }, [htmlHistory]);

  const handleSubmit = useCallback(
    async (overrideText?: string) => {
      const text = (overrideText ?? input).trim();
      if (!text || isLoading) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text,
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      if (!overrideText) setInput("");
      setIsLoading(true);

      const snapshotHtml = currentHtml;

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            currentHtml: snapshotHtml || undefined,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let finalMessage = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const eventStr of events) {
            const dataLine = eventStr
              .split("\n")
              .find((l) => l.startsWith("data: "));
            if (!dataLine) continue;
            const jsonStr = dataLine.slice(6);
            try {
              const event = JSON.parse(jsonStr);

              if (event.type === "html") {
                if (snapshotHtml) {
                  setHtmlHistory((prev) => [...prev, snapshotHtml]);
                }
                setCurrentHtml(event.html);
              } else if (event.type === "done") {
                finalMessage = event.message;
              } else if (event.type === "error") {
                finalMessage = event.message;
              }
            } catch {
              // ignore malformed events
            }
          }
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: finalMessage || "Landing page générée avec succès.",
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            content:
              "Désolé, une erreur s'est produite. Vérifie ta clé API Anthropic dans .env.local et réessaie.",
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, messages, currentHtml]
  );

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      <div className="w-[420px] min-w-[340px] max-w-[480px] flex-shrink-0 h-full">
        <ChatPanel
          messages={messages}
          input={input}
          isLoading={isLoading}
          onInputChange={setInput}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="w-px bg-zinc-800 flex-shrink-0" />

      <div className="flex-1 h-full overflow-hidden">
        <PreviewPanel
          html={currentHtml}
          historyCount={htmlHistory.length}
          onUndo={handleUndo}
          onExampleClick={handleSubmit}
        />
      </div>
    </div>
  );
}
