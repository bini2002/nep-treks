"use client";

import { HiOutlineEnvelope } from "react-icons/hi2";

import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { EmptyState } from "@/components/admin/EmptyState";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";
import { MessageViewButton } from "@/components/admin/MessageViewButton";
import { Badge } from "@/components/ui/Badge";

import { formatDate } from "@/lib/utils";
import { deleteMessage } from "@/lib/actions/messages";

import type { ContactMessage } from "@/types/index";

type MessagesTableProps = {
  messages: ContactMessage[];
};

export function MessagesTable({ messages }: MessagesTableProps) {
  const columns: DataTableColumn<ContactMessage>[] = [
    {
      key: "name",
      header: "From",

      sortValue: (m) => m.name,

      render: (m) => (
        <div className="flex items-center gap-2">
          {!m.is_read && (
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-accent-500"
              aria-label="Unread"
            />
          )}

          <div>
            <p className={m.is_read ? "font-medium" : "font-bold"}>{m.name}</p>

            <p className="text-xs text-muted">{m.email}</p>
          </div>
        </div>
      ),
    },

    {
      key: "subject",
      header: "Subject",

      sortValue: (m) => m.subject,

      render: (m) => <span className="line-clamp-1">{m.subject}</span>,
    },

    {
      key: "created_at",
      header: "Received",

      sortValue: (m) => m.created_at,

      render: (m) => formatDate(m.created_at),
    },

    {
      key: "is_read",
      header: "Status",

      sortValue: (m) => (m.is_read ? 1 : 0),

      render: (m) => (
        <Badge tone={m.is_read ? "neutral" : "accent"}>
          {m.is_read ? "Read" : "Unread"}
        </Badge>
      ),
    },

    {
      key: "actions",
      header: "",

      render: (m) => (
        <div className="flex items-center justify-end gap-1">
          <MessageViewButton message={m} />

          <DeleteConfirmButton
            itemLabel={`the message from ${m.name}`}
            successMessage="Message deleted."
            onDelete={() => deleteMessage(m.id)}
          />
        </div>
      ),

      className: "text-right",
    },
  ];

  return (
    <DataTable
      data={messages}
      columns={columns}
      getRowId={(m) => m.id}
      emptyState={
        <EmptyState
          icon={HiOutlineEnvelope}
          title="No messages yet"
          description="Contact form submissions from the public site will show up here."
        />
      }
    />
  );
}
