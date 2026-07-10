"use client";

import { ReactNode } from "react";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090B]">

      {/* Background Glow */}

      <div
        className="
        absolute
        left-1/2
        top-1/2
        h-[520px]
        w-[520px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-purple-600/10
        blur-[120px]
        "
      />

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.06]
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Card */}

      <div
  className="
  relative
  z-10
  w-full
  max-w-[410px]
  rounded-2xl
  border
  border-white/10
  bg-[#151821]
  p-7
  shadow-2xl
  "
>
        <h1 className="text-3xl font-bold text-white">
          {title}
        </h1>

        <p className="mt-2 mb-6 text-sm text-gray-400">
          {subtitle}
        </p>

        {children}
      </div>
    </main>
  );
}