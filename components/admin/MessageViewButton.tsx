"use client";

import { useState } from "react";
import { HiOutlineEye } from "react-icons/hi2";
import { Modal } from "@/components/ui/Modal";
import { buttonVariants } from "@/components/ui/Button";
import { markMessageRead } from "@/lib/actions/messages";
import { formatDateTime } from "@/lib/utils";
import type { ContactMessage } from "@/types/index";

export function MessageViewButton({ message }: { message: ContactMessage }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    setIsOpen(true);
    if (!message.is_read) {
      markMessageRead(message.id, true);
    }
  }

  return (
    <>
      <button
        onClick={handleOpen}
        aria-label={`View message from ${message.name}`}
        className="rounded-lg p-2 text-muted transition-colors hover:bg-primary-50 hover:text-primary-700"
      >
        <HiOutlineEye className="h-4 w-4" />
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={message.subject}>
        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              <strong className="text-ink">{message.name}</strong> &lt;{message.email}&gt;
            </span>
            <span>{formatDateTime(message.created_at)}</span>
          </div>
          <p className="whitespace-pre-wrap leading-relaxed text-ink">{message.message}</p>
          <a
            href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
            className={buttonVariants({ variant: "primary", className: "mt-2 self-start" })}
          >
            Reply by email
          </a>
        </div>
      </Modal>
    </>
  );
}
