interface LogEntry {
  event: string;
  sessionId?: string;
  ipHash?: string;
  model?: string;
  tokens?: { prompt?: number; completion?: number };
  latency?: number;
  error?: string;
  details?: Record<string, unknown>;
}

export function log(entry: LogEntry) {
  const line = {
    ts: new Date().toISOString(),
    ...entry,
  };

  if (entry.error) {
    console.error(JSON.stringify(line));
  } else {
    console.log(JSON.stringify(line));
  }
}
