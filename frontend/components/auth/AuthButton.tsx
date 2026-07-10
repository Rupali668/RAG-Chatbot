"use client";

interface Props {
  text: string;
  type?: "button" | "submit";
}

export default function AuthButton({
  text,
  type = "submit",
}: Props) {
  return (
    <button
      type={type}
      className="
      mt-1
      h-11
      w-full
      rounded-lg
      bg-[#8B5CF6]
      text-white
      font-semibold
      transition-all
      duration-300
      hover:bg-[#7C3AED]
      hover:shadow-[0_0_25px_rgba(139,92,246,.45)]
      "
    >
      {text}
    </button>
  );
}