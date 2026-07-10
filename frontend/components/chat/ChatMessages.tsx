"use client";

import { useEffect, useRef } from "react";

import { ChatMessage } from "@/types/chat";

import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

interface Props {
  messages: ChatMessage[];
  loading: boolean;
}

export default function ChatMessages({
  messages,
  loading,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only the bottom marker into view
    bottomRef.current?.scrollIntoView({
      behavior: "auto", // don't animate the whole page
      block: "end",
      inline: "nearest",
    });
  }, [messages]);

  return (
    <div className="space-y-6">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
        />
      ))}

      {loading && <TypingIndicator />}

      <div
        ref={bottomRef}
        className="h-1"
      />
    </div>
  );
}