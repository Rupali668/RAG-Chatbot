"use client";

import { Sparkles } from "lucide-react";

export default function Quote() {
  return (
    <section className="relative mx-auto mt-28 mb-24 flex w-full max-w-[1100px] items-center justify-center px-6">

      {/* Left Line */}
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/5" />

      {/* Center */}
      <div className="mx-10 flex max-w-[650px] flex-col items-center text-center">

        <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10">
          <Sparkles size={16} className="text-purple-300" />
        </div>

        <p className="heading-font text-[30px] leading-[1.6] italic text-[#E5E7EB]">
          “Before you start some work, always ask yourself three
          questions — Why am I doing it? What the results might be?
          Will I be successful?”
        </p>

        <p className="mt-6 text-sm uppercase tracking-[0.35em] text-[#7E8294]">
          — Chanakya, Arthashastra
        </p>

      </div>

      {/* Right Line */}
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/5" />

    </section>
  );
}