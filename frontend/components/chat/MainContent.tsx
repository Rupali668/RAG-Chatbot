"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChatMessage } from "@/types/chat";

import TopBar from "./TopBar";
import ChatArea from "./ChatArea";
import ChatInput from "./ChatInput";

export default function MainContent() {
  const router = useRouter();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUsername(user.name || "User");
      } catch {
        setUsername("User");
      }
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Session expired. Please login again.");
        router.push("/signin");
        return;
      }

      const backendBase = `${window.location.protocol}//${window.location.hostname}:5000`;

      const response = await fetch(`${backendBase}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question: text,
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("Your session has expired. Please login again.");

        router.push("/signin");
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error: any) {
      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error.message ||
          "Something went wrong while contacting the backend.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex h-screen flex-1 flex-col overflow-hidden bg-[#09090B] pl-[7px]">
      <TopBar />

      <div className="flex-1 overflow-y-auto px-2">
        <div className="mx-auto max-w-[1250px] py-6">
          <ChatArea
            username={username}
            messages={messages}
            loading={loading}
            onSuggestionClick={setInput}
          />
        </div>
      </div>

      <div className="flex-shrink-0 border-t border-white/10 bg-[#09090B] px-8 py-5">
        <div className="mx-auto max-w-[1250px]">
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={handleSendMessage}
            disabled={loading}
          />
        </div>
      </div>
    </section>
  );
}