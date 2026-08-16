"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { HiOutlineTrash } from "react-icons/hi2";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface DeleteConfirmButtonProps {
  itemLabel: string;
  onDelete: () => Promise<{ success: boolean; error?: string }>;
  successMessage?: string;
}

export function DeleteConfirmButton({
  itemLabel,
  onDelete,
  successMessage = "Deleted.",
}: DeleteConfirmButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleConfirm() {
    startTransition(async () => {
      const result = await onDelete();
      if (result.success) {
        toast.success(successMessage);
        setIsOpen(false);
      } else {
        toast.error(result.error ?? "Could not delete.");
      }
    });
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label={`Delete ${itemLabel}`}
        className="rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
      >
        <HiOutlineTrash className="h-4 w-4" />
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Delete this item?">
        <p className="text-sm leading-relaxed text-muted">
          You&rsquo;re about to delete <strong className="text-ink">{itemLabel}</strong>.
          This can&rsquo;t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setIsOpen(false)} disabled={isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            isLoading={isPending}
            className="!bg-red-600 text-white hover:!bg-red-700"
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}
