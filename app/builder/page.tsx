"use client";

import { useState, useCallback } from "react";
import { ChatPanel, ChatMessage } from "@/components/chat-panel";
import { PreviewPanel } from "@/components/preview-panel";

export default function BuilderPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentHtml, setCurrentHtml] = useState("");

  const handleSubmit = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input.trim(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          currentHtml: currentHtml || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.html) {
        setCurrentHtml(data.html);
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.message || "Landing page générée avec succès.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content:
          "Désolé, une erreur s'est produite. Vérifie ta clé API Anthropic dans .env.local et réessaie.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, currentHtml]);

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      {/* Chat panel - left 40% */}
      <div className="w-[420px] min-w-[340px] max-w-[480px] flex-shrink-0 h-full">
        <ChatPanel
          messages={messages}
          input={input}
          isLoading={isLoading}
          onInputChange={setInput}
          onSubmit={handleSubmit}
        />
      </div>

      {/* Divider */}
      <div className="w-px bg-zinc-800 flex-shrink-0" />

      {/* Preview panel - right remaining */}
      <div className="flex-1 h-full overflow-hidden">
        <PreviewPanel html={currentHtml} />
      </div>
    </div>
  );
}
