"use client";

import type { ChatMessage } from "@/lib/chat/types";
import { BlockRenderer } from "@/components/blocks/block-renderer";
import { TextBlock } from "@/components/blocks/text-block";
import { Citations } from "./citations";

interface ChatMessageProps {
  message: ChatMessage;
  onChipClick?: (action: string) => void;
}

export function ChatMessageBubble({ message, onChipClick }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div className="group">
      {/* Prompt line */}
      <div className="flex items-start gap-2">
        <span
          className={`shrink-0 select-none text-xs leading-relaxed ${
            isAssistant ? "text-emerald-400/70" : "text-amber-400/70"
          }`}
        >
          {isAssistant ? "❯" : "$"}
        </span>
        <div className="flex-1 min-w-0">
          {!isAssistant && (
            <p className="text-sm leading-relaxed text-white/70 break-words">
              {message.content}
            </p>
          )}
          {isAssistant && (
            <div className="space-y-2">
              {message.blocks && message.blocks.length > 0 ? (
                message.blocks.map((block, i) => (
                  <BlockRenderer
                    key={i}
                    block={block}
                    onChipClick={onChipClick}
                  />
                ))
              ) : message.content ? (
                <TextBlock markdown={message.content} />
              ) : null}
              {message.sourceIds && message.sourceIds.length > 0 && (
                <Citations sourceIds={message.sourceIds} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
