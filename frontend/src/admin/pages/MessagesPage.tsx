"use client";

import { useState } from "react";
import { Route } from "react-router-dom";
import { motion } from "motion/react";
import { Loader2, Trash2 } from "lucide-react";
import { useAdminContent } from "../contexts/AdminContentContext";

export function MessagesPage() {
  const { messages, loading, error, markMessage, deleteMessage } = useAdminContent();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (deletingId) return;
    setDeletingId(id);
    setActionError(null);
    try {
      await deleteMessage(id);
    } catch (e: any) {
      setActionError(e.message || "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">Messages</h1>
      {loading && <p className="text-[var(--text-tertiary)]">Loading…</p>}
      {error && <p className="text-red-500 text-sm" role="alert">{error}</p>}
      {actionError && <p className="text-red-500 text-sm" role="alert">{actionError}</p>}
      {!loading && !error && messages.length === 0 && (
        <p className="text-[var(--text-tertiary)]">No messages.</p>
      )}
      <div className="space-y-3">
        {messages.map((m) => {
          const isDeleting = deletingId === m.id;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{m.subject}</p>
                  <p className="text-sm text-[var(--text-tertiary)]">
                    {m.name} · {m.email} · {new Date(m.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markMessage(m.id, !m.isRead)}
                    className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
                  >
                    {m.isRead ? "Mark unread" : "Mark read"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(m.id)}
                    disabled={isDeleting}
                    aria-busy={isDeleting}
                    aria-label={isDeleting ? "Deleting message" : "Delete message"}
                    className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:bg-red-500/10 hover:text-red-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--text-tertiary)]"
                  >
                    {isDeleting ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-3">{m.message}</p>
              <p className="text-xs text-[var(--text-tertiary)] mt-2">
                {m.isRead ? "Read" : "Unread"}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export const MessagesRoute = <Route path="messages" element={<MessagesPage />} />;
