"use client";

import { MessageSquare } from "lucide-react";

interface Props {
  title: string;
  onClick: () => void;
}

export default function SuggestionCard({
  title,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
      flex
      items-start
      gap-3
      rounded-xl
      border
      border-white/10
      bg-[#151821]
      px-5
      py-4
      transition-all
      duration-300
      hover:border-purple-500/40
      hover:bg-[#1A1E28]
      cursor-pointer
      "
    >
      <MessageSquare
        size={18}
        className="mt-1 text-gray-400"
      />

      <p className="text-sm leading-6 text-gray-300">
        {title}
      </p>
    </button>
  );
}