"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    try {
      const userJson = localStorage.getItem("user");
      if (userJson) {
        const user = JSON.parse(userJson);
        if (user && user.name) {
          const parts = user.name.split(" ");
          setFirstName(parts[0]);
        }
      }
    } catch (err) {
      // ignore
    }
  }, []);

  return (
    <section className="relative flex min-h-[760px] flex-col items-center pt-[70px]">

      {/* Badge */}

      <div className="mb-12">
        <div className="flex h-[42px] items-center gap-2 rounded-full border border-purple-500/20 bg-[#17171d] px-6 text-[13px] uppercase tracking-[0.18em] text-purple-300">

          <Sparkles size={14} />

          Powered by RAG on Chanakya Niti

        </div>
      </div>

      {/* Heading */}

      <h1
        className="
        heading-font
        text-center
        text-[102px]
        font-semibold
        leading-[0.95]
        tracking-[0.02em]
        text-white
        "
      >
        CHANAKYA AI
      </h1>

      {/* Description */}

      <p
        className="
        mt-12
        max-w-[860px]
        text-center
        text-[22px]
        leading-[52px]
        text-[#A8AABB]
        "
      >
        Ask questions about leadership, strategy, ethics, or personal
        growth, and receive guidance infused with the classical insight
        of Chanakya&apos;s Arthashastra.
      </p>

      {/* Small Text */}

      <p
        className="
        mt-10
        text-[18px]
        uppercase
        tracking-[0.45em]
        text-[#666879]
        "
      >
        Ancient Wisdom • Modern Intelligence
      </p>

      {/* Buttons */}

      <div className="mt-14 flex items-center gap-6">

        <Link
          href="/signup"
          className="
          flex
          h-[58px]
          w-[270px]
          items-center
          justify-center
          rounded-xl
          bg-[#8B5CF6]
          text-[19px]
          font-semibold
          uppercase
          tracking-[0.06em]
          transition
          hover:bg-[#7C3AED]
          "
        >
          Start For Free

          <ArrowRight
            className="ml-3"
            size={18}
          />

        </Link>

        <Link
          href="/signin"
          className="
          flex
          h-[58px]
          w-[170px]
          items-center
          justify-center
          rounded-xl
          border
          border-purple-500/30
          text-[19px]
          font-medium
          uppercase
          tracking-[0.05em]
          text-white
          transition
          hover:bg-purple-500/10
          "
        >
          Sign In
        </Link>

      </div>

    </section>
  );
}