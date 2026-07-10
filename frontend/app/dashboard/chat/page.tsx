"use client";

import { useState } from "react";

import MainContent from "@/components/chat/MainContent";

export default function ChatPage() {
  const [chatKey, setChatKey] = useState(0);

  return (
    <MainContent
      key={chatKey}
    />
  );
}