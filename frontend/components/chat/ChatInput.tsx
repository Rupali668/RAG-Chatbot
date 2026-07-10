"use client";

import { SendHorizontal } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSend: (text: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
}: Props) {
  const sendMessage = () => {
    const text = value.trim();

    if (!text) return;

    onSend(text);
    onChange("");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="
        relative
        w-full
        h-[93px]
        rounded-2xl
        border
        border-white/10
        bg-[#171A22]
      "
    >
      <textarea
        rows={3}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask something..."
        className="
          h-full
          w-full
          resize-none
          overflow-hidden
          bg-transparent
          px-6
          py-5
          pr-20
          text-white
          outline-none
          placeholder:text-gray-500
        "
      />

      <button
        type="button"
        onClick={sendMessage}
        disabled={!value.trim() || disabled}
        className="
          absolute
          right-5
          bottom-5
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          bg-[#7C3AED]
          transition
          hover:bg-[#8B5CF6]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <SendHorizontal size={18} color="white" />
      </button>
    </div>
  );
}