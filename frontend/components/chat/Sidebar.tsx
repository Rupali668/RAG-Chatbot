"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Home,
  History,
  Bookmark,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import SidebarItem from "./SidebarItem";
import NewChatButton from "./NewChatButton";

interface SidebarProps {
  onNewChat: () => void;
}

export default function Sidebar({
  onNewChat,
}: SidebarProps) {

  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/";
  };

  return (
    <aside
      className="
        flex
        h-screen
        
        w-[260px]
        flex-col
        border-r
        border-white/10
        bg-[#040308]
        p-5
      "
    >

      {/* Logo */}

      <div className="mb-8 flex items-center gap-3">

        <Image
          src="/images/logo.png"
          alt="Chanakya AI"
          width={34}
          height={34}
        />

        <span className="text-xl font-semibold text-white">
          Chanakya AI
        </span>

      </div>

      {/* New Chat */}

      <NewChatButton onClick={onNewChat} />

      {/* Menu */}

      {/* Menu */}

<div className="space-y-2">

  <SidebarItem
    href="/dashboard/chat"
    icon={<Home size={18} />}
    text="🏠︎ Home"
    active={pathname === "/dashboard/chat"}
  />

  <SidebarItem
    href="/dashboard/history"
    icon={<History size={18} />}
    text="🕝 Chat History"
    active={pathname === "/dashboard/history"}
  />

  <SidebarItem
    href="/dashboard/bookmarks"
    icon={<Bookmark size={18} />}
    text="✰ Bookmarks"
    active={pathname === "/dashboard/bookmarks"}
  />

  <SidebarItem
    href="/dashboard/profile"
    icon={<User size={18} />}
    text="👨🏻‍💼 Profile"
    active={pathname === "/dashboard/profile"}
  />

  <SidebarItem
    href="/dashboard/settings"
    icon={<Settings size={18} />}
    text="⚙️ Settings"
    active={pathname === "/dashboard/settings"}
  />

</div>

      {/* Logout */}

      <div className="mt-auto">

        <button
          onClick={handleLogout}
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-gray-400
            transition-all
            duration-300
            hover:bg-red-500/20
            hover:text-red-400
          "
        >
          <LogOut size={18} />

          <span className="text-[15px] font-medium">
            Logout
          </span>

        </button>

      </div>

    </aside>
  );
}