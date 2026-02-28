"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import type { ChatMessage, Block } from "@/lib/chat/types";
import { isSlashCommand, executeCommand } from "@/lib/chat/commands";
import {
  rateLimitFallback,
  providerDownFallback,
} from "@/lib/chat/fallbacks";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";

// Module-level cache: survives client-side navigation, resets on full page reload
let cachedMessages: ChatMessage[] = [];

export function ChatProvider() {
  const [messages, setMessages] = useState<ChatMessage[]>(cachedMessages);
  const idCounter = useRef(0);
  const nextId = () => `msg-${++idCounter.current}-${Date.now()}`;

  // Keep module cache in sync
  useEffect(() => {
    cachedMessages = messages;
  }, [messages]);

  const {
    messages: aiMessages,
    sendMessage,
    status,
  } = useChat({
    onError: (error) => {
      try {
        const body = JSON.parse(error.message);
        if (body.error === "rate_limit") {
          setMessages((prev) => [
            ...prev,
            {
              id: nextId(),
              role: "assistant",
              content: "",
              blocks: rateLimitFallback(
                new Date(body.resetAt || Date.now() + 3600000)
              ),
            },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              id: nextId(),
              role: "assistant",
              content: "",
              blocks: providerDownFallback(),
            },
          ]);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: "",
            blocks: providerDownFallback(),
          },
        ]);
      }
    },
  });

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (aiMessages.length === 0) return;

    setMessages((prev) => {
      const updated = [...prev];

      for (const aiMsg of aiMessages) {
        const textParts = aiMsg.parts.filter(
          (p): p is { type: "text"; text: string } => p.type === "text"
        );
        const text = textParts.map((p) => p.text).join("");

        const existingIdx = updated.findIndex((m) => m.id === aiMsg.id);

        if (existingIdx >= 0) {
          if (updated[existingIdx].content !== text) {
            updated[existingIdx] = { ...updated[existingIdx], content: text };
          }
        } else if (text || aiMsg.role === "user") {
          updated.push({
            id: aiMsg.id,
            role: aiMsg.role as "user" | "assistant",
            content: text,
          });
        }
      }

      return updated;
    });
  }, [aiMessages]);

  const handleSend = useCallback(
    (value: string) => {
      if (isSlashCommand(value)) {
        const result = executeCommand(value);
        if (result === "clear") {
          setMessages([]);
          return;
        }
        if (result) {
          setMessages((prev) => [
            ...prev,
            { id: nextId(), role: "user" as const, content: value },
            {
              id: nextId(),
              role: "assistant" as const,
              content: "",
              blocks: result,
            },
          ]);
          return;
        }
      }

      sendMessage({ text: value });
    },
    [sendMessage]
  );

  const handleChipClick = useCallback(
    (action: string) => {
      handleSend(action);
    },
    [handleSend]
  );

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <ChatMessages messages={messages} onChipClick={handleChipClick} isLoading={isLoading} />
      <ChatInput onSubmit={handleSend} isLoading={isLoading} />
    </div>
  );
}
