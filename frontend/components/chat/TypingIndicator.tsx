"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start py-1">
      <div
        className="
          inline-flex
          items-center
          gap-1
          rounded-full
          bg-[#171A22]
          border
          border-white/5
          px-2
          py-1
        "
      >
        <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce" />

        <span
          className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce"
          style={{ animationDelay: "0.15s" }}
        />

        <span
          className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce"
          style={{ animationDelay: "0.3s" }}
        />
      </div>
    </div>
  );
}