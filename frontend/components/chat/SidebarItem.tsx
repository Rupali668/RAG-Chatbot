"use client";

import Link from "next/link";

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  href: string;
}

export default function SidebarItem({
  icon,
  text,
  active = false,
  href,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3
        rounded-xl
        px-4 py-3
        transition-all duration-300

        ${
          active
            ? "bg-purple-700 text-white shadow-lg"
            : "text-gray-300 hover:bg-purple-700/30 hover:text-white"
        }
      `}
    >
      <div className="flex h-5 w-5 items-center justify-center">
        {icon}
      </div>

      <span className="text-[15px] font-medium">
        {text}
      </span>
    </Link>
  );
}