"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TerminalChrome } from "@/components/widgets/terminal-chrome";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
      } else {
        const data = await res.json();
        setError(data.error || "Login failed");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a] p-4">
      <TerminalChrome title="admin — login" className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
          <p className="font-mono text-sm text-white/50">
            <span className="text-green-400">$</span> Enter admin password
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            autoFocus
            className="rounded border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
          />
          {error && (
            <p className="font-mono text-sm text-red-400">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="rounded bg-white/10 px-4 py-2 font-mono text-sm text-white transition-colors hover:bg-white/20 disabled:opacity-40"
          >
            {loading ? "authenticating..." : "login"}
          </button>
        </form>
      </TerminalChrome>
    </div>
  );
}
