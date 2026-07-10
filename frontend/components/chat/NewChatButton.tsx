"use client";

import { Plus } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function NewChatButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="
      mb-8
      flex
      h-[52px]
      w-full
      items-center
      justify-center
      gap-3
      rounded-xl
      border
      border-white/10
      bg-[#171A22]
      text-white
      transition-all
      duration-300
      hover:border-purple-500
      hover:bg-purple-500/10
      "
    >
      <Plus size={18} />

      <span className="font-medium">
        New Chat
      </span>
    </button>
  );
}