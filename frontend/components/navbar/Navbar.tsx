"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] w-full max-w-[1320px] items-center justify-between px-6">

        {/* LEFT */}

        <Link href="/" className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/25 bg-[#111217]">

            <Image
              src="/images/logo.png"
              alt="Chanakya AI"
              width={22}
              height={22}
              priority
            />

          </div>

          <span
            className="heading-font text-[32px] font-medium tracking-[0.18em] text-white"
          >
            CHANAKYA AI
          </span>

        </Link>

        {/* CENTER */}

        <nav className="hidden lg:flex items-center gap-14">

          <a
            href="#features"
            className="text-[15px] font-medium uppercase tracking-[0.16em] text-[#8E93A8] transition duration-300 hover:text-white"
          >
            FEATURES
          </a>

          <a
            href="#about"
            className="text-[15px] font-medium uppercase tracking-[0.16em] text-[#8E93A8] transition duration-300 hover:text-white"
          >
            ABOUT
          </a>

          <a
            href="#wisdom"
            className="text-[15px] font-medium uppercase tracking-[0.16em] text-[#8E93A8] transition duration-300 hover:text-white"
          >
            WISDOM
          </a>

        </nav>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          <Link
            href="/signin"
            className="
            flex
            h-[50px]
            w-[138px]
            items-center
            justify-center
            rounded-xl
            border
            border-purple-500/30
            bg-transparent
            text-[18px]
            font-medium
            text-white
            transition
            duration-300
            hover:border-purple-400
            hover:bg-purple-500/10
            "
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="
            flex
            h-[50px]
            w-[170px]
            items-center
            justify-center
            rounded-xl
            bg-[#8B5CF6]
            text-[18px]
            font-semibold
            text-white
            transition
            duration-300
            hover:bg-[#7C3AED]
            "
          >
            Get Started
          </Link>

        </div>

      </div>
    </header>
  );
}