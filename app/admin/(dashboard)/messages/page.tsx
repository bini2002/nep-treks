import type { Metadata } from "next";

import { getMessages } from "@/lib/queries/messages";
import { MessagesTable } from "./MessagesTable";

export const metadata: Metadata = {
  title: "Messages",
};

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-ink">Messages</h1>

        <p className="mt-1 text-sm text-muted">{messages.length} total</p>
      </div>

      <div className="mt-6">
        <MessagesTable messages={messages} />
      </div>
    </div>
  );
}
