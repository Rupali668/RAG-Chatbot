"use client";

import ReactMarkdown from "react-markdown";
import { ChatMessage } from "@/types/chat";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({
  message,
}: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[75%]
          rounded-2xl
          px-5
          py-4
          text-[15px]
          leading-7
          ${
            isUser
              ? "bg-[#7C3AED] text-white"
              : "border border-white/10 bg-[#171A22] text-gray-200"
          }
        `}
      >
        {isUser ? (
          message.content
        ) : (
          <div
            className="
              whitespace-pre-wrap
              prose
              prose-invert
              max-w-none
            "
          >
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-3 mt-2 text-2xl font-bold text-white">
                    {children}
                  </h1>
                ),

                h2: ({ children }) => (
                  <h2 className="mb-2 mt-4 text-xl font-semibold text-white">
                    {children}
                  </h2>
                ),

                h3: ({ children }) => (
                  <h3 className="mb-2 mt-3 text-lg font-semibold text-white">
                    {children}
                  </h3>
                ),

                p: ({ children }) => (
                  <p className="mb-3 leading-7 text-gray-200">
                    {children}
                  </p>
                ),

                ul: ({ children }) => (
                  <ul className="mb-3 list-disc space-y-1 pl-6">
                    {children}
                  </ul>
                ),

                ol: ({ children }) => (
                  <ol className="mb-3 list-decimal space-y-1 pl-6">
                    {children}
                  </ol>
                ),

                li: ({ children }) => (
                  <li className="leading-7">
                    {children}
                  </li>
                ),

                strong: ({ children }) => (
                  <strong className="font-bold text-white">
                    {children}
                  </strong>
                ),

                code: ({ children }) => (
                  <code className="rounded bg-[#262A35] px-1 py-0.5 text-purple-300">
                    {children}
                  </code>
                ),

                pre: ({ children }) => (
                  <pre className="my-4 overflow-x-auto rounded-xl bg-[#0D1117] p-4">
                    {children}
                  </pre>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}