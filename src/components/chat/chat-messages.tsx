"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { ChatMessage } from "@/lib/chat/types";
import { ChatMessageBubble } from "./chat-message";
import { Typewriter } from "@/components/ui/typewriter";

type Icebreaker = { label: string; action: string };

interface ChatMessagesProps {
  messages: ChatMessage[];
  onChipClick: (action: string) => void;
  isLoading: boolean;
}

export function ChatMessages({ messages, onChipClick, isLoading }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [icebreakers, setIcebreakers] = useState<Icebreaker[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, suggestions]);

  // Fetch initial icebreakers from API on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/chat/icebreakers");
        const data = await res.json();
        if (!cancelled && data.icebreakers?.length > 0) {
          setIcebreakers(data.icebreakers);
        }
      } catch {
        // Fallback
        setIcebreakers([{ label: "Who are you?", action: "Who are you?" }]);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Fetch dynamic follow-up suggestions when assistant finishes
  useEffect(() => {
    setSuggestions([]);

    if (isLoading || messages.length === 0) return;

    const lastMsg = messages[messages.length - 1];
    if (lastMsg.role !== "assistant") return;

    let cancelled = false;

    (async () => {
      try {
        const recent = messages.slice(-6).map((m) => ({
          role: m.role,
          content: m.content,
        }));
        const res = await fetch("/api/chat/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: recent }),
        });
        if (cancelled) return;
        const data = await res.json();
        if (!cancelled && data.suggestions?.length > 0) {
          setSuggestions(data.suggestions);
        }
      } catch {
        // Silently fail
      }
    })();

    return () => { cancelled = true; };
  }, [messages, isLoading]);

  const handleSuggestionClick = useCallback(
    (text: string) => {
      setSuggestions([]);
      onChipClick(text);
    },
    [onChipClick]
  );

  if (messages.length === 0) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 font-mono">
        <div className="flex flex-col justify-center h-full min-h-[40vh] gap-5 px-2">
          <div>
            <p className="text-sm mb-1">
              <span className="text-white/30">~ </span>
              <Typewriter
                text="Hi, I'm Siddharth."
                className="text-emerald-400"
                highlightWord="Siddharth."
                highlightClass="text-white/90 font-semibold"
                speed={50}
                delay={400}
              />
            </p>
            <motion.p
              className="text-white/40 text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.4 }}
            >
              AI &amp; full-stack engineer at Nurix.ai. Ask me anything, or pick a prompt:
            </motion.p>
          </div>
          <div className="flex flex-wrap gap-2">
            {icebreakers.map((item, i) => (
              <motion.button
                key={item.label}
                onClick={() => onChipClick(item.action)}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white/50 transition-all hover:border-emerald-500/30 hover:bg-emerald-500/[0.06] hover:text-white/70 hover:shadow-[0_0_12px_rgba(52,211,153,0.08)]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.8 + i * 0.08,
                  duration: 0.35,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-4 font-mono">
      <div className="space-y-4 pb-4 px-2">
        {messages.map((msg) => (
          <ChatMessageBubble
            key={msg.id}
            message={msg}
            onChipClick={onChipClick}
          />
        ))}

        {/* Dynamic follow-up suggestions */}
        <AnimatePresence>
          {suggestions.length > 0 && (
            <motion.div
              className="flex flex-wrap gap-2 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {suggestions.map((text, i) => (
                <motion.button
                  key={text}
                  onClick={() => handleSuggestionClick(text)}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white/50 transition-all hover:border-emerald-500/30 hover:bg-emerald-500/[0.06] hover:text-white/70 hover:shadow-[0_0_12px_rgba(52,211,153,0.08)]"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.25,
                    ease: [0.25, 0.4, 0.25, 1],
                  }}
                >
                  {text}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
