"use client";

import { Sun } from "lucide-react";

export default function TopBar() {
  return (
    <div className="mb-10 flex items-center justify-end gap-5">

      <button className="text-gray-400 transition hover:text-white">
        <Sun size={18} />
      </button>

      <div
        className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        bg-[#7C3AED]
        text-sm
        font-semibold
        text-white
        "
      >
        U
      </div>

    </div>
  );
}