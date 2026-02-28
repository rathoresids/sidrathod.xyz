"use client";

interface TerminalChromeProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function TerminalChrome({
  title = "terminal",
  children,
  className = "",
}: TerminalChromeProps) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0a0a] shadow-2xl shadow-black/50 ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#111111] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57] animate-dot-pulse [animation-delay:0ms]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e] animate-dot-pulse [animation-delay:150ms]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840] animate-dot-pulse [animation-delay:300ms]" />
        </div>
        <span className="flex-1 text-center font-mono text-xs text-white/30">
          {title}
        </span>
        <div className="w-[52px]" /> {/* Spacer to center title */}
      </div>

      {/* Body */}
      {children}
    </div>
  );
}
