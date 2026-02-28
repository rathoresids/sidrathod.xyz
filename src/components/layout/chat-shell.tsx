"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

const icebreakers = [
  "Who are you?",
  "What are your projects?",
  "Tell me about your experience",
  "What tech do you use?",
];

export function ChatShell() {
  return (
    <div className="flex flex-1 flex-col h-screen">
      {/* Header - mobile only */}
      <div className="md:hidden flex items-center justify-between border-b border-border px-4 py-3">
        {/* ─── CUSTOMIZE: Replace with your name ─── */}
        <h1 className="text-lg font-bold">Your Name</h1>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto max-w-2xl flex flex-col items-center justify-center h-full gap-6">
          <div className="text-center">
            {/* ─── CUSTOMIZE: Replace with your name ─── */}
            <h2 className="text-2xl font-bold mb-2">Hey, I&apos;m Your Name</h2>
            <p className="text-muted-foreground">
              Ask me anything about my work, or try one of these:
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {icebreakers.map((text) => (
              <Button
                key={text}
                variant="outline"
                size="sm"
                className="rounded-full text-xs"
              >
                {text}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Input bar */}
      <div className="border-t border-border p-4">
        <div className="mx-auto max-w-2xl flex gap-2">
          <Input
            placeholder="Ask me anything..."
            className="flex-1"
            disabled
          />
          <Button size="icon" disabled>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
