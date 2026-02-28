"use client";

export function EphemeralBanner() {
  return (
    <div className="bg-muted border-b border-border px-4 py-2 text-center">
      <p className="text-xs text-muted-foreground">
        Chat persistence is currently unavailable. Your conversation won&apos;t
        be saved.
      </p>
    </div>
  );
}
