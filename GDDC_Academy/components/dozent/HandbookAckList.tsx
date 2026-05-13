"use client";
// PRD 81 — Dozenten Self-Service: Liste der Handbuch-Versionen + Ack-Button.
import { useState, useTransition } from "react";

export interface HandbookItem {
  version_id: string;
  semver: string;
  effective_at: string;
  segment: "civilian" | "bw" | "both";
  ack_at: string | null;
}

interface Props {
  items: HandbookItem[];
  onAck: (versionId: string) => Promise<{ ok: boolean; error?: string }>;
}

export function HandbookAckList({ items, onAck }: Props) {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [acked, setAcked] = useState<Set<string>>(new Set());
  const [, startTransition] = useTransition();

  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-bg">
      {items.map((it) => {
        const isAcked = it.ack_at !== null || acked.has(it.version_id);
        return (
          <li key={it.version_id} className="flex items-center justify-between p-5">
            <div>
              <p className="font-medium">v{it.semver}</p>
              <p className="text-xs text-mute font-mono">
                Effective {new Date(it.effective_at).toLocaleDateString("de-DE")} · {it.segment}
              </p>
            </div>
            {isAcked ? (
              <span className="rounded bg-success/10 px-2 py-1 text-xs text-success">
                bestätigt
              </span>
            ) : (
              <button
                disabled={pendingId === it.version_id}
                onClick={() => {
                  setPendingId(it.version_id);
                  startTransition(async () => {
                    const r = await onAck(it.version_id);
                    if (r.ok) setAcked((s) => new Set([...s, it.version_id]));
                    setPendingId(null);
                  });
                }}
                className="rounded bg-ink px-4 py-2 text-sm font-semibold text-bg hover:bg-accent hover:text-ink disabled:opacity-50"
              >
                {pendingId === it.version_id ? "wird bestätigt…" : "Bestätigen"}
              </button>
            )}
          </li>
        );
      })}
      {items.length === 0 && (
        <li className="p-5 text-sm text-mute">Keine offenen Handbuch-Versionen.</li>
      )}
    </ul>
  );
}
