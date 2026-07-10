"use client";

import { ChatMessage } from "@/types/chat";

import EmptyState from "./EmptyState";
import ChatMessages from "./ChatMessages";

interface Props {
  username: string;
  messages: ChatMessage[];
  loading: boolean;
  onSuggestionClick: (question: string) => void;
}

export default function ChatArea({
  username,
  messages,
  loading,
  onSuggestionClick,
}: Props) {
  return (
    <div className="space-y-6">
      {/* Show Welcome Screen only when there are no messages */}
      {messages.length === 0 && (
        <EmptyState
          username={username}
          onSuggestionClick={onSuggestionClick}
        />
      )}

      {/* Show Messages when conversation starts */}
      {messages.length > 0 && (
        <ChatMessages
          messages={messages}
          loading={loading}
        />
      )}
    </div>
  );
}