"use client";

import { useEffect, useState } from "react";
import {
  Moon,
  Bell,
  Globe,
  ChevronRight,
} from "lucide-react";

export default function SettingsCard() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newValue = !darkMode;

    setDarkMode(newValue);

    if (newValue) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111] shadow-2xl">

      {/* Header */}

      <div className="border-b border-white/10 p-10">

        <p className="text-sm uppercase tracking-[5px] text-[#8B5CF6]">
          Preferences
        </p>

        <h1 className="mt-3 text-5xl font-bold text-white">
          Settings
        </h1>

        <p className="mt-4 text-gray-400">
          Manage your preferences and personalize your Chanakya AI experience.
        </p>

      </div>

      {/* Dark Mode */}

      <div className="flex items-center justify-between border-b border-white/10 p-8">

        <div className="flex items-center gap-5">

          <div className="rounded-xl bg-[#8B5CF6]/15 p-3 text-[#8B5CF6]">
            <Moon size={22} />
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              Dark Mode
            </h3>

            <p className="text-sm text-gray-400">
              Always use the dark theme.
            </p>

          </div>

        </div>

        <button
          onClick={toggleDarkMode}
          className={`relative h-8 w-16 rounded-full transition ${
            darkMode ? "bg-[#8B5CF6]" : "bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
              darkMode ? "left-9" : "left-1"
            }`}
          />
        </button>

      </div>

      {/* Notifications */}

      <div className="flex items-center justify-between border-b border-white/10 p-8">

        <div className="flex items-center gap-5">

          <div className="rounded-xl bg-[#8B5CF6]/15 p-3 text-[#8B5CF6]">
            <Bell size={22} />
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              Notifications
            </h3>

            <p className="text-sm text-gray-400">
              Receive product updates and announcements.
            </p>

          </div>

        </div>

        <button
          onClick={() => setNotifications(!notifications)}
          className={`relative h-8 w-16 rounded-full transition ${
            notifications ? "bg-[#8B5CF6]" : "bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
              notifications ? "left-9" : "left-1"
            }`}
          />
        </button>

      </div>

      {/* Language */}

      <div className="flex items-center justify-between border-b border-white/10 p-8">

        <div className="flex items-center gap-5">

          <div className="rounded-xl bg-[#8B5CF6]/15 p-3 text-[#8B5CF6]">
            <Globe size={22} />
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              Language
            </h3>

            <p className="text-sm text-gray-400">
              Choose your preferred language.
            </p>

          </div>

        </div>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#1A1A1A] px-4 py-2 text-white outline-none"
        >
          <option>English</option>
          <option>Hindi</option>
        </select>

      </div>

      {/* Account */}

      <div className="flex items-center justify-between p-8">

        <div>

          <h3 className="text-lg font-semibold text-white">
            Account
          </h3>

          <p className="text-sm text-gray-400">
            View and manage your profile.
          </p>

        </div>

        <button className="flex items-center gap-2 rounded-xl border border-[#8B5CF6]/40 px-5 py-3 text-[#8B5CF6] transition hover:bg-[#8B5CF6] hover:text-white">

          View Profile

          <ChevronRight size={18} />

        </button>

      </div>

    </div>
  );
}