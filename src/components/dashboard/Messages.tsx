"use client";

import { useMemo, useState } from "react";
import { useGetMessages } from "@/hooks/dashboard/useGetMessages";
import type { MessageInterface } from "@/typescript/interface/message.interface";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Inbox,
  Mail,
  Reply,
  Search,
  X,
} from "lucide-react";

function getInitials(name: string) {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

function formatDate(dateString: string, includeTime = false) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    ...(includeTime
      ? { year: "numeric", hour: "numeric", minute: "2-digit" }
      : {}),
  }).format(date);
}

function Messages() {
  const { data: messageData, isLoading } = useGetMessages();
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<MessageInterface | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredMessages = useMemo(() => {
    const list: MessageInterface[] = messageData ?? [];
    const q = search.trim().toLowerCase();
    if (!q) return list;

    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
    );
  }, [messageData, search]);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="flex size-full flex-col pt-4 pb-6">
      {/* Top Search & Count Bar */}
      <div className="mb-4 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full rounded-xl border border-neutral-200 bg-white py-2 pr-3 pl-8.5 text-xs text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-neutral-900"
          />
        </div>
        <span className="shrink-0 rounded-xl border border-neutral-200 bg-white px-2.5 py-2 font-mono text-[11px] font-medium text-neutral-600">
          {filteredMessages.length}
        </span>
      </div>

      {/* Scrollable Inbox List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto noBar pr-0.5">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-neutral-200/80 bg-white p-3.5"
            >
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-xl bg-neutral-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-2/5 rounded bg-neutral-200" />
                  <div className="h-3 w-3/4 rounded bg-neutral-100" />
                </div>
              </div>
              <div className="mt-3 h-3 w-full rounded bg-neutral-100" />
            </div>
          ))
        ) : filteredMessages.length === 0 ? (
          <div className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white/70 px-6 text-center">
            <div className="flex size-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
              <Inbox className="size-5" />
            </div>
            <p className="mt-3 text-sm font-semibold text-neutral-800">
              {search ? "No matching messages" : "No messages yet"}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              {search
                ? "Try searching with a different name or subject."
                : "New inquiries submitted from your portfolio will appear here."}
            </p>
          </div>
        ) : (
          filteredMessages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedMessage(item)}
              className="group w-full cursor-pointer rounded-2xl border border-neutral-200/90 bg-white p-3.5 text-left transition-all duration-200 hover:border-neutral-900 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)]"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-xs font-semibold text-white">
                    {getInitials(item.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-neutral-900">
                      {item.name}
                    </p>
                    <p className="truncate text-[11px] text-neutral-500">
                      {item.email}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {item.created_at && (
                    <span className="font-mono text-[10px] text-neutral-400">
                      {formatDate(item.created_at)}
                    </span>
                  )}
                  <span className="flex size-6 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </div>

              {/* Subject & Message Preview */}
              <div className="mt-3 border-t border-neutral-100 pt-2.5">
                <p className="line-clamp-1 text-xs font-semibold text-neutral-800">
                  {item.subject}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                  {item.message}
                </p>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Message Viewer Modal */}
      {selectedMessage && (
        <div
          onClick={() => setSelectedMessage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-100 px-6 py-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-900 text-sm font-semibold text-white">
                  {getInitials(selectedMessage.name)}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-neutral-950">
                    {selectedMessage.name}
                  </h3>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-neutral-500">
                    <Mail className="size-3 shrink-0" />
                    <span className="truncate">{selectedMessage.email}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(selectedMessage.email)}
                      title="Copy email"
                      className="ml-0.5 cursor-pointer rounded p-0.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
                    >
                      {copiedEmail ? (
                        <Check className="size-3 text-emerald-600" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                aria-label="Close message"
                className="cursor-pointer rounded-xl p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-800">
                  {selectedMessage.subject}
                </span>
                {selectedMessage.created_at && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                    <Clock className="size-3" />
                    {formatDate(selectedMessage.created_at, true)}
                  </span>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto rounded-2xl border border-neutral-100 bg-neutral-50 p-4 text-sm leading-relaxed whitespace-pre-wrap text-neutral-700">
                {selectedMessage.message}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2.5 border-t border-neutral-100 bg-neutral-50/70 px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="cursor-pointer rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100"
              >
                Close
              </button>
              <a
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  `Re: ${selectedMessage.subject}`
                )}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
              >
                <Reply className="size-3.5" />
                Reply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;