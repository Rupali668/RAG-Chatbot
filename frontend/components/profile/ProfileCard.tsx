"use client";

import ProfileAvatar from "./ProfileAvatar";
import ProfileInfo from "./ProfileInfo";

export default function ProfileCard() {
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : {};

  return (
    <div className="relative mx-auto w-full max-w-[1000px] zoom-90 overflow-hidden rounded-2xl border border-[#030407] bg-[#111111]">

      {/* Header Grid */}
      <div
        className="h-[1px] border-b border-[#1a0945]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative px-10 py-6">

        <div className="absolute right-10 top-6">
          <span className="rounded-full border border-[#355B8E] px-5 py-2 text-xs tracking-[4px] text-[#D8B14C]">
            FREE
          </span>
        </div>

        <ProfileAvatar name={user?.name || "U"} />

        <h1 className="mt-4 font-serif text-[42px] text-[#F5E7C0]">
          {(user?.name || "User").toUpperCase()}
        </h1>

        <p className="mt-1 text-lg text-[#77A5E6]">
          {user?.email}
        </p>

        <div className="my-5 flex items-center">
          <div className="h-px flex-1 bg-[#31527D]" />
          <span className="mx-5 text-[#D8B14C]">✦</span>
          <div className="h-px flex-1 bg-[#31527D]" />
        </div>

        <ProfileInfo
          email={user?.email}
          accountType="Free"
          memberSince="July 2026"
        />
      </div>
    </div>
  );
}


