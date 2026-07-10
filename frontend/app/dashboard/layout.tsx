"use client";

import Sidebar from "@/components/chat/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen bg-[#09090B] overflow-hidden">
      <div className="flex-shrink-0">
        <Sidebar onNewChat={() => {}} />
      </div>

      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </main>
  );
}