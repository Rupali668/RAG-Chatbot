"use client";

interface Props {
  name: string;
}

export default function ProfileAvatar({ name }: Props) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="relative w-fit">

      {/* Gold Ring */}

      <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full border-[3px] border-[#CDA84E] bg-[#0D2146] shadow-xl">

        {/* Purple Circle */}

        <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-[#6E50D8] text-[38px] font-bold text-white">

          {initials}

        </div>

      </div>

    </div>
  );
}