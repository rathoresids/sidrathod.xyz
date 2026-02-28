"use client";

import { useState, useRef, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { COMMAND_NAMES } from "@/lib/chat/commands";

interface ChatInputProps {
  onSubmit: (value: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Re-focus when loading ends
  useEffect(() => {
    if (!isLoading) inputRef.current?.focus();
  }, [isLoading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setValue(v);

    if (v.startsWith("/") && v.length > 0) {
      const matches = COMMAND_NAMES.filter((cmd) =>
        cmd.startsWith(v.toLowerCase())
      );
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSubmit(trimmed);
    setValue("");
    setSuggestions([]);
    // Re-focus after React re-render
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Tab" && suggestions.length > 0) {
      e.preventDefault();
      setValue(suggestions[0]);
      setSuggestions([]);
    }
  };

  return (
    <div className="relative border-t border-white/[0.06] px-4 py-3">
      {suggestions.length > 0 && (
        <div className="absolute bottom-full left-4 right-4 mb-1 rounded-md border border-white/[0.08] bg-[#111111] p-1 shadow-md">
          {suggestions.map((cmd) => (
            <button
              key={cmd}
              className="w-full text-left font-mono text-xs px-3 py-1.5 rounded hover:bg-white/[0.06] text-emerald-400 transition-colors"
              onClick={() => {
                setValue(cmd);
                setSuggestions([]);
                inputRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="shrink-0 font-mono text-xs text-amber-400/70 select-none">
          {isLoading ? (
            <Loader2 className="h-3 w-3 animate-spin text-emerald-400/70" />
          ) : (
            "$"
          )}
        </span>
        <input
          ref={inputRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="ask me anything..."
          className="flex-1 bg-transparent font-mono text-sm text-white/80 placeholder:text-white/20 outline-none"
          disabled={isLoading}
        />
      </div>
    </div>
  );
}
