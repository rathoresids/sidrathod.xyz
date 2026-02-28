"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { TerminalChrome } from "@/components/widgets/terminal-chrome";
import {
  Pencil,
  Trash2,
  Plus,
  LogOut,
  Save,
  X,
  MessageSquare,
  FileText,
  ChevronLeft,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────

type Section = {
  id: string;
  title: string;
  content: string;
  sortOrder: number;
};

type EditingState = {
  id: string;
  title: string;
  content: string;
  sortOrder: number;
  isNew: boolean;
};

type ChatSession = {
  id: string;
  createdAt: string;
  userAgent: string | null;
  ipHash: string | null;
  messageCount: number;
  lastMessageAt: string | null;
};

type ChatLog = {
  id: string;
  role: string;
  contentJson: unknown;
  createdAt: string;
};

type Tab = "sections" | "chatlogs";

// ─── Helpers ─────────────────────────────────────────────

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function extractText(contentJson: unknown): string {
  if (typeof contentJson === "string") return contentJson.replace(/^"|"$/g, "");
  if (typeof contentJson === "object" && contentJson !== null) {
    const obj = contentJson as Record<string, unknown>;
    if (typeof obj.answerMarkdown === "string") return obj.answerMarkdown;
    if (typeof obj.text === "string") return obj.text;
  }
  return JSON.stringify(contentJson);
}

function shortenAgent(ua: string | null): string {
  if (!ua) return "unknown";
  if (ua.includes("ai-sdk")) return "ai-sdk";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Firefox")) return "Firefox";
  return ua.slice(0, 30);
}

// ─── Component ───────────────────────────────────────────

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<Tab>("sections");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  // Sections state
  const [sections, setSections] = useState<Section[]>([]);
  const [editing, setEditing] = useState<EditingState | null>(null);
  const [saving, setSaving] = useState(false);

  // Chat logs state
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatLog[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);

  // ─── Sections API ────────────────────────────────────

  const fetchSections = useCallback(async () => {
    const res = await fetch("/api/admin/sections");
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = await res.json();
    setSections(data);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  async function handleSave() {
    if (!editing) return;
    setError("");
    setSaving(true);

    try {
      const res = await fetch("/api/admin/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "upsert",
          id: editing.id,
          title: editing.title,
          content: editing.content,
          sortOrder: editing.sortOrder,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Save failed");
        return;
      }

      setEditing(null);
      await fetchSections();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm(`Delete section "${id}"? This cannot be undone.`)) return;
    setError("");

    try {
      const res = await fetch("/api/admin/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Delete failed");
        return;
      }

      await fetchSections();
    } catch {
      setError("Network error");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  function startNew() {
    const nextOrder =
      sections.length > 0
        ? Math.max(...sections.map((s) => s.sortOrder)) + 1
        : 0;
    setEditing({
      id: "",
      title: "",
      content: "",
      sortOrder: nextOrder,
      isNew: true,
    });
    setError("");
  }

  function startEdit(section: Section) {
    setEditing({ ...section, isNew: false });
    setError("");
  }

  // ─── Chat Logs API ──────────────────────────────────

  const fetchSessions = useCallback(async () => {
    setLogsLoading(true);
    try {
      const res = await fetch("/api/admin/chatlogs");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setSessions(data);
    } catch {
      setError("Failed to load sessions");
    } finally {
      setLogsLoading(false);
    }
  }, [router]);

  async function openSession(sessionId: string) {
    setSelectedSession(sessionId);
    setLogsLoading(true);
    try {
      const res = await fetch(
        `/api/admin/chatlogs?sessionId=${encodeURIComponent(sessionId)}`
      );
      const data = await res.json();
      setChatMessages(data);
    } catch {
      setError("Failed to load messages");
    } finally {
      setLogsLoading(false);
    }
  }

  function closeSession() {
    setSelectedSession(null);
    setChatMessages([]);
  }

  // Fetch sessions when switching to chatlogs tab
  useEffect(() => {
    if (tab === "chatlogs") {
      fetchSessions();
    }
  }, [tab, fetchSessions]);

  // ─── Render ─────────────────────────────────────────

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#0a0a0a]">
        <p className="font-mono text-sm text-white/40">loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-[#0a0a0a] p-4 md:p-8">
      <div className="mx-auto max-w-3xl">
        <TerminalChrome
          title={`admin — ${tab === "sections" ? "sections" : "chat logs"}`}
        >
          <div className="p-4 md:p-6">
            {/* Header with tabs */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-1">
                <button
                  onClick={() => setTab("sections")}
                  className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === "sections"
                      ? "bg-white/15 text-white/80"
                      : "text-white/40 hover:bg-white/5 hover:text-white/60"
                  }`}
                >
                  <FileText size={14} />
                  sections
                </button>
                <button
                  onClick={() => setTab("chatlogs")}
                  className={`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === "chatlogs"
                      ? "bg-white/15 text-white/80"
                      : "text-white/40 hover:bg-white/5 hover:text-white/60"
                  }`}
                >
                  <MessageSquare size={14} />
                  chat logs
                </button>
              </div>
              <div className="flex gap-2">
                {tab === "sections" && (
                  <button
                    onClick={startNew}
                    className="flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono text-xs text-white/70 transition-colors hover:bg-white/20"
                  >
                    <Plus size={14} />
                    new
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 rounded bg-white/5 px-3 py-1.5 font-mono text-xs text-white/40 transition-colors hover:bg-white/10 hover:text-white/60"
                >
                  <LogOut size={14} />
                  logout
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-4 rounded border border-red-500/20 bg-red-500/10 px-3 py-2 font-mono text-sm text-red-400">
                {error}
              </div>
            )}

            {/* ─── Sections Tab ─── */}
            {tab === "sections" && (
              <>
                {/* Edit form */}
                {editing && (
                  <div className="mb-6 rounded border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-sm text-white/50">
                        {editing.isNew
                          ? "new section"
                          : `editing: ${editing.id}`}
                      </span>
                      <button
                        onClick={() => setEditing(null)}
                        className="text-white/30 transition-colors hover:text-white/60"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex flex-col gap-3">
                      {editing.isNew && (
                        <input
                          type="text"
                          value={editing.id}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              id: e.target.value
                                .toLowerCase()
                                .replace(/[^a-z0-9-]/g, ""),
                            })
                          }
                          placeholder="section-id (lowercase, dashes)"
                          className="rounded border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
                        />
                      )}
                      <input
                        type="text"
                        value={editing.title}
                        onChange={(e) =>
                          setEditing({ ...editing, title: e.target.value })
                        }
                        placeholder="Title"
                        className="rounded border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
                      />
                      <textarea
                        value={editing.content}
                        onChange={(e) =>
                          setEditing({ ...editing, content: e.target.value })
                        }
                        placeholder="Section content..."
                        rows={10}
                        className="resize-y rounded border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm leading-relaxed text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
                      />
                      <div className="flex items-center gap-3">
                        <label className="font-mono text-xs text-white/40">
                          sort order:
                        </label>
                        <input
                          type="number"
                          value={editing.sortOrder}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              sortOrder: parseInt(e.target.value) || 0,
                            })
                          }
                          min={0}
                          className="w-20 rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-sm text-white focus:border-white/30 focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={handleSave}
                        disabled={
                          saving ||
                          !editing.id ||
                          !editing.title ||
                          !editing.content
                        }
                        className="flex items-center justify-center gap-1.5 rounded bg-green-600/80 px-4 py-2 font-mono text-sm text-white transition-colors hover:bg-green-600 disabled:opacity-40"
                      >
                        <Save size={14} />
                        {saving ? "saving..." : "save"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Sections list */}
                <div className="flex flex-col gap-3">
                  {sections.length === 0 && (
                    <p className="py-8 text-center font-mono text-sm text-white/30">
                      No sections yet. Click &quot;new&quot; to create one.
                    </p>
                  )}
                  {sections.map((section) => (
                    <div
                      key={section.id}
                      className="group rounded border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/10"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-sm text-white/70">
                              {section.title}
                            </span>
                            <span className="font-mono text-xs text-white/20">
                              #{section.id}
                            </span>
                            <span className="font-mono text-xs text-white/15">
                              order:{section.sortOrder}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 font-mono text-xs leading-relaxed text-white/30">
                            {section.content}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                          <button
                            onClick={() => startEdit(section)}
                            className="rounded p-1.5 text-white/30 transition-colors hover:bg-white/10 hover:text-white/70"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(section.id)}
                            className="rounded p-1.5 text-white/30 transition-colors hover:bg-red-500/20 hover:text-red-400"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ─── Chat Logs Tab ─── */}
            {tab === "chatlogs" && (
              <>
                {logsLoading && !selectedSession && (
                  <p className="py-8 text-center font-mono text-sm text-white/40">
                    loading sessions...
                  </p>
                )}

                {/* Session detail view */}
                {selectedSession ? (
                  <div>
                    <button
                      onClick={closeSession}
                      className="mb-4 flex items-center gap-1.5 font-mono text-xs text-white/40 transition-colors hover:text-white/70"
                    >
                      <ChevronLeft size={14} />
                      back to sessions
                    </button>

                    {logsLoading ? (
                      <p className="py-8 text-center font-mono text-sm text-white/40">
                        loading messages...
                      </p>
                    ) : chatMessages.length === 0 ? (
                      <p className="py-8 text-center font-mono text-sm text-white/30">
                        No messages in this session.
                      </p>
                    ) : (
                      <div className="flex flex-col gap-3">
                        {chatMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className="rounded border border-white/[0.06] bg-white/[0.02] p-3"
                          >
                            <div className="mb-1.5 flex items-center gap-2">
                              <span
                                className={`font-mono text-xs font-medium ${
                                  msg.role === "user"
                                    ? "text-amber-400/70"
                                    : "text-emerald-400/70"
                                }`}
                              >
                                {msg.role === "user" ? "$ user" : "❯ assistant"}
                              </span>
                              <span className="font-mono text-[10px] text-white/20">
                                {new Date(msg.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="font-mono text-sm leading-relaxed text-white/60 whitespace-pre-wrap break-words">
                              {extractText(msg.contentJson)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Session list */
                  !logsLoading && (
                    <div className="flex flex-col gap-3">
                      {sessions.length === 0 && (
                        <p className="py-8 text-center font-mono text-sm text-white/30">
                          No chat sessions yet.
                        </p>
                      )}

                      {/* Stats row */}
                      {sessions.length > 0 && (
                        <div className="mb-2 flex gap-4 rounded border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                          <div>
                            <p className="font-mono text-lg text-white/80">
                              {sessions.length}
                            </p>
                            <p className="font-mono text-[10px] text-white/30">
                              sessions
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-lg text-white/80">
                              {sessions.reduce(
                                (sum, s) => sum + Number(s.messageCount),
                                0
                              )}
                            </p>
                            <p className="font-mono text-[10px] text-white/30">
                              messages
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-lg text-white/80">
                              {
                                new Set(
                                  sessions
                                    .map((s) => s.ipHash)
                                    .filter(Boolean)
                                ).size
                              }
                            </p>
                            <p className="font-mono text-[10px] text-white/30">
                              unique visitors
                            </p>
                          </div>
                        </div>
                      )}

                      {sessions.map((session) => (
                        <button
                          key={session.id}
                          onClick={() => openSession(session.id)}
                          className="group w-full rounded border border-white/[0.06] bg-white/[0.02] p-4 text-left transition-colors hover:border-white/10"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-2">
                                <span className="font-mono text-sm text-white/70">
                                  {session.ipHash?.slice(0, 8)}...
                                </span>
                                <span className="font-mono text-xs text-white/20">
                                  {shortenAgent(session.userAgent)}
                                </span>
                              </div>
                              <div className="mt-1 flex items-center gap-3">
                                <span className="font-mono text-xs text-white/40">
                                  {Number(session.messageCount)} messages
                                </span>
                                <span className="font-mono text-[10px] text-white/20">
                                  {timeAgo(
                                    session.lastMessageAt || session.createdAt
                                  )}
                                </span>
                              </div>
                            </div>
                            <ChevronLeft
                              size={14}
                              className="shrink-0 rotate-180 text-white/20 transition-colors group-hover:text-white/50"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </TerminalChrome>
      </div>
    </div>
  );
}
