"use client";

import { useState, useEffect } from "react";

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  highlightWord?: string;
  highlightClass?: string;
}

export function Typewriter({
  text,
  className = "",
  speed = 50,
  delay = 0,
  highlightWord,
  highlightClass = "",
}: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) return;

    const timeout = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [started, displayed, text, speed]);

  // Apply highlight to a specific word in the displayed text
  if (highlightWord && displayed.includes(highlightWord)) {
    const idx = displayed.indexOf(highlightWord);
    const before = displayed.slice(0, idx);
    const word = displayed.slice(idx, idx + highlightWord.length);
    const after = displayed.slice(idx + highlightWord.length);
    return (
      <span className={className}>
        {before}
        <span className={highlightClass}>{word}</span>
        {after}
        <span className="animate-blink ml-px">_</span>
      </span>
    );
  }

  return (
    <span className={className}>
      {displayed}
      {started && <span className="animate-blink ml-px">_</span>}
    </span>
  );
}
