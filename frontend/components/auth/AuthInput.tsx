"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface Props {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  autoComplete?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

export default function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  autoComplete,
  onChange,
}: Props) {
  const [show, setShow] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-white">
        {label}
      </label>

      <div className="relative">
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className="
            h-11
            w-full
            rounded-lg
            border
            border-white/10
            bg-[#171A22]
            px-4
            text-white
            outline-none
            transition
            placeholder:text-gray-500
            focus:border-purple-500
          "
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}