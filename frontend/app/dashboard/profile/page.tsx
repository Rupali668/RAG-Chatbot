"use client";

import ProfileCard from "@/components/profile/ProfileCard";

export default function ProfilePage() {
  return (
    <main className="min-h-screen w-screen bg-[#09152F] overflow-x-auto">
      <div className="flex min-h-screen items-center justify-center px-8 py-8">
        <ProfileCard />
      </div>
    </main>
  );
}


